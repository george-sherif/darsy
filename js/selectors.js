// DOM selectors demo: runs each selector used in the site and prints the result on screen.

const logBox = document.getElementById("log");
let lines = [];

function write(text) {
  lines.push(text);
  logBox.textContent = lines.join("\n");
}

function describe(element) {
  if (!element) return "null";
  const text = element.textContent.trim().replace(/\s+/g, " ").slice(0, 40);
  return "<" + element.tagName.toLowerCase() + ">  " + text;
}

document.getElementById("buttons").addEventListener("click", function (event) {
  const name = event.target.getAttribute("data-demo");
  if (!name) return;

  if (name === "id") {
    const title = document.getElementById("boardTitle");
    write("getElementById('boardTitle')");
    write("  found: " + describe(title));

  } else if (name === "class") {
    const first = document.querySelector(".card");
    write("querySelector('.card')");
    write("  found: " + describe(first));

  } else if (name === "attr") {
    const advanced = document.querySelector('[data-level="advanced"]');
    write("querySelector('[data-level=\"advanced\"]')");
    write("  found: " + describe(advanced));

  } else if (name === "all") {
    const tags = document.querySelectorAll(".tag");
    write("querySelectorAll('.tag')");
    write("  matches: " + tags.length);
    tags.forEach(function (tag, i) {
      write("  " + i + ": " + tag.textContent);
    });

  } else if (name === "closest") {
    const button = document.querySelector("[data-action]");
    const card = button.closest(".card");
    write("button.closest('.card')");
    write("  card: " + describe(card));
    write("  course id: " + card.getAttribute("data-course"));

  } else if (name === "dataset") {
    const cards = document.querySelectorAll(".card");
    write("element.dataset");
    cards.forEach(function (card) {
      write("  " + card.getAttribute("data-course") + " / " + card.dataset.level);
    });

  } else if (name === "traverse") {
    const second = document.querySelectorAll("#list li")[1];
    write("second list item");
    write("  parent: " + second.parentElement.tagName);
    write("  previous: " + describe(second.previousElementSibling));
    write("  next: " + describe(second.nextElementSibling));

  } else if (name === "clear") {
    lines = [];
    logBox.textContent = "Console cleared.";
  }
});

// Event delegation on the sample board container
document.getElementById("board").addEventListener("click", function (event) {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const card = button.closest(".card");
  write("clicked inside card " + card.getAttribute("data-course"));
});
