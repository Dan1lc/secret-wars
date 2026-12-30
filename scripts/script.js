const STORAGE_KEY = "secret-wars-reading-checklist-v2";
const coverData = window.comicCovers || {};

const series = [
    { title: "Secret Warriors", issues: "1-28", years: "2009–2011", block: 0 },
    { title: "Mighty Avengers", issues: "13,18", years: "2008", block: 0 },
    { title: "Dark Reign: New Nation", issues: "1", years: "2008", block: 0 },
    { title: "Dark Reign: The List — Secret Warriors", issues: "1", years: "2009", block: 0 },
    { title: "Siege: Secret Warriors", issues: "1", years: "2010", block: 0 },
    { title: "S.H.I.E.L.D. (Vol. 1)", issues: "1-6", years: "2010", block: 0 },
    { title: "S.H.I.E.L.D. (Vol. 2)", issues: "1-6", years: "2011", block: 0 },
    { title: "Dark Reign: Fantastic Four", issues: "1-5", years: "2009", block: 1 },
    { title: "Fantastic Four (Vol. 3 / 1998)", issues: "570-588,600-611,605.1", years: "2009–2012", block: 1 },
    { title: "FF (Vol. 1)", issues: "1-23", years: "2011–2012", block: 1 },
    { title: "Ultimate Comics: Thor", issues: "1-4", years: "2010–2011", block: 2 },
    { title: "Ultimate Comics: Fallout", issues: "1-6", years: "2011", block: 2 },
    { title: "Ultimate Comics: Hawkeye", issues: "1-4", years: "2011", block: 2 },
    { title: "Ultimate Comics: Ultimates", issues: "1-12", years: "2011–2012", block: 2 },
    { title: "New Avengers (Vol. 3)", issues: "1-33", years: "2013–2015", block: 3 },
    { title: "New Avengers Annual", issues: "1", years: "2014", block: 3 },
    { title: "Avengers (Vol. 5)", issues: "1-44", years: "2012–2015", block: 3 },
    { title: "Infinity", issues: "1-6", years: "2013", block: 3 },
    { title: "Avengers World", issues: "1-21", years: "2014–2015", block: 3 },
    { title: "Secret Wars", issues: "0-9", years: "2015–2016", block: 4 },
];

const readingBlocks = [
    {
        title: "Ранние работы и глубокий лор",
        detail: "Опциональные серии и предыстория",
    },
    {
        title: "Расширенный старт · Фантастическая четвёрка",
        detail: "Fantastic Four и Фонд Будущего",
    },
    {
        title: "Расширенный старт · Ultimate-вселенная",
        detail: "Предыстория мира 1610",
    },
    {
        title: "Основная история · Мстители и кроссоверы",
        detail: "Иллюминаты, Avengers и Infinity",
    },
    {
        title: "Финал",
        detail: "События Secret Wars",
    },
];

const readingStages = [
    { title: "Опциональные серии", firstStep: 1, lastStep: 3 },
    { title: "Фантастическая четвёрка и Фонд Будущего", firstStep: 4, lastStep: 10 },
    { title: "Ultimate-вселенная", firstStep: 11, lastStep: 12 },
    { title: "Мстители, Иллюминаты и Infinity", firstStep: 13, lastStep: 19 },
    { title: "«Время на исходе» и финал", firstStep: 20, lastStep: 23 },
];

