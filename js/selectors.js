(() => {
  "use strict";
  const HIGHLIGHT = "dom-highlight";
  const ACTIVE_BTN = "active-demo";
  const LEVELS = ["beginner", "intermediate", "advanced"];
  const DEFAULT_LOG = "Select a DOM API button above or click a nested element inside any card to inspect the match.";

  function describeElement(el) {
    if (!el) return "null";
    const id = el.id ? `#${el.id}` : "";
    const classes = Array.from(el.classList).filter((c) => c !== HIGHLIGHT);
    const classPart = classes.length ? `.${classes.join(".")}` : "";
    const preview = el.textContent.trim().replace(/\s+/g, " ").slice(0, 48);
    return `<${el.tagName.toLowerCase()}${id}${classPart}> "${preview}"`;
  }

  function formatDataset(el) {
    const entries = el && el.dataset ? Object.entries(el.dataset) : [];
    return entries.length ? entries.map(([k, v]) => `${k}="${v}"`).join(", ") : "none";
  }

  function nextLevel(current) {
    return LEVELS[(LEVELS.indexOf(current) + 1) % LEVELS.length];
  }

  function buildLogReport(methodLabel, elements, notes = []) {
    const lines = [`Method : ${methodLabel}`, `Matches: ${elements.length}`];
    notes.forEach((note) => lines.push(`Note   : ${note}`));
    if (!elements.length) {
      lines.push("Result : No matching elements found.");
      return lines.join("\n");
    }
    lines.push("Details:");
    elements.forEach((el, i) => {
      lines.push(`  [${i + 1}] ${describeElement(el)}`);
      const ds = formatDataset(el);
      if (ds !== "none") lines.push(`      dataset -> { ${ds} }`);
    });
    return lines.join("\n");
  }

  function syncCardUI(card) {
    const badge = card.querySelector('[data-role="level-badge"]');
    const meta = card.querySelector('[data-role="meta-text"]');
    if (badge) badge.textContent = card.dataset.level || "";
    if (meta) meta.textContent = `Status: ${card.dataset.status || "available"} · Picks: ${card.dataset.picks || "0"}`;
  }

  function highlight(board, elements) {
    board.querySelectorAll(`.${HIGHLIGHT}`).forEach((el) => el.classList.remove(HIGHLIGHT));
    elements.forEach((el) => el && el.classList && el.classList.add(HIGHLIGHT));
  }

  function setActiveButton(toolbar, activeBtn) {
    toolbar.querySelectorAll("button").forEach((btn) => btn.classList.toggle(ACTIVE_BTN, btn === activeBtn));
  }

  function inspect(ui, methodLabel, elements, notes = [], highlightBoard = true) {
    if (highlightBoard) highlight(ui.board, elements);
    const primary = elements[0] || null;
    ui.method.textContent = methodLabel;
    ui.count.textContent = String(elements.length);
    ui.element.textContent = primary ? `<${primary.tagName.toLowerCase()}${primary.id ? `#${primary.id}` : ""}>` : "none";
    ui.dataset.textContent = primary ? formatDataset(primary) : "none";
    ui.log.textContent = buildLogReport(methodLabel, elements, notes);
  }

  function resetPlayground(ui, snapshot) {
    highlight(ui.board, []);
    setActiveButton(ui.buttons, null);
    snapshot.forEach((saved, card) => {
      Object.keys(card.dataset).forEach((k) => delete card.dataset[k]);
      Object.entries(saved).forEach(([k, v]) => { card.dataset[k] = v; });
      syncCardUI(card);
    });
    ui.method.textContent = "None yet";
    ui.count.textContent = "0";
    ui.element.textContent = "—";
    ui.dataset.textContent = "—";
    ui.log.textContent = DEFAULT_LOG;
  }

  const demos = {
    id: (ui) => {
      const el = document.getElementById("boardTitle");
      inspect(ui, "document.getElementById('boardTitle')", el ? [el] : []);
    },
    "query-first": (ui) => {
      const el = document.querySelector("#board .card");
      inspect(ui, "document.querySelector('.card')", el ? [el] : [], ["Returns only the first matching element in document order."]);
    },
    "query-attr": (ui) => {
      const el = document.querySelector('[data-level="advanced"]');
      inspect(ui, "document.querySelector('[data-level=\"advanced\"]')", el ? [el] : []);
    },
    "query-all": (ui) => {
      const tags = Array.from(document.querySelectorAll("#board .tag"));
      inspect(ui, "document.querySelectorAll('.tag')", tags, ["Returns a static NodeList containing every matching element."]);
    },
    closest: (ui) => {
      const btn = ui.board.querySelector('[data-action="pick"]');
      const card = btn ? btn.closest(".card") : null;
      inspect(ui, "button.closest('.card')", card ? [card] : [], ["Travels up from the nested Pick button to its nearest .card ancestor."]);
    },
    "dataset-read": (ui) => {
      const cards = Array.from(ui.board.querySelectorAll(".card"));
      inspect(ui, "element.dataset (read all cards)", cards, ["Reads all data-* attributes as camelCase properties on HTMLElement.dataset."]);
    },
    "dataset-update": (ui) => {
      const card = ui.board.querySelector(".card");
      if (!card) return;
      const prev = card.dataset.level;
      const next = nextLevel(prev);
      card.dataset.level = next;
      card.dataset.status = "updated";
      syncCardUI(card);
      inspect(ui, `card.dataset.level = '${next}'`, [card], [`Updated data-level from "${prev}" to "${next}" and set data-status="updated".`]);
    },
    reset: (ui, snapshot) => resetPlayground(ui, snapshot)
  };

  function handleBoardClick(event, ui) {
    if (!(event.target instanceof Element)) return;
    const actionBtn = event.target.closest("[data-action]");
    if (actionBtn) {
      const card = actionBtn.closest(".card");
      if (!card) return;
      setActiveButton(ui.buttons, null);
      if (actionBtn.dataset.action === "pick") {
        card.dataset.picks = String(Number(card.dataset.picks || 0) + 1);
        card.dataset.status = "picked";
        syncCardUI(card);
        return inspect(ui, "event.target.closest('.card') + dataset", [card], [
          `Delegated click on <button data-action="pick"> resolved parent card "${card.dataset.course}".`,
          `Updated card.dataset.picks to "${card.dataset.picks}" and card.dataset.status to "picked".`
        ]);
      }
      if (actionBtn.dataset.action === "cycle-level") {
        const prev = card.dataset.level;
        card.dataset.level = nextLevel(prev);
        syncCardUI(card);
        return inspect(ui, "event.target.closest('.card') + dataset.level", [card], [
          `Cycled data-level from "${prev}" to "${card.dataset.level}" on "${card.dataset.course}".`
        ]);
      }
    }

    const tag = event.target.closest(".tag");
    if (tag) {
      const parentCard = tag.closest(".card");
      setActiveButton(ui.buttons, null);
      const matched = parentCard ? [tag, parentCard] : [tag];
      return inspect(ui, "event.target.closest('.tag') -> .closest('.card')", matched, [
        `Clicked tag "${tag.textContent.trim()}" (data-topic="${tag.dataset.topic || ""}") inside card "${parentCard ? parentCard.dataset.course : "none"}".`
      ]);
    }

    const listItem = event.target.closest("#list li");
    if (listItem) {
      setActiveButton(ui.buttons, null);
      inspect(ui, "event.target.closest('#list li')", [listItem], [
        `Matched list step ${listItem.dataset.step || "unknown"} via event delegation.`
      ]);
    }
  }

  const ui = {
    board: document.getElementById("board"),
    buttons: document.getElementById("buttons"),
    method: document.getElementById("inspectorMethod"),
    count: document.getElementById("inspectorCount"),
    element: document.getElementById("inspectorElement"),
    dataset: document.getElementById("inspectorDataset"),
    log: document.getElementById("log")
  };
  if (Object.values(ui).some((el) => !el)) return;

  const snapshot = new Map();
  ui.board.querySelectorAll(".card").forEach((card) => snapshot.set(card, { ...card.dataset }));

  ui.buttons.addEventListener("click", (event) => {
    const btn = event.target.closest("button[data-demo]");
    if (!btn || !demos[btn.dataset.demo]) return;
    setActiveButton(ui.buttons, btn.dataset.demo === "reset" ? null : btn);
    demos[btn.dataset.demo](ui, snapshot);
  });

  ui.board.addEventListener("click", (event) => handleBoardClick(event, ui));
})();
