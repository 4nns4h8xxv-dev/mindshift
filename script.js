const STORAGE_KEYS = {
  highestUnlocked: "mindshift_world_highestUnlocked",
  solvedLevels: "mindshift_world_solvedLevels",
  coins: "mindshift_world_coins",
  boughtHints: "mindshift_world_boughtHints",
  failedLevels: "mindshift_world_failedLevels"
};

const COINS_PER_LEVEL = 20;
const HINT_COST = 100;
const screen = document.getElementById("screen");

let currentLevel = null;
let selectedChoice = "";
let sortItems = [];

const state = loadState();

function loadState() {
  return {
    highestUnlocked: clampNumber(Number(localStorage.getItem(STORAGE_KEYS.highestUnlocked)) || 1, 1, LEVELS.length),
    solvedLevels: readNumberArray(STORAGE_KEYS.solvedLevels),
    coins: Math.max(0, Number(localStorage.getItem(STORAGE_KEYS.coins)) || 0),
    boughtHints: readNumberArray(STORAGE_KEYS.boughtHints),
    failedLevels: readNumberArray(STORAGE_KEYS.failedLevels)
  };
}

function readNumberArray(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(value) ? value.filter((item) => Number.isInteger(item)) : [];
  } catch {
    return [];
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEYS.highestUnlocked, String(state.highestUnlocked));
  localStorage.setItem(STORAGE_KEYS.solvedLevels, JSON.stringify(state.solvedLevels));
  localStorage.setItem(STORAGE_KEYS.coins, String(state.coins));
  localStorage.setItem(STORAGE_KEYS.boughtHints, JSON.stringify(state.boughtHints));
  localStorage.setItem(STORAGE_KEYS.failedLevels, JSON.stringify(state.failedLevels));
}

function resetProgress() {
  Object.values(STORAGE_KEYS).forEach((key) => localStorage.removeItem(key));
  state.highestUnlocked = 1;
  state.solvedLevels = [];
  state.coins = 0;
  state.boughtHints = [];
  state.failedLevels = [];
  saveState();
}

function clampNumber(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function createElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) {
    element.className = className;
  }
  if (text !== undefined) {
    element.textContent = text;
  }
  return element;
}

function setScreen(mode) {
  screen.className = `screen ${mode}`;
  screen.replaceChildren();
}

function normalizeAnswer(value) {
  return String(value)
    .trim()
    .toLowerCase()
    .replaceAll("ä", "ae")
    .replaceAll("ö", "oe")
    .replaceAll("ü", "ue")
    .replaceAll("ß", "ss")
    .replace(/[,\s;]+/g, "");
}

function normalizeSortAnswer(value) {
  return String(value)
    .trim()
    .toLowerCase()
    .replaceAll("ä", "ae")
    .replaceAll("ö", "oe")
    .replaceAll("ü", "ue")
    .replaceAll("ß", "ss")
    .replace(/\s+/g, "");
}

function isSolved(levelId) {
  return state.solvedLevels.includes(levelId);
}

function isUnlocked(levelId) {
  return levelId <= state.highestUnlocked || isSolved(levelId);
}

function recordFailedAttempt(level) {
  if (isSolved(level.id) || state.failedLevels.includes(level.id)) {
    return;
  }
  state.failedLevels.push(level.id);
  saveState();
}

function checkAnswer(level, answer) {
  const accepted = level.acceptedAnswers && level.acceptedAnswers.length > 0 ? level.acceptedAnswers : [level.answer];
  const normalizer = level.type === "sort" ? normalizeSortAnswer : normalizeAnswer;
  const normalizedAnswer = normalizer(answer);
  return accepted.some((acceptedAnswer) => normalizer(acceptedAnswer) === normalizedAnswer);
}

