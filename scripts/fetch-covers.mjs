import { readFile, writeFile } from "node:fs/promises";
import vm from "node:vm";

// Usage (PowerShell):
//   node .\scripts\fetch-covers.mjs
// Output shape: { "Series title": { "issue number": "cover URL" } }
const envFile = await readFile(new URL("./.env", import.meta.url), "utf8").catch(() => "");
const fileKey = envFile.match(/^COMICVINE_API_KEY=(.*)$/m)?.[1]?.trim().replace(/^['"]|['"]$/g, "");
const API_KEY = process.env.COMICVINE_API_KEY || fileKey;
const API_BASE = "https://comicvine.gamespot.com/api";
const USER_AGENT = "secret-wars-cover-fetcher/1.0";
const OUTPUT_FILE = new URL("../data/covers.json", import.meta.url);
const OUTPUT_BROWSER_FILE = new URL("../data/covers-data.js", import.meta.url);
let lastRequestAt = 0;

if (!API_KEY) {
    console.error("Set COMICVINE_API_KEY before running this script.");
    process.exit(1);
}

const source = await readFile(new URL("./script.js", import.meta.url), "utf8");
const match = source.match(/const series\s*=\s*(\[[\s\S]*?\n\]);/);
if (!match) throw new Error("Could not find the series list in script.js");
const series = vm.runInNewContext(match[1]);

function normalize(value) {
    return value.toLocaleLowerCase("en").replace(/[^a-z0-9]+/g, " ").trim();
}

function issueKey(value) {
    return String(value ?? "").replace(/^#/, "").trim();
}

function expandIssueList(value) {
    return value.split(",").flatMap((part) => {
        const [first, last] = part.trim().split("-");
        if (last === undefined) return [first];
        const start = Number(first);
        const end = Number(last);
        if (!Number.isInteger(start) || !Number.isInteger(end) || end < start) return [];
        return Array.from({ length: end - start + 1 }, (_, index) => String(start + index));
    });
}

const titleAliases = {
    "Ultimate Comics: Thor": ["Ultimate Thor"],
    "Ultimate Comics: Fallout": ["Ultimate Fallout"],
    "Mighty Avengers": ["The Mighty Avengers", "Mighty Avengers 2007"],
    "Secret Wars": ["Free Comic Book Day 2015 (Secret Wars)"],
};

async function api(path, params = {}) {
    const wait = Math.max(0, 1100 - (Date.now() - lastRequestAt));
    if (wait) await new Promise((resolve) => setTimeout(resolve, wait));
    const url = new URL(`${API_BASE}/${path}/`);
    url.search = new URLSearchParams({
        api_key: API_KEY,
        format: "json",
        ...params,
    });
    const response = await fetch(url, { headers: { "User-Agent": USER_AGENT } });
    lastRequestAt = Date.now();
    if (!response.ok) throw new Error(`Comic Vine returned HTTP ${response.status} for ${path}`);
    const payload = await response.json();
    if (payload.status_code !== 1) throw new Error(`Comic Vine API error: ${payload.error}`);
    return payload.results;
}

async function findVolume(item) {
    const wantedName = item.title.replace(/\s*\(Vol\.\s*\d+[^)]*\)/i, "").trim();
    const aliases = titleAliases[item.title] || [];
    const queries = [...new Set([item.title, wantedName, ...aliases])];
    const resultMap = new Map();
    for (const query of queries) {
        const results = await api("search", {
            resources: "volume",
            query,
            field_list: "id,name,start_year",
            limit: "100",
        });
        for (const volume of results) resultMap.set(volume.id, volume);
    }
    // Search can rank a newer relaunch above the original run. The volume
    // endpoint's name filter returns exact-name runs that search may omit.
    const exactVolumes = await api("volumes", {
        filter: `name:${wantedName}`,
        field_list: "id,name,start_year",
        limit: "100",
    });
    for (const volume of exactVolumes) resultMap.set(volume.id, volume);
    const results = [...resultMap.values()];
    const wanted = new Set([normalize(item.title), normalize(wantedName), ...aliases.map(normalize)]);
    // A year in a parenthetical volume label identifies the series run more
    // accurately than the years of the issues included in the reading list.
    const year = item.title.match(/\b(?:19|20)\d{2}\b/)?.[0] || item.years.match(/\b\d{4}\b/)?.[0];
    const ranked = results.map((volume) => {
        const name = normalize(volume.name);
        const titleMatch = wanted.has(name);
        const distance = year ? Math.abs(Number(volume.start_year) - Number(year)) : 0;
        return { volume, titleMatch, distance };
    }).filter(({ titleMatch }) => titleMatch).sort((a, b) => a.distance - b.distance);

    if (!ranked.length) {
        const suggestions = results.slice(0, 8).map(({ name, start_year }) => `${name} (${start_year})`).join("; ");
        throw new Error(`No matching volume for "${item.title}". Comic Vine candidates: ${suggestions || "none"}`);
    }
    return ranked.filter((entry) => entry.distance === ranked[0].distance).map(({ volume }) => volume);
}

async function fetchVolumeIssues(volumeId) {
    const issues = [];
    for (let offset = 0; ; offset += 100) {
        const page = await api("issues", {
            filter: `volume:${volumeId}`,
            field_list: "id,issue_number,image",
            limit: "100",
            offset: String(offset),
        });
        issues.push(...page);
        if (page.length < 100) break;
    }
    return issues;
}

function coversFromIssues(issues, wantedIssues) {
    const result = {};
    for (const issue of issues) {
        const number = issueKey(issue.issue_number);
        const image = issue.image?.medium_url || issue.image?.small_url || issue.image?.original_url;
        if (wantedIssues.includes(number) && image) result[number] = image;
    }
    return result;
}

async function findIssueCover(item, number) {
    const wantedName = item.title.replace(/\s*\(Vol\.\s*\d+[^)]*\)/i, "").trim();
    const names = [...new Set([wantedName, ...(titleAliases[item.title] || [])])];
    const year = item.title.match(/\b(?:19|20)\d{2}\b/)?.[0] || item.years.match(/\b\d{4}\b/)?.[0];
    const results = new Map();
    for (const name of names) {
        const page = await api("search", {
            resources: "issue",
            query: `${name} ${number}`,
            field_list: "id,issue_number,image,volume",
            limit: "100",
        });
        for (const issue of page) results.set(issue.id, issue);
    }
    const expectedNames = new Set(names.map(normalize));
    const matches = [...results.values()].filter((issue) =>
        issueKey(issue.issue_number) === number && expectedNames.has(normalize(issue.volume?.name || "")));
    matches.sort((a, b) => {
        const deltaA = year ? Math.abs(Number(a.volume?.start_year || year) - Number(year)) : 0;
        const deltaB = year ? Math.abs(Number(b.volume?.start_year || year) - Number(year)) : 0;
        return deltaA - deltaB;
    });
    const image = matches[0]?.image?.medium_url || matches[0]?.image?.small_url || matches[0]?.image?.original_url;
    return image || null;
}

const covers = {};
const incomplete = [];
for (const item of series) {
    console.log(`Fetching ${item.title}…`);
    covers[item.title] = {};
    try {
        const wantedIssues = expandIssueList(item.issues);
        const candidateVolumes = await findVolume(item);
        const candidates = [];
        for (const volume of candidateVolumes) {
            const issues = await fetchVolumeIssues(volume.id);
            const byNumber = coversFromIssues(issues, wantedIssues);
            candidates.push({ volume, issues, byNumber });
        }
        candidates.sort((a, b) => Object.keys(b.byNumber).length - Object.keys(a.byNumber).length);
        const { volume } = candidates[0];
        const byNumber = Object.assign({}, ...candidates.map((candidate) => candidate.byNumber));
        const issues = candidates.flatMap((candidate) => candidate.issues);
        const missingFromVolumes = wantedIssues.filter((number) => !byNumber[number]);
        for (const number of missingFromVolumes) {
            const image = await findIssueCover(item, number);
            if (image) byNumber[number] = image;
        }
        covers[item.title] = byNumber;
        const missing = wantedIssues.filter((number) => !byNumber[number]);
        console.log(`  Matched volume ${volume.id}: ${volume.name} (${volume.start_year}), ${Object.keys(byNumber).length}/${wantedIssues.length} covers`);
        if (candidates.length > 1) {
            console.log(`  Combined ${candidates.length} matching Comic Vine volume records`);
        }
        if (missing.length) {
            incomplete.push(`${item.title}: missing #${missing.join(", #")}`);
            console.warn(`  Missing covers: #${missing.join(", #")}`);
            const returnedNumbers = new Set(issues.map((issue) => issueKey(issue.issue_number)));
            const absent = missing.filter((number) => !returnedNumbers.has(number));
            const noImage = missing.filter((number) => returnedNumbers.has(number));
            if (absent.length) console.warn(`  Issues absent from API results: #${absent.join(", #")}`);
            if (noImage.length) console.warn(`  Issues found without image URLs: #${noImage.join(", #")}`);
        }
    } catch (error) {
        incomplete.push(`${item.title}: ${error.message}`);
        console.warn(`  Skipped: ${error.message}`);
    }
}

await writeFile(OUTPUT_FILE, `${JSON.stringify(covers, null, 2)}\n`, "utf8");
await writeFile(OUTPUT_BROWSER_FILE, `window.comicCovers = ${JSON.stringify(covers, null, 2)};\n`, "utf8");
console.log(`Wrote ${OUTPUT_FILE.pathname}`);
if (incomplete.length) {
    console.warn(`Incomplete series (${incomplete.length}):\n- ${incomplete.join("\n- ")}`);
}
