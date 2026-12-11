// Course catalogue: live search, category filter, sorting, and enrolment toggle.

const list = document.getElementById("courseList");
const searchInput = document.getElementById("search");
const categorySelect = document.getElementById("category");
const sortSelect = document.getElementById("sort");
const countLine = document.getElementById("count");

// Load enrolled course IDs saved in browser storage
const enrolled = JSON.parse(localStorage.getItem("darsy-enrolled") || "[]");

function sortCourses(items, sortMode) {
  let compareFn = null;

  if (sortMode === "students") {
    compareFn = function (a, b) { return b.students - a.students; };
  } else if (sortMode === "price") {
    compareFn = function (a, b) { return a.price - b.price; };
  } else if (sortMode === "title") {
    compareFn = function (a, b) { return a.title.localeCompare(b.title); };
  }

  if (!compareFn) {
    return items;
  }

  // Use Array.prototype.toSorted (ES2023+/modern JS) when available to avoid mutating the original array
  return (typeof items.toSorted === "function")
    ? items.toSorted(compareFn)
    : items.slice().sort(compareFn);
}

function showCourses() {
  const text = searchInput.value.trim().toLowerCase();
  const category = categorySelect.value;
  const sort = sortSelect.value;

  // Filter by title, instructor, or tags, then match selected category
  const filtered = courses.filter(function (course) {
    const matchText = course.title.toLowerCase().indexOf(text) !== -1 ||
                      course.teacher.toLowerCase().indexOf(text) !== -1 ||
                      course.tags.join(" ").toLowerCase().indexOf(text) !== -1;
    const matchCategory = category === "All" || course.category === category;
    return matchText && matchCategory;
  });

  const result = sortCourses(filtered, sort);

  // Sum hours using Math.sumPrecise (ES2026) with a reduce fallback for older browsers
  const hours = result.map(function (course) { return course.hours; });
  const total = (typeof Math.sumPrecise === "function")
    ? Math.sumPrecise(hours)
    : hours.reduce(function (a, b) { return a + b; }, 0);

  countLine.textContent = result.length + " courses, " + total + " hours in total";

  list.innerHTML = "";

  if (result.length === 0) {
    list.innerHTML = "<p>No course matches what you typed.</p>";
    return;
  }

  result.forEach(function (course) {
    const card = document.createElement("div");
    card.className = "course";

    const isEnrolled = enrolled.indexOf(course.id) !== -1;

    const tagsHtml = course.tags.map(function (tag) {
      return '<span class="tag">' + tag + '</span>';
    }).join("");

    card.innerHTML =
      '<div class="top">' +
        '<span class="badge">' + course.category + '</span>' +
        '<span class="badge level">' + course.level + '</span>' +
      '</div>' +
      '<div class="body">' +
        '<h3><a href="course.html?id=' + course.id + '">' + course.title + '</a></h3>' +
        '<p class="info">' + course.about + '</p>' +
        '<div class="tags">' + tagsHtml + '</div>' +
        '<p class="meta">' + course.teacher + ' &middot; ' + course.hours + ' hours &middot; ' + course.students + ' students</p>' +
      '</div>' +
      '<div class="bottom">' +
        '<span class="price">' + course.price + ' EGP</span>' +
        '<button data-id="' + course.id + '"' + (isEnrolled ? ' class="done"' : '') + '>' +
          (isEnrolled ? "Enrolled" : "Enrol") +
        '</button>' +
      '</div>';

    list.appendChild(card);
  });
}

// Event delegation: one click listener on the list container instead of one per button
list.addEventListener("click", function (event) {
  const button = event.target.closest("button");
  if (!button) return;

  const id = button.getAttribute("data-id");
  const position = enrolled.indexOf(id);

  if (position === -1) {
    enrolled.push(id);
  } else {
    enrolled.splice(position, 1);
  }

  localStorage.setItem("darsy-enrolled", JSON.stringify(enrolled));
  showCourses();
});

searchInput.addEventListener("input", showCourses);
searchInput.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    searchInput.value = "";
    showCourses();
  }
});
categorySelect.addEventListener("change", showCourses);
sortSelect.addEventListener("change", showCourses);

showCourses();