const readingSteps = [
    {
        title: "Пролог Secret Warriors",
        phase: "Этап 0 · Опциональные серии",
        items: [
            ["Mighty Avengers", "13,18"],
            ["Dark Reign: New Nation", "1"],
        ],
    },
    {
        title: "Вся серия с ваншотами",
        phase: "Этап 0 · Опциональные серии",
        items: [
            ["Secret Warriors", "1-9"],
            ["Dark Reign: The List — Secret Warriors", "1"],
            ["Secret Warriors", "10-16"],
            ["Siege: Secret Warriors", "1"],
            ["Secret Warriors", "17-28"],
        ],
    },
    {
        title: "История Братства",
        phase: "Этап 0 · Опциональные серии",
        items: [
            ["S.H.I.E.L.D. (Vol. 1)", "1-6"],
            ["S.H.I.E.L.D. (Vol. 2)", "1-6"],
        ],
    },
    {
        title: "Старт рана (Omnibus Vol. 1)",
        phase: "Этап 1 · Фантастическая четвёрка",
        items: [
            ["Dark Reign: Fantastic Four", "1-5"],
            ["Fantastic Four (Vol. 3 / 1998)", "570-588"],
        ],
    },
    {
        title: "Переход в Фонд Будущего",
        phase: "Этап 1 · Фантастическая четвёрка",
        items: [["FF (Vol. 1)", "1-11"]],
    },
    {
        title: "Omnibus Vol. 2 (начало)",
        phase: "Этап 1 · Фантастическая четвёрка",
        items: [
            ["Fantastic Four (Vol. 3 / 1998)", "600"],
            ["FF (Vol. 1)", "12"],
            ["Fantastic Four (Vol. 3 / 1998)", "601"],
            ["FF (Vol. 1)", "13"],
        ],
    },
    {
        title: "Параллельные события",
        phase: "Этап 1 · Фантастическая четвёрка",
        items: [
            ["Fantastic Four (Vol. 3 / 1998)", "602-604"],
            ["FF (Vol. 1)", "14-15"],
            ["Fantastic Four (Vol. 3 / 1998)", "605"],
        ],
    },
    {
        title: "Чередование по 1–2 выпуска",
        phase: "Этап 1 · Фантастическая четвёрка",
        items: [
            ["FF (Vol. 1)", "16"],
            ["Fantastic Four (Vol. 3 / 1998)", "605.1,606"],
            ["FF (Vol. 1)", "17-18"],
        ],
    },
    {
        title: "Выход на финал арки",
        phase: "Этап 1 · Фантастическая четвёрка",
        items: [
            ["Fantastic Four (Vol. 3 / 1998)", "607-608"],
            ["FF (Vol. 1)", "19-21"],
            ["Fantastic Four (Vol. 3 / 1998)", "609-610"],
        ],
    },
    {
        title: "Завершение ветки ФЧ",
        phase: "Этап 1 · Фантастическая четвёрка",
        items: [
            ["FF (Vol. 1)", "22"],
            ["Fantastic Four (Vol. 3 / 1998)", "611"],
            ["FF (Vol. 1)", "23"],
        ],
    },
    {
        title: "Предыстория мира 1610",
        phase: "Этап 2 · Ultimate-вселенная",
        items: [
            ["Ultimate Comics: Thor", "1-4"],
            ["Ultimate Comics: Fallout", "1-6"],
        ],
    },
    {
        title: "Сюжет Создателя",
        phase: "Этап 2 · Ultimate-вселенная",
        items: [
            ["Ultimate Comics: Hawkeye", "1-4"],
            ["Ultimate Comics: Ultimates", "1-12"],
        ],
    },
    {
        title: "Начало Вторжений",
        phase: "Этап 3 · Мстители, Иллюминаты и Infinity",
        items: [
            ["New Avengers (Vol. 3)", "1-3"],
            ["Avengers (Vol. 5)", "1-4"],
            ["New Avengers (Vol. 3)", "4"],
        ],
    },
    {
        title: "Подготовка к кроссоверу",
        phase: "Этап 3 · Мстители, Иллюминаты и Infinity",
        items: [
            ["Avengers (Vol. 5)", "5"],
            ["New Avengers (Vol. 3)", "5-6"],
            ["Avengers (Vol. 5)", "6-13"],
            ["New Avengers (Vol. 3)", "7"],
        ],
    },
    {
        title: "Кроссовер Infinity (часть 1)",
        phase: "Этап 3 · Мстители, Иллюминаты и Infinity",
        items: [
            ["Avengers (Vol. 5)", "14-17"],
            ["Infinity", "1"],
            ["Avengers (Vol. 5)", "18"],
            ["New Avengers (Vol. 3)", "8-9"],
        ],
    },
    {
        title: "Кроссовер Infinity (часть 2)",
        phase: "Этап 3 · Мстители, Иллюминаты и Infinity",
        items: [
            ["Infinity", "2"],
            ["Avengers (Vol. 5)", "19"],
            ["New Avengers (Vol. 3)", "10"],
            ["Infinity", "3"],
            ["Avengers (Vol. 5)", "20"],
        ],
    },
    {
        title: "Финал Infinity",
        phase: "Этап 3 · Мстители, Иллюминаты и Infinity",
        items: [
            ["Infinity", "4"],
            ["Avengers (Vol. 5)", "21"],
            ["New Avengers (Vol. 3)", "11"],
            ["Infinity", "5"],
            ["Avengers (Vol. 5)", "22-23"],
            ["Infinity", "6"],
            ["New Avengers (Vol. 3)", "12"],
        ],
    },
    {
        title: "Avengers World #1–16 · дополнительно",
        phase: "Этап 3 · Мстители, Иллюминаты и Infinity",
        items: [
            ["Avengers World", "1-16"],
            ["Avengers (Vol. 5)", "24"],
            ["New Avengers (Vol. 3)", "13-15"],
            ["Avengers (Vol. 5)", "25-28"],
        ],
    },
    {
        title: "Avengers World #17–21 · дополнительно",
        phase: "Этап 3 · Мстители, Иллюминаты и Infinity",
        items: [
            ["Avengers World", "17-21"],
            ["New Avengers (Vol. 3)", "16-17"],
            ["Avengers (Vol. 5)", "29-34"],
            ["New Avengers (Vol. 3)", "18-23"],
            ["New Avengers Annual", "1"],
        ],
    },
    {
        title: "Time Runs Out (часть 1)",
        phase: "Этап 4 · «Время на исходе» и финал",
        items: [
            ["Avengers (Vol. 5)", "35"],
            ["New Avengers (Vol. 3)", "24"],
            ["Avengers (Vol. 5)", "36"],
            ["New Avengers (Vol. 3)", "25"],
            ["Avengers (Vol. 5)", "37"],
            ["New Avengers (Vol. 3)", "26"],
        ],
    },
    {
        title: "Time Runs Out (часть 2)",
        phase: "Этап 4 · «Время на исходе» и финал",
        items: [
            ["Avengers (Vol. 5)", "38"],
            ["New Avengers (Vol. 3)", "27"],
            ["Avengers (Vol. 5)", "39"],
            ["New Avengers (Vol. 3)", "28"],
            ["Avengers (Vol. 5)", "40"],
            ["New Avengers (Vol. 3)", "29"],
        ],
    },
    {
        title: "Финал перед катастрофой",
        phase: "Этап 4 · «Время на исходе» и финал",
        items: [
            ["Avengers (Vol. 5)", "41"],
            ["New Avengers (Vol. 3)", "30"],
            ["Avengers (Vol. 5)", "42"],
            ["New Avengers (Vol. 3)", "31-32"],
            ["Avengers (Vol. 5)", "43"],
            ["New Avengers (Vol. 3)", "33"],
            ["Avengers (Vol. 5)", "44"],
        ],
    },
    {
        title: "Кульминация саги",
        phase: "Этап 4 · «Время на исходе» и финал",
        items: [["Secret Wars", "0-9"]],
    },
];

