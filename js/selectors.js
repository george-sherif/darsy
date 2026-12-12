const board = document.getElementById("board");
const buttons = document.getElementById("buttons");
const log = document.getElementById("log");
const levels = ["beginner", "intermediate", "advanced"];

function showMatch(label, elements, note) {
  board.querySelectorAll(".dom-highlight").forEach((el) => el.classList.remove("dom-highlight"));
  elements.forEach((el) => el.classList.add("dom-highlight"));
  const lines = [`Method : ${label}`, `Matches: ${elements.length}`];
  if (note) lines.push(`Note   : ${note}`);
  elements.forEach((el, i) => {
    const text = el.textContent.trim().replace(/\s+/g, " ").slice(0, 45);
    const ds = Object.entries(el.dataset).map(([k, v]) => `${k}="${v}"`).join(", ");
    lines.push(`  [${i + 1}] <${el.tagName.toLowerCase()}> "${text}"${ds ? ` | dataset: { ${ds} }` : ""}`);
  });
  log.textContent = lines.join("\n");
}

buttons.addEventListener("click", (event) => {
  const btn = event.target.closest("button[data-demo]");
  if (!btn) return;
  buttons.querySelectorAll("button").forEach((b) => b.classList.remove("active-demo"));
  const demo = btn.dataset.demo;
  if (demo !== "reset") btn.classList.add("active-demo");

  if (demo === "id") {
    showMatch("document.getElementById('boardTitle')", [document.getElementById("boardTitle")]);
  } else if (demo === "query-first") {
    showMatch("document.querySelector('.card')", [board.querySelector(".card")], "Returns the first matching element.");
  } else if (demo === "query-attr") {
    showMatch("document.querySelector('[data-level=\"advanced\"]')", [document.querySelector('[data-level="advanced"]')]);
  } else if (demo === "query-all") {
    showMatch("document.querySelectorAll('.tag')", Array.from(document.querySelectorAll("#board .tag")));
  } else if (demo === "closest") {
    const card = board.querySelector('[data-action="pick"]').closest(".card");
    showMatch("button.closest('.card')", [card], "Finds the nearest .card ancestor.");
  } else if (demo === "dataset") {
    const card = board.querySelector(".card");
    const next = levels[(levels.indexOf(card.dataset.level) + 1) % levels.length];
    card.dataset.level = next;
    card.querySelector(".badge.level").textContent = next;
    showMatch(`card.dataset.level = '${next}'`, [card]);
  } else if (demo === "reset") {
    board.querySelectorAll(".dom-highlight").forEach((el) => el.classList.remove("dom-highlight"));
    const firstCard = board.querySelector(".card");
    firstCard.dataset.level = "beginner";
    firstCard.querySelector(".badge.level").textContent = "beginner";
    log.textContent = "Click any selector button above or Pick a card to see the result.";
  }
});

board.addEventListener("click", (event) => {
  const btn = event.target.closest('button[data-action="pick"]');
  if (!btn) return;
  const card = btn.closest(".card");
  showMatch("event.target.closest('.card')", [card], `Picked "${card.dataset.course}" (${card.dataset.level})`);
});