function renderStartScreen() {
  currentLevel = null;
  setScreen("start-screen");

  const card = createElement("article", "hero-card");
  card.append(
    createElement("p", "eyebrow", "Levelpfad"),
    createElement("h1", "", "MindShift World"),
    createElement("p", "intro", "Löse Level. Sammle Münzen. Kaufe Hinweise.")
  );

  const startButton = createElement("button", "primary-button", "Start");
  startButton.type = "button";
  startButton.addEventListener("click", renderWorldScreen);

  const resetButton = createElement("button", "plain-button", "Fortschritt zurücksetzen");
  resetButton.type = "button";
  resetButton.addEventListener("click", () => {
    if (confirm("Fortschritt wirklich zurücksetzen?")) {
      resetProgress();
      renderStartScreen();
    }
  });

  card.append(startButton, resetButton);
  screen.append(card);
}

function renderWorldScreen() {
  currentLevel = null;
  setScreen("world-screen");

  const topbar = createElement("header", "world-topbar");
  topbar.append(createStat("Münzen", String(state.coins)), createStat("Fortschritt", `${state.solvedLevels.length}/${LEVELS.length}`));

  const pathScroll = createElement("section", "path-scroll");
  const path = createElement("div", "level-path");
  LEVELS.forEach((level) => {
    const status = isSolved(level.id) ? "completed" : isUnlocked(level.id) ? "unlocked" : "locked";
    const node = createElement("button", `level-node ${status}`);
    node.type = "button";
    node.disabled = status === "locked";

    const number = createElement("span", "node-number", String(level.id));
    const title = createElement("span", "node-title", level.title);
    const label = status === "completed" ? "gelöst" : status === "unlocked" ? "offen" : "gesperrt";
    const stateLabel = createElement("span", "node-state", label);
    node.append(number, title, stateLabel);

    node.addEventListener("click", () => {
      if (isUnlocked(level.id)) {
        renderLevelScreen(level.id);
      }
    });
    path.append(node);
  });
  pathScroll.append(path);

  const bottom = createElement("footer", "world-footer");
  const resetButton = createElement("button", "plain-button", "Fortschritt zurücksetzen");
  resetButton.type = "button";
  resetButton.addEventListener("click", () => {
    if (confirm("Fortschritt wirklich zurücksetzen?")) {
      resetProgress();
      renderWorldScreen();
    }
  });
  bottom.append(resetButton);

  screen.append(topbar, pathScroll, bottom);
}

function createStat(label, value) {
  const stat = createElement("div", "stat-box");
  stat.append(createElement("span", "stat-value", value), createElement("span", "stat-label", label));
  return stat;
}