const seriesContainer = document.getElementById("seriesCards");
const stepsContainer = document.getElementById("steps");
const progressKeySet = new Set();
const collapsibleGroups = [];
let progress = loadProgress();

function loadProgress() {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
        if (saved && typeof saved === "object") {
            delete saved.__groups;
        }
        return saved || {};
    } catch {
        return {};
    }
}

function saveProgress() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
        // The checklist stays usable when browser storage is unavailable.
    }
}

function expandIssueRange(expression) {
    return expression.split(",").flatMap((part) => {
        const [first, last = first] = part.trim().split("-");
        const start = Number(first);
        const end = Number(last);

        if (!Number.isFinite(start) || !Number.isFinite(end)) {
            return [];
        }

        if (start === end) {
            return [first];
        }

        const count = Math.min(Math.abs(end - start) + 1, 100);
        const direction = end >= start ? 1 : -1;
        return Array.from({ length: count }, (_, index) => String(start + index * direction));
    });
}

function issueId(seriesTitle, issue) {
    return `issue:${seriesTitle}:${issue}`;
}

function makeCheckbox(id) {
    progressKeySet.add(id);

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = Boolean(progress[id]);
    checkbox.setAttribute("aria-label", "Отметить выпуск прочитанным");
    checkbox.dataset.check = id;
    checkbox.addEventListener("change", () => {
        const completeGroups = new Set(
            collapsibleGroups
                .filter(({ items }) => groupIsComplete(items))
        );
        const incompleteGroups = new Set(
            collapsibleGroups
                .filter(({ items }) => !groupIsComplete(items))
        );
        const orderedIds = [...document.querySelectorAll('input[type="checkbox"][data-check]')]
            .map((input) => input.dataset.check);
        const changedIndex = orderedIds.indexOf(id);
        const affectedIds = checkbox.checked
            ? orderedIds.slice(0, changedIndex + 1)
            : orderedIds.slice(changedIndex);
        affectedIds.forEach((issueId) => {
            progress[issueId] = checkbox.checked;
        });
        if (!checkbox.checked) {
            const steps = [...document.querySelectorAll(".reading-step")];
            const currentStep = checkbox.closest(".reading-step");
            const currentIndex = steps.indexOf(currentStep);
            steps.slice(currentIndex).forEach((step) => {
                setAccordionOpen(
                    step.querySelector(".issue-list"),
                    step.querySelector(".reading-step-heading"),
                    true,
                );
            });
        }
        saveProgress();
        updatePage();

        collapsibleGroups.forEach((entry) => {
            const { group, heading, childSelector, items } = entry;
            if (incompleteGroups.has(entry) && groupIsComplete(items)) {
                setGroupOpen(group, heading, childSelector, false);
            } else if (completeGroups.has(entry) && !groupIsComplete(items)) {
                setGroupOpen(group, heading, childSelector, true);
            }
        });
        openCurrentIssueAccordion();
    });

    return checkbox;
}

