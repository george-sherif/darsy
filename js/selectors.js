/**
 * DOM Selectors Playground (P10)
 * Demonstrates getElementById, querySelector, querySelectorAll, closest, and dataset
 * with visual element highlighting, live inspection, event delegation, and state reset.
 */
(() => {
  "use strict";

  /* -------------------------------------------------------------------------
   * 1. Configuration & Constants
   * ---------------------------------------------------------------------- */
  const CONFIG = {
    highlightClass: "dom-highlight",
    activeButtonClass: "active-demo",
    levels: ["beginner", "intermediate", "advanced"],
    defaultLog:
      "Select a DOM API button above or click a nested element inside any card to inspect the match."
  };

  /* -------------------------------------------------------------------------
   * 2. Pure Formatting & State Helpers
   * ---------------------------------------------------------------------- */

  /**
   * Formats an element's tag, id, classes, and text snippet for inspection.
   * @param {Element | null} element
   * @returns {string}
   */
  function describeElement(element) {
    if (!element) {
      return "null";
    }

    const tag = element.tagName.toLowerCase();
    const idPart = element.id ? `#${element.id}` : "";
    const classList = Array.from(element.classList).filter(
      (cls) => cls !== CONFIG.highlightClass
    );
    const classPart = classList.length > 0 ? `.${classList.join(".")}` : "";
    const preview = element.textContent.trim().replace(/\s+/g, " ").slice(0, 48);

    return `<${tag}${idPart}${classPart}> "${preview}"`;
  }

  /**
   * Formats an element's dataset object into a readable key=value summary.
   * @param {HTMLElement | null} element
   * @returns {string}
   */
  function formatDataset(element) {
    if (!element || !element.dataset) {
      return "none";
    }

    const entries = Object.entries(element.dataset);
    if (entries.length === 0) {
      return "none";
    }

    return entries.map(([key, value]) => `${key}="${value}"`).join(", ");
  }

  /**
   * Returns the next course level in the cycle.
   * @param {string} currentLevel
   * @returns {string}
   */
  function getNextLevel(currentLevel) {
    const index = CONFIG.levels.indexOf(currentLevel);
    const nextIndex = (index + 1) % CONFIG.levels.length;
    return CONFIG.levels[nextIndex];
  }

  /**
   * Builds a multi-line inspector log report for matched DOM elements.
   * @param {string} methodLabel
   * @param {Element[]} elements
   * @param {string[]} [notes]
   * @returns {string}
   */
  function buildLogReport(methodLabel, elements, notes = []) {
    const lines = [
      `Method : ${methodLabel}`,
      `Matches: ${elements.length}`
    ];

    if (notes.length > 0) {
      lines.push(...notes.map((note) => `Note   : ${note}`));
    }

    if (elements.length === 0) {
      lines.push("Result : No matching elements found.");
      return lines.join("\n");
    }

    lines.push("Details:");
    elements.forEach((el, index) => {
      lines.push(`  [${index + 1}] ${describeElement(el)}`);
      const datasetSummary = formatDataset(el);
      if (datasetSummary !== "none") {
        lines.push(`      dataset -> { ${datasetSummary} }`);
      }
    });

    return lines.join("\n");
  }

  /* -------------------------------------------------------------------------
   * 3. DOM Querying & UI Rendering Helpers
   * ---------------------------------------------------------------------- */

  /**
   * Captures the initial dataset values of all sample cards so Reset can restore them.
   * @param {HTMLElement} board
   * @returns {Map<HTMLElement, Record<string, string>>}
   */
  function captureInitialCardState(board) {
    const snapshot = new Map();
    const cards = board.querySelectorAll(".card");

    cards.forEach((card) => {
      snapshot.set(card, { ...card.dataset });
    });

    return snapshot;
  }

  /**
   * Syncs a card's visible level badge and meta text with its current dataset attributes.
   * @param {HTMLElement} card
   */
  function syncCardUI(card) {
    const levelBadge = card.querySelector('[data-role="level-badge"]');
    const metaText = card.querySelector('[data-role="meta-text"]');

    if (levelBadge) {
      levelBadge.textContent = card.dataset.level || "";
    }

    if (metaText) {
      const status = card.dataset.status || "available";
      const picks = card.dataset.picks || "0";
      metaText.textContent = `Status: ${status} · Picks: ${picks}`;
    }
  }

  /**
   * Removes highlight styling from all previously highlighted elements.
   * @param {HTMLElement} board
   */
  function clearHighlights(board) {
    board.querySelectorAll(`.${CONFIG.highlightClass}`).forEach((el) => {
      el.classList.remove(CONFIG.highlightClass);
    });
  }

  /**
   * Highlights the matched elements inside the playground board.
   * @param {HTMLElement} board
   * @param {Element[]} elements
   */
  function highlightElements(board, elements) {
    clearHighlights(board);
    elements.forEach((el) => {
      if (el && el.classList) {
        el.classList.add(CONFIG.highlightClass);
      }
    });
  }

  /**
   * Updates the active state on toolbar buttons.
   * @param {HTMLElement} toolbar
   * @param {HTMLElement | null} activeButton
   */
  function setActiveToolbarButton(toolbar, activeButton) {
    toolbar.querySelectorAll("button").forEach((btn) => {
      btn.classList.toggle(CONFIG.activeButtonClass, btn === activeButton);
    });
  }

  /**
   * Renders the inspector summary tiles and formatted log output.
   * @param {object} ui
   * @param {string} methodLabel
   * @param {Element[]} elements
   * @param {string[]} [notes]
   */
  function renderInspector(ui, methodLabel, elements, notes = []) {
    const primary = elements[0] || null;

    ui.method.textContent = methodLabel;
    ui.count.textContent = String(elements.length);
    ui.element.textContent = primary
      ? `<${primary.tagName.toLowerCase()}${primary.id ? `#${primary.id}` : ""}>`
      : "none";
    ui.dataset.textContent = primary ? formatDataset(primary) : "none";
    ui.log.textContent = buildLogReport(methodLabel, elements, notes);
  }

  /**
   * Resets highlights, card datasets, UI badges, active button state, and inspector output.
   * @param {object} ui
   * @param {Map<HTMLElement, Record<string, string>>} initialCardState
   */
  function resetPlayground(ui, initialCardState) {
    clearHighlights(ui.board);
    setActiveToolbarButton(ui.buttons, null);

    initialCardState.forEach((savedDataset, card) => {
      Object.keys(card.dataset).forEach((key) => {
        delete card.dataset[key];
      });
      Object.entries(savedDataset).forEach(([key, value]) => {
        card.dataset[key] = value;
      });
      syncCardUI(card);
    });

    ui.method.textContent = "None yet";
    ui.count.textContent = "0";
    ui.element.textContent = "—";
    ui.dataset.textContent = "—";
    ui.log.textContent = CONFIG.defaultLog;
  }

  /* -------------------------------------------------------------------------
   * 4. Demo Handlers & Event Listeners
   * ---------------------------------------------------------------------- */

  /**
   * Runs one of the toolbar selector demos.
   * @param {string} demoName
   * @param {object} ui
   * @param {Map<HTMLElement, Record<string, string>>} initialCardState
   */
  function runSelectorDemo(demoName, ui, initialCardState) {
    switch (demoName) {
      case "id": {
        const title = document.getElementById("boardTitle");
        const matched = title ? [title] : [];
        highlightElements(ui.board, matched);
        renderInspector(ui, "document.getElementById('boardTitle')", matched);
        break;
      }

      case "query-first": {
        const firstCard = document.querySelector("#board .card");
        const matched = firstCard ? [firstCard] : [];
        highlightElements(ui.board, matched);
        renderInspector(ui, "document.querySelector('.card')", matched, [
          "Returns only the first matching element in document order."
        ]);
        break;
      }

      case "query-attr": {
        const advancedCard = document.querySelector('[data-level="advanced"]');
        const matched = advancedCard ? [advancedCard] : [];
        highlightElements(ui.board, matched);
        renderInspector(
          ui,
          "document.querySelector('[data-level=\"advanced\"]')",
          matched
        );
        break;
      }

      case "query-all": {
        const tags = Array.from(document.querySelectorAll("#board .tag"));
        highlightElements(ui.board, tags);
        renderInspector(ui, "document.querySelectorAll('.tag')", tags, [
          "Returns a static NodeList containing every matching element."
        ]);
        break;
      }

      case "closest": {
        const nestedButton = ui.board.querySelector('[data-action="pick"]');
        const closestCard = nestedButton ? nestedButton.closest(".card") : null;
        const matched = closestCard ? [closestCard] : [];
        highlightElements(ui.board, matched);
        renderInspector(ui, "button.closest('.card')", matched, [
          "Travels up from the nested Pick button to its nearest .card ancestor."
        ]);
        break;
      }

      case "dataset-read": {
        const cards = Array.from(ui.board.querySelectorAll(".card"));
        highlightElements(ui.board, cards);
        renderInspector(ui, "element.dataset (read all cards)", cards, [
          "Reads all data-* attributes as camelCase properties on HTMLElement.dataset."
        ]);
        break;
      }

      case "dataset-update": {
        const firstCard = ui.board.querySelector(".card");
        if (!firstCard) {
          return;
        }

        const previousLevel = firstCard.dataset.level;
        const nextLevel = getNextLevel(previousLevel);
        firstCard.dataset.level = nextLevel;
        firstCard.dataset.status = "updated";
        syncCardUI(firstCard);

        highlightElements(ui.board, [firstCard]);
        renderInspector(
          ui,
          "card.dataset.level = '" + nextLevel + "'",
          [firstCard],
          [
            `Updated data-level from "${previousLevel}" to "${nextLevel}" and set data-status="updated".`
          ]
        );
        break;
      }

      case "reset": {
        resetPlayground(ui, initialCardState);
        break;
      }

      default:
        break;
    }
  }

  /**
   * Handles delegated clicks inside the sample board to demonstrate Element.prototype.closest
   * and live HTMLElement.dataset mutation.
   * @param {MouseEvent} event
   * @param {object} ui
   */
  function handleBoardClick(event, ui) {
    const target = event.target;
    if (!(target instanceof Element)) {
      return;
    }

    const actionButton = target.closest("[data-action]");
    if (actionButton) {
      const card = actionButton.closest(".card");
      if (!card) {
        return;
      }

      setActiveToolbarButton(ui.buttons, null);

      if (actionButton.dataset.action === "pick") {
        const nextPicks = Number(card.dataset.picks || 0) + 1;
        card.dataset.picks = String(nextPicks);
        card.dataset.status = "picked";
        syncCardUI(card);

        highlightElements(ui.board, [card]);
        renderInspector(
          ui,
          "event.target.closest('.card') + dataset",
          [card],
          [
            `Delegated click on <button data-action="pick"> resolved parent card "${card.dataset.course}".`,
            `Updated card.dataset.picks to "${card.dataset.picks}" and card.dataset.status to "picked".`
          ]
        );
        return;
      }

      if (actionButton.dataset.action === "cycle-level") {
        const previousLevel = card.dataset.level;
        const nextLevel = getNextLevel(previousLevel);
        card.dataset.level = nextLevel;
        syncCardUI(card);

        highlightElements(ui.board, [card]);
        renderInspector(
          ui,
          "event.target.closest('.card') + dataset.level",
          [card],
          [`Cycled data-level from "${previousLevel}" to "${nextLevel}" on "${card.dataset.course}".`]
        );
        return;
      }
    }

    const clickedTag = target.closest(".tag");
    if (clickedTag) {
      const parentCard = clickedTag.closest(".card");
      setActiveToolbarButton(ui.buttons, null);
      const matched = parentCard ? [clickedTag, parentCard] : [clickedTag];
      highlightElements(ui.board, matched);
      renderInspector(
        ui,
        "event.target.closest('.tag') -> .closest('.card')",
        matched,
        [
          `Clicked tag "${clickedTag.textContent.trim()}" (data-topic="${clickedTag.dataset.topic || ""}") inside card "${parentCard ? parentCard.dataset.course : "none"}".`
        ]
      );
      return;
    }

    const clickedListItem = target.closest("#list li");
    if (clickedListItem) {
      setActiveToolbarButton(ui.buttons, null);
      highlightElements(ui.board, [clickedListItem]);
      renderInspector(
        ui,
        "event.target.closest('#list li')",
        [clickedListItem],
        [`Matched list step ${clickedListItem.dataset.step || "unknown"} via event delegation.`]
      );
    }
  }

  /**
   * Initializes the DOM Selectors Playground.
   */
  function init() {
    const ui = {
      board: document.getElementById("board"),
      buttons: document.getElementById("buttons"),
      method: document.getElementById("inspectorMethod"),
      count: document.getElementById("inspectorCount"),
      element: document.getElementById("inspectorElement"),
      dataset: document.getElementById("inspectorDataset"),
      log: document.getElementById("log")
    };

    if (
      !ui.board ||
      !ui.buttons ||
      !ui.method ||
      !ui.count ||
      !ui.element ||
      !ui.dataset ||
      !ui.log
    ) {
      return;
    }

    const initialCardState = captureInitialCardState(ui.board);

    ui.buttons.addEventListener("click", (event) => {
      const button = event.target.closest("button[data-demo]");
      if (!button) {
        return;
      }

      const demoName = button.dataset.demo;
      setActiveToolbarButton(ui.buttons, demoName === "reset" ? null : button);
      runSelectorDemo(demoName, ui, initialCardState);
    });

    ui.board.addEventListener("click", (event) => {
      handleBoardClick(event, ui);
    });
  }

  init();
})();