function renderLevelScreen(levelId) {
  const level = LEVELS.find((candidate) => candidate.id === levelId);
  if (!level || !isUnlocked(level.id)) {
    renderWorldScreen();
    return;
  }

  currentLevel = level;
  selectedChoice = "";
  setScreen("level-screen");

  const header = createElement("header", "level-header");
  const backTop = createElement("button", "back-button", "← Welt");
  backTop.type = "button";
  backTop.addEventListener("click", renderWorldScreen);
  const titleWrap = createElement("div", "level-title-wrap");
  titleWrap.append(createElement("span", "level-kicker", `Level ${level.id}`), createElement("h1", "", level.title));
  const coinsDisplay = createElement("div", "level-coins");
  const updateLevelCoinsDisplay = () => {
    coinsDisplay.textContent = `Münzen: ${state.coins}`;
  };
  updateLevelCoinsDisplay();
  header.append(backTop, titleWrap, coinsDisplay);

  const challenge = createElement("section", "challenge-card");
  challenge.append(createElement("p", "prompt", level.prompt));
  const content = createElement("div", "content-area");
  renderLevelContent(content, level.content);
  challenge.append(content);

  const answerArea = createElement("section", "answer-area");
  const message = createElement("p", "message");
  const explanation = createElement("div", "explanation-panel");

  let input = null;
  let choiceButtons = [];
  let selectedSortIndex = null;
  if (level.type === "input") {
    const label = createElement("label", "answer-label", "Deine Antwort");
    label.setAttribute("for", "answerInput");
    input = createElement("input", "answer-input");
    input.id = "answerInput";
    input.type = "text";
    input.autocomplete = "off";
    input.spellcheck = false;
    input.enterKeyHint = "done";
    answerArea.append(label, input);
  } else if (level.type === "sort") {
    sortItems = [...level.content.items];
    const sortPanel = createElement("div", "sort-card-row");

    const drawSortCards = () => {
      sortPanel.replaceChildren();
      sortItems.forEach((item, index) => {
        const card = createElement("button", "sort-card", item);
        card.type = "button";
        card.classList.toggle("selected", selectedSortIndex === index);
        card.addEventListener("click", () => {
          if (selectedSortIndex === null) {
            selectedSortIndex = index;
          } else if (selectedSortIndex === index) {
            selectedSortIndex = null;
          } else {
            [sortItems[selectedSortIndex], sortItems[index]] = [sortItems[index], sortItems[selectedSortIndex]];
            selectedSortIndex = null;
          }
          message.textContent = "";
          message.className = "message";
          drawSortCards();
        });
        sortPanel.append(card);
      });
    };

    drawSortCards();
    answerArea.append(createElement("p", "answer-label", "Tippe zwei Karten an, um sie zu tauschen."), sortPanel);
  } else {
    const choicePanel = createElement("div", "choice-panel");
    choiceButtons = level.options.map((option) => {
      const button = createElement("button", "choice-button", option.label);
      button.type = "button";
      button.dataset.value = option.value;
      button.addEventListener("click", () => {
        selectedChoice = option.value;
        choiceButtons.forEach((candidate) => candidate.classList.toggle("selected", candidate === button));
        message.textContent = "";
        message.className = "message";
      });
      choicePanel.append(button);
      return button;
    });
    answerArea.append(createElement("p", "answer-label", "Wähle eine Antwort"), choicePanel);
  }

  const actions = createElement("div", "action-grid");
  const checkButton = createElement("button", "primary-button", "Prüfen");
  const hintButton = createElement("button", "secondary-button");
  const backButton = createElement("button", "plain-button", "Zurück zur Welt");
  checkButton.type = "button";
  hintButton.type = "button";
  backButton.type = "button";
  actions.append(checkButton, hintButton, backButton);

  const updateHintButtonState = () => {
    if (isSolved(level.id)) {
      hintButton.textContent = "Level bereits gelöst";
      hintButton.disabled = true;
      return;
    }
    hintButton.disabled = false;
    hintButton.textContent = state.boughtHints.includes(level.id) ? "Hinweis anzeigen" : `Hinweis kaufen (${HINT_COST})`;
  };
  updateHintButtonState();

  checkButton.addEventListener("click", () => {
    const answer = level.type === "input" ? input.value : level.type === "sort" ? sortItems.join("|") : selectedChoice;
    if (!answer) {
      showMessage(message, level.type === "input" ? "Gib zuerst eine Antwort ein." : "Wähle zuerst eine Antwort.", "bad");
      return;
    }

    if (checkAnswer(level, answer)) {
      handleCorrectAnswer(level, message, explanation, updateLevelCoinsDisplay, updateHintButtonState);
      return;
    }
    recordFailedAttempt(level);
    showMessage(message, "Noch nicht. Versuch eine andere Regel.", "bad");
  });

  if (input) {
    input.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        checkButton.click();
      }
    });
  }

  hintButton.addEventListener("click", () => {
    handleHint(level, message, hintButton, updateLevelCoinsDisplay, updateHintButtonState);
  });
  backButton.addEventListener("click", renderWorldScreen);

  answerArea.append(actions, message, explanation);
  screen.append(header, challenge, answerArea);

  if (input) {
    requestAnimationFrame(() => input.focus());
  }
}