function makeBadge(text) {
    const badge = document.createElement("span");
    badge.className = "badge";
    badge.textContent = text;
    return badge;
}

function renderSeries() {
    readingBlocks.forEach((block, blockIndex) => {
        const section = document.createElement("section");
        section.className = "series-block";

        const blockHeading = document.createElement("button");
        blockHeading.type = "button";
        blockHeading.className = "series-block-heading stage-heading group-heading-toggle";
        blockHeading.setAttribute("aria-expanded", "true");

        const blockNumber = document.createElement("span");
        blockNumber.className = "stage-label";
        blockNumber.textContent = `БЛОК ${blockIndex}`;

        const blockTitle = document.createElement("div");
        blockTitle.className = "series-block-title";
        blockTitle.innerHTML = "<h2></h2><p></p>";
        blockTitle.querySelector("h2").textContent = block.title;
        blockTitle.querySelector("p").textContent = block.detail;

        const blockChevron = document.createElement("span");
        blockChevron.className = "accordion-toggle";
        blockChevron.setAttribute("aria-hidden", "true");
        blockHeading.append(blockNumber, blockTitle, blockChevron);
        section.append(blockHeading);

        const blockSeries = series.filter((item) => item.block === blockIndex);
        blockSeries.forEach((item) => {
            const row = document.createElement("article");
            row.className = "series-row";

            const heading = document.createElement("div");
            heading.className = "series-heading";

            const titleGroup = document.createElement("div");
            titleGroup.className = "series-title-group";

            const title = document.createElement("h3");
            title.textContent = item.title;

            const issues = document.createElement("span");
            issues.className = "series-issues";
            issues.textContent = `#${item.issues.replaceAll(",", ", #")}`;

            titleGroup.append(title, issues);

            const meta = document.createElement("div");
            meta.className = "series-meta";
            meta.append(makeBadge(item.years));
            heading.append(titleGroup, meta);

            const meter = document.createElement("div");
            meter.className = "series-meter";

            const bar = document.createElement("div");
            bar.className = "series-meter-track";

            const fill = document.createElement("i");
            fill.className = "series-meter-fill";
            bar.append(fill);

            const count = document.createElement("span");
            count.className = "series-meter-count";

            meter.append(bar, count);
            row.append(heading, meter);
            row.dataset.series = item.title;
            section.append(row);
        });

        initializeGroup(
            section,
            blockHeading,
            ".series-row",
            blockSeries.map((item) => ({ seriesTitle: item.title, range: item.issues })),
        );

        seriesContainer.append(section);
    });
}

