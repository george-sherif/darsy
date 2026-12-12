// Course catalogue engine: live search, category filter, toSorted(), Math.sumPrecise(), and enrolment toggle.
const STORAGE_KEY = "darsy-enrolled";
const list = document.getElementById("courseList");
const searchInput = document.getElementById("search");
const categorySelect = document.getElementById("category");
const sortSelect = document.getElementById("sort");
const countLine = document.getElementById("count");
const catalogCourses = (typeof courses !== "undefined" && Array.isArray(courses)) ? courses : [];

function loadEnrolled() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(parsed) ? parsed.filter((id) => typeof id === "string") : [];
  } catch (error) {
    return [];
  }
}

function saveEnrolled(ids) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  } catch (error) {}
}

let enrolled = loadEnrolled();

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

function filterCourses(items, query, category) {
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return items.filter((course) => {
    const tagsText = Array.isArray(course.tags) ? course.tags.join(" ") : "";
    const searchable = [course.title, course.teacher, tagsText, course.category, course.level, course.about]
      .join(" ").toLowerCase();
    const matchText = terms.length === 0 || terms.every((term) => searchable.includes(term));
    return matchText && (category === "All" || course.category === category);
  });
}

function sortCourses(items, sortMode) {
  const comparators = {
    students: (a, b) => b.students - a.students,
    price: (a, b) => a.price - b.price,
    title: (a, b) => a.title.localeCompare(b.title)
  };
  const compareFn = comparators[sortMode];
  if (!compareFn) return items.slice();
  return (typeof items.toSorted === "function") ? items.toSorted(compareFn) : items.slice().sort(compareFn);
}

function sumHours(items) {
  const hours = items.map((course) => Number(course.hours) || 0);
  if (hours.length === 0) return 0;
  return (typeof Math.sumPrecise === "function")
    ? Math.sumPrecise(hours)
    : hours.reduce((acc, h) => acc + h, 0);
}

function updateSummary(result, totalHours) {
  const courseLabel = result.length === 1 ? "course" : "courses";
  const hourLabel = totalHours === 1 ? "hour" : "hours";
  const enrolledCount = enrolled.filter((id) => catalogCourses.some((c) => c.id === id)).length;
  let text = `${result.length} ${courseLabel}, ${totalHours} ${hourLabel} in total`;
  if (enrolledCount > 0) text += ` · ${enrolledCount} enrolled`;
  countLine.textContent = text;
}

function buildCourseCard(course) {
  const card = document.createElement("div");
  card.className = "course";
  const isEnrolled = enrolled.includes(course.id);
  const tagsHtml = (Array.isArray(course.tags) ? course.tags : [])
    .map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("");

  card.innerHTML =
    `<div class="top"><span class="badge">${escapeHtml(course.category)}</span>` +
    `<span class="badge level">${escapeHtml(course.level)}</span></div>` +
    `<div class="body"><h3><a href="course.html?id=${encodeURIComponent(course.id)}">${escapeHtml(course.title)}</a></h3>` +
    `<p class="info">${escapeHtml(course.about)}</p><div class="tags">${tagsHtml}</div>` +
    `<p class="meta">${escapeHtml(course.teacher)} &middot; ${Number(course.hours) || 0} hours &middot; ${Number(course.students) || 0} students</p></div>` +
    `<div class="bottom"><span class="price">${Number(course.price) || 0} EGP</span>` +
    `<button type="button" data-id="${escapeHtml(course.id)}" aria-pressed="${isEnrolled}"${isEnrolled ? ' class="done"' : ""}>` +
    `${isEnrolled ? "Enrolled" : "Enrol"}</button></div>`;
  return card;
}

function showCourses() {
  const filtered = filterCourses(catalogCourses, searchInput.value, categorySelect.value);
  const result = sortCourses(filtered, sortSelect.value);
  updateSummary(result, sumHours(result));
  list.innerHTML = "";

  if (result.length === 0) {
    const emptyBox = document.createElement("div");
    emptyBox.style.gridColumn = "1 / -1";
    emptyBox.innerHTML = `<p>No course matches your search or filters.</p><button type="button" class="plain" data-action="reset">Reset filters</button>`;
    list.appendChild(emptyBox);
    return;
  }

  const fragment = document.createDocumentFragment();
  result.forEach((course) => fragment.appendChild(buildCourseCard(course)));
  list.appendChild(fragment);
}

function resetFilters() {
  searchInput.value = "";
  categorySelect.value = "All";
  sortSelect.value = "default";
  showCourses();
}

function toggleEnrolment(courseId) {
  const position = enrolled.indexOf(courseId);
  if (position === -1) enrolled.push(courseId);
  else enrolled.splice(position, 1);
  saveEnrolled(enrolled);
  showCourses();
}

if (list && searchInput && categorySelect && sortSelect && countLine) {
  countLine.setAttribute("aria-live", "polite");

  list.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    if (button.getAttribute("data-action") === "reset") return resetFilters();
    const id = button.getAttribute("data-id");
    if (id) toggleEnrolment(id);
  });

  searchInput.addEventListener("input", showCourses);
  categorySelect.addEventListener("change", showCourses);
  sortSelect.addEventListener("change", showCourses);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && (searchInput.value !== "" || categorySelect.value !== "All" || sortSelect.value !== "default")) {
      resetFilters();
    }
  });

  window.addEventListener("storage", (event) => {
    if (event.key === STORAGE_KEY) {
      enrolled = loadEnrolled();
      showCourses();
    }
  });

  window.addEventListener("pageshow", () => {
    enrolled = loadEnrolled();
    showCourses();
  });

  showCourses();
}