function renderLevelContent(container, content) {
  if (!content) {
    return;
  }

  if (content.kind === "sequence") {
    container.append(createElement("div", "sequence", content.text));
    return;
  }

  if (content.kind === "mapping") {
    const list = createElement("div", "mapping-list");
    content.lines.forEach((line) => list.append(createElement("div", "", line)));
    container.append(list);
    return;
  }

  if (content.kind === "matrix") {
    const matrix = createElement("div", `matrix-grid size-${content.size}`);
    content.cells.forEach((cell) => matrix.append(createElement("div", "matrix-cell", cell)));
    container.append(matrix);
    return;
  }

  if (content.kind === "arrowTransform") {
    const transform = createElement("div", "arrow-transform");
    transform.append(renderArrowGroup(content.source), createElement("span", "arrow-bridge", "→"), renderArrowGroup(Array.from({ length: content.targetLength }, () => "?"), true));
    container.append(transform);
    return;
  }

  if (content.kind === "arrowExample") {
    const wrap = createElement("div", "arrow-example");
    const example = createElement("div", "example-row");
    example.append(renderArrowGroup(content.exampleFrom), createElement("span", "arrow-bridge", "→"), renderArrowGroup(content.exampleTo));
    const task = createElement("div", "example-row");
    task.append(renderArrowGroup(content.taskFrom), createElement("span", "arrow-bridge", "→"), renderArrowGroup(Array.from({ length: content.targetLength }, () => "?"), true));
    wrap.append(example, task);
    container.append(wrap);
  }
}

function renderArrowGroup(arrows, unknown = false) {
  const group = createElement("div", unknown ? "arrow-group unknown" : "arrow-group");
  arrows.forEach((arrow) => group.append(createElement("span", "arrow-cell", arrow)));
  return group;
}

function handleCorrectAnswer(level, message, solvedPanel, updateCoinsDisplay, updateHintButtonState) {
  const wasSolved = isSolved(level.id);
  const hadFailedAttempt = state.failedLevels.includes(level.id);
  if (!wasSolved) {
    state.solvedLevels.push(level.id);
    state.highestUnlocked = clampNumber(Math.max(state.highestUnlocked, level.id + 1), 1, LEVELS.length);
    if (!hadFailedAttempt) {
      state.coins += COINS_PER_LEVEL;
    }
    saveState();
    updateCoinsDisplay();
    showMessage(
      message,
      hadFailedAttempt ? "Gelöst. Wegen vorherigem Fehlversuch keine Münzen." : `Gelöst. +${COINS_PER_LEVEL} Münzen.`,
      "good"
    );
  } else {
    showMessage(message, "Gelöst. Dieses Level war bereits abgeschlossen.", "good");
  }

  updateHintButtonState();
  renderSolvedActions(level, solvedPanel);
}

function renderSolvedActions(level, container) {
  container.replaceChildren();
  const actions = createElement("div", "solved-actions");
  const explanationButton = createElement("button", "secondary-button compact", "Erklärung anzeigen");
  const nextLevel = LEVELS.find((candidate) => candidate.id === level.id + 1);
  const canOpenNext = Boolean(nextLevel && isUnlocked(nextLevel.id));
  const continueButton = createElement("button", "primary-button compact", canOpenNext ? `Weiter zu Level ${nextLevel.id}` : "Zurück zur Welt");
  const explanationText = createElement("p", "explanation-text", level.explanation);

  explanationButton.type = "button";
  continueButton.type = "button";
  explanationText.hidden = true;

  explanationButton.addEventListener("click", () => {
    explanationText.hidden = !explanationText.hidden;
    explanationButton.textContent = explanationText.hidden ? "Erklärung anzeigen" : "Erklärung ausblenden";
  });
  continueButton.addEventListener("click", () => {
    if (canOpenNext) {
      renderLevelScreen(nextLevel.id);
      return;
    }
    renderWorldScreen();
  });

  actions.append(explanationButton, continueButton);
  container.append(actions, explanationText);
}

function handleHint(level, message, hintButton, updateCoinsDisplay, updateHintButtonState) {
  if (isSolved(level.id)) {
    updateHintButtonState();
    showMessage(message, "Dieses Level ist bereits gelöst.", "bad");
    return;
  }

  if (state.boughtHints.includes(level.id)) {
    showMessage(message, `Hinweis: ${level.hint}`, "hint");
    return;
  }

  if (state.coins < HINT_COST) {
    showMessage(message, "Nicht genug Münzen.", "bad");
    return;
  }

  state.coins -= HINT_COST;
  state.boughtHints.push(level.id);
  saveState();
  updateCoinsDisplay();
  updateHintButtonState();
  showMessage(message, `Hinweis: ${level.hint}`, "hint");
}

function showMessage(element, text, type) {
  element.textContent = text;
  element.className = `message ${type}`;
}

renderStartScreen();