function setAccordionOpen(list, header, isOpen) {
    list.classList.toggle("is-open", isOpen);
    list.hidden = !isOpen;
    list.inert = !isOpen;
    list.setAttribute("aria-hidden", String(!isOpen));
    header.setAttribute("aria-expanded", String(isOpen));
}

function setGroupOpen(group, heading, childSelector, isOpen) {
    group.classList.toggle("is-collapsed", !isOpen);
    heading.setAttribute("aria-expanded", String(isOpen));
    group.querySelectorAll(childSelector).forEach((child) => {
        child.hidden = !isOpen;
        child.inert = !isOpen;
    });
}

function groupIsComplete(items) {
    const issueIds = items.flatMap(({ seriesTitle, range }) =>
        expandIssueRange(range).map((issue) => issueId(seriesTitle, issue)));
    return issueIds.length > 0 && issueIds.every((id) => Boolean(progress[id]));
}

function initializeGroup(group, heading, childSelector, items) {
    const isComplete = groupIsComplete(items);
    const isOpen = !isComplete;
    setGroupOpen(group, heading, childSelector, isOpen);
    collapsibleGroups.push({ group, heading, childSelector, items });
    heading.addEventListener("click", () => {
        const nextOpen = heading.getAttribute("aria-expanded") !== "true";
        setGroupOpen(group, heading, childSelector, nextOpen);
    });
}

function renderSteps() {
    let currentStage = -1;
    let stageBlock = null;
    const stageGroups = [];

    readingSteps.forEach((step, stepIndex) => {
        const stageIndex = Number(step.phase.match(/Этап (\d+)/)[1]);

        if (stageIndex !== currentStage) {
            currentStage = stageIndex;
            const stage = readingStages[stageIndex];
            stageBlock = document.createElement("section");
            stageBlock.className = "reading-stage-block";
            const currentStageBlock = stageBlock;
            const heading = document.createElement("button");
            heading.type = "button";
            heading.className = "stage-heading series-block-heading group-heading-toggle";
            heading.setAttribute("aria-expanded", "true");

            const label = document.createElement("span");
            label.className = "stage-label";
            label.textContent = `ЭТАП ${stageIndex}`;

            const title = document.createElement("h2");
            title.textContent = stage.title;

            const range = document.createElement("span");
            range.className = "stage-range";
            range.textContent = `Пункты ${stage.firstStep}–${stage.lastStep}`;

            const chevron = document.createElement("span");
            chevron.className = "accordion-toggle";
            chevron.setAttribute("aria-hidden", "true");
            heading.append(label, title, range, chevron);
            stageBlock.append(heading);
            stepsContainer.append(stageBlock);
            const stageItems = readingSteps
                .filter((candidate) => Number(candidate.phase.match(/Этап (\d+)/)[1]) === stageIndex)
                .flatMap((candidate) => candidate.items.map(([seriesTitle, range]) => ({ seriesTitle, range })));
            stageGroups.push({ currentStageBlock, heading, stageIndex, stageItems });
        }

        const card = document.createElement("article");
        card.className = "reading-step";
        card.dataset.step = String(stepIndex + 1);

        const header = document.createElement("button");
        header.className = "reading-step-heading";
        header.type = "button";

        const number = document.createElement("span");
        number.className = "num";
        number.textContent = String(stepIndex + 1).padStart(2, "0");

        const titles = document.createElement("div");
        const title = document.createElement("h3");
        title.textContent = step.title;
        titles.append(title);

        const stepItems = step.items.map(([seriesTitle, range]) => ({
            seriesTitle,
            issues: expandIssueRange(range),
        }));
        const issueCount = stepItems.reduce((total, item) => total + item.issues.length, 0);
        const stepIsComplete = stepItems.every(({ seriesTitle, issues }) =>
            issues.every((issue) => progress[issueId(seriesTitle, issue)]));
        const stepIsOpen = !stepIsComplete;
        header.setAttribute("aria-expanded", String(stepIsOpen));
        const completion = document.createElement("span");
        completion.className = "step-completion";
        completion.textContent = `0 / ${issueCount}`;

        const toggle = document.createElement("span");
        toggle.className = "accordion-toggle";
        toggle.setAttribute("aria-hidden", "true");
        header.append(number, titles, completion, toggle);
        card.append(header);

        const list = document.createElement("div");
        list.className = "issue-list";
        list.classList.toggle("is-open", stepIsOpen);
        list.hidden = !stepIsOpen;
        list.inert = !stepIsOpen;
        list.setAttribute("aria-hidden", String(!stepIsOpen));
        const listContent = document.createElement("div");
        listContent.className = "issue-list-inner";
        header.addEventListener("click", () => {
            const isOpen = !list.classList.contains("is-open");
            setAccordionOpen(list, header, isOpen);
        });

        stepItems.forEach(({ seriesTitle, issues }) => {
            const issueGroup = document.createElement("div");
            issueGroup.className = "issue-group";

            const groupTitle = document.createElement("div");
            groupTitle.className = "issue-group-title";
            groupTitle.textContent = seriesTitle;

            const issueChecks = document.createElement("div");
            issueChecks.className = "issue-checks";

            issues.forEach((issue) => {
                const id = issueId(seriesTitle, issue);
                const label = document.createElement("label");
                label.className = "issue-item";
                label.dataset.id = id;
                label.dataset.series = seriesTitle;

                const copy = document.createElement("span");
                copy.className = "issue-label";
                copy.textContent = `#${issue}`;

                label.append(makeCheckbox(id), copy);
                issueChecks.append(label);
            });

            issueGroup.append(groupTitle, issueChecks);
            listContent.append(issueGroup);
        });

        list.append(listContent);
        card.append(list);
        stageBlock.append(card);
    });

    stageGroups.forEach(({ currentStageBlock, heading, stageIndex, stageItems }) => {
        initializeGroup(
            currentStageBlock,
            heading,
            ".reading-step",
            stageItems,
        );
    });
}

function updateSeriesProgress() {
    series.forEach((item) => {
        const row = [...seriesContainer.querySelectorAll(".series-row")]
            .find((element) => element.dataset.series === item.title);
        const ids = expandIssueRange(item.issues).map((issue) => issueId(item.title, issue));
        const read = ids.filter((id) => progress[id]).length;
        const isComplete = ids.length > 0 && read === ids.length;
        const percent = !ids.length ? 0 : isComplete ? 100 : Math.min(99, Math.round((read / ids.length) * 100));

        row.classList.toggle("complete", isComplete);

        row.querySelector(".series-meter-fill").style.width = `${percent}%`;
        row.querySelector(".series-meter-count").textContent = `${read} / ${ids.length} · ${percent}%`;
    });
}

function updateSteps() {
    document.querySelectorAll(".reading-step").forEach((step) => {
        const checkboxes = [...step.querySelectorAll("input[type=checkbox]")];
        const read = checkboxes.filter((checkbox) => checkbox.checked).length;
        const isComplete = read === checkboxes.length;
        const list = step.querySelector(".issue-list");
        const header = step.querySelector(".reading-step-heading");
        setAccordionOpen(list, header, !isComplete);
        step.querySelector(".step-completion").textContent = `${read} / ${checkboxes.length}`;
        step.classList.toggle("complete", isComplete);
    });
}

function updateSummary() {
    const total = progressKeySet.size;
    const completed = [...progressKeySet].filter((id) => progress[id]).length;
    const isComplete = total > 0 && completed === total;
    const percent = !total ? 0 : isComplete ? 100 : Math.min(99, Math.round((completed / total) * 100));

    document.getElementById("doneCount").textContent = completed;
    document.getElementById("allCount").textContent = total;
    document.getElementById("ringPercent").textContent = `${percent}%`;
    const progressGauge = document.getElementById("progressGauge");
    const progressArc = document.getElementById("progressArc");
    progressArc.classList.toggle("complete", isComplete);
    progressArc.style.strokeDasharray = `${percent * 0.8} 100`;
    progressGauge.setAttribute("aria-label", `Общий прогресс: ${percent}%`);

    let message = "Начни с любого раздела";
    if (completed === total) {
        message = "Маршрут прочитан целиком";
    } else if (completed > 0) {
        const remaining = total - completed;
        const lastTwo = remaining % 100;
        const last = remaining % 10;
        const issueWord = lastTwo >= 11 && lastTwo <= 14
            ? "выпусков"
            : last === 1
                ? "выпуск"
                : last >= 2 && last <= 4
                    ? "выпуска"
                    : "выпусков";
        message = `Ещё ${remaining} ${issueWord}`;
    }
    document.getElementById("progressCopy").textContent = message;
}

function updateIssueStates() {
    document.querySelectorAll(".issue-item").forEach((row) => {
        const input = row.querySelector("input");
        input.checked = Boolean(progress[input.dataset.check]);
        row.classList.toggle("done", input.checked);
    });
}

function updateCurrentIssue() {
    const nextIssue = [...document.querySelectorAll('input[type="checkbox"][data-check]')]
        .find((input) => !progress[input.dataset.check]);
    const title = document.getElementById("currentIssue");
    const cover = document.getElementById("currentCover");
    const markButton = document.getElementById("markCurrentRead");
    const complete = document.getElementById("currentComicComplete");
    const card = title.closest(".current-comic");
    const label = document.getElementById("currentComicHeading");

    if (!nextIssue) {
        card.classList.add("is-complete");
        label.hidden = true;
        title.textContent = "Маршрут прочитан целиком";
        cover.hidden = true;
        markButton.hidden = true;
        complete.hidden = true;
        return;
    }

    card.classList.remove("is-complete");
    label.hidden = false;
    const row = nextIssue.closest(".issue-item");
    const seriesTitle = row.dataset.series;
    const issueNumber = row.querySelector(".issue-label").textContent.replace(/^#/, "");
    title.textContent = `${seriesTitle} #${issueNumber}`;
    const imageUrl = coverData[seriesTitle]?.[issueNumber];
    if (imageUrl) {
        cover.src = imageUrl;
        cover.alt = `Обложка: ${seriesTitle} #${issueNumber}`;
        cover.hidden = false;
    } else {
        cover.removeAttribute("src");
        cover.alt = "";
        cover.hidden = true;
    }
    markButton.hidden = false;
    complete.hidden = true;
    markButton.dataset.issueId = nextIssue.dataset.check;
}

function openCurrentIssueAccordion() {
    const nextIssue = [...document.querySelectorAll('input[type="checkbox"][data-check]')]
        .find((input) => !progress[input.dataset.check]);
    if (!nextIssue) return;

    const step = nextIssue.closest(".reading-step");
    if (step) {
        setAccordionOpen(
            step.querySelector(".issue-list"),
            step.querySelector(".reading-step-heading"),
            true,
        );
    }

    const stage = step?.closest(".reading-stage-block");
    const stageGroup = collapsibleGroups.find((entry) => entry.group === stage);
    if (stageGroup) {
        setGroupOpen(stageGroup.group, stageGroup.heading, stageGroup.childSelector, true);
    }
}

function updatePage() {
    updateSummary();
    updateSeriesProgress();
    updateIssueStates();
    updateGroupCompletion();
    updateSteps();
    updateCurrentIssue();
}

function updateGroupCompletion() {
    collapsibleGroups.forEach(({ heading, childSelector, items }) => {
        if (childSelector !== ".reading-step" && childSelector !== ".series-row") return;

        const ids = items.flatMap(({ seriesTitle, range }) =>
            expandIssueRange(range).map((issue) => issueId(seriesTitle, issue)));
        const isComplete = ids.length > 0 && ids.every((id) => Boolean(progress[id]));
        const isStarted = ids.some((id) => Boolean(progress[id]));
        const label = heading.querySelector(".stage-label");
        if (!label) return;

        label.classList.toggle("status-not-started", !isStarted);
        label.classList.toggle("status-started", isStarted && !isComplete);
        label.classList.toggle("status-complete", isComplete);
    });
}

function setupTabs() {
    document.querySelectorAll(".tab").forEach((button) => {
        button.addEventListener("click", () => {
            document.querySelectorAll(".tab").forEach((tab) => {
                tab.classList.toggle("active", tab === button);
            });
            document.querySelectorAll(".view").forEach((view) => {
                view.classList.toggle("active", view.id === button.dataset.view);
            });
        });
    });
}

function setupControls() {
    document.getElementById("markCurrentRead").addEventListener("click", (event) => {
        const id = event.currentTarget.dataset.issueId;
        const checkbox = [...document.querySelectorAll('input[type="checkbox"][data-check]')]
            .find((input) => input.dataset.check === id);
        if (!checkbox) return;
        checkbox.checked = true;
        checkbox.dispatchEvent(new Event("change", { bubbles: true }));
    });

    document.getElementById("reset").addEventListener("click", () => {
        if (!confirm("Сбросить все отметки о прочитанном?")) {
            return;
        }

        progress = {};
        saveProgress();
        document.querySelectorAll('input[type="checkbox"][data-check]').forEach((checkbox) => {
            checkbox.checked = false;
        });
        updatePage();
        collapsibleGroups
            .filter(({ childSelector }) => childSelector === ".series-row" || childSelector === ".reading-step")
            .forEach(({ group, heading, childSelector }) => {
                setGroupOpen(group, heading, childSelector, true);
            });
        openCurrentIssueAccordion();
    });
}

function setupBackToTop() {
    const button = document.getElementById("backToTop");
    const toolbar = button.closest(".toolbar");
    const updateVisibility = () => {
        const isVisible = window.scrollY >= 480;
        button.hidden = !isVisible;
        toolbar.classList.toggle("has-back-to-top", isVisible);
    };

    window.addEventListener("scroll", updateVisibility, { passive: true });
    button.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        });
    });
    updateVisibility();
}

function setupCoverRows() {
    const background = document.querySelector(".cover-drift");
    if (!background) return;

    const templates = [...background.children].map((lane) => lane.cloneNode(true));
    const rowStep = 760;
    const updateRows = () => {
        const pageHeight = Math.ceil(document.querySelector(".wrap").getBoundingClientRect().bottom + window.scrollY);
        background.style.height = `${pageHeight}px`;
        background.replaceChildren();

        for (let top = 100, index = 0; top < pageHeight; top += rowStep, index += 1) {
            const lane = templates[index % templates.length].cloneNode(true);
            lane.classList.toggle("cover-lane--upper", index % 2 === 0);
            lane.classList.toggle("cover-lane--lower", index % 2 === 1);
            lane.style.top = `${top}px`;
            background.append(lane);
        }
    };

    updateRows();
    window.addEventListener("resize", updateRows, { passive: true });
}

renderSeries();
renderSteps();
setupTabs();
setupControls();
setupBackToTop();
updatePage();
setupCoverRows();
if ("scrollRestoration" in history) {
    history.scrollRestoration = "manual";
}
window.scrollTo(0, 0);


