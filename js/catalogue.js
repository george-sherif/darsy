// Course catalogue engine: live search, category filter, toSorted() sorting,
// Math.sumPrecise() hours calculation, Escape key reset, and enrolment toggle.

const STORAGE_KEY = "darsy-enrolled";

const list = document.getElementById("courseList");
const searchInput = document.getElementById("search");
const categorySelect = document.getElementById("category");
const sortSelect = document.getElementById("sort");
const countLine = document.getElementById("count");

const catalogCourses = (typeof courses !== "undefined" && Array.isArray(courses)) ? courses : [];

/**
 * Load enrolled course IDs from localStorage safely.
 * Returns an empty array if storage is unavailable or corrupted.
 */
function loadEnrolled() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = JSON.parse(raw || "[]");
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed.filter((id) => typeof id === "string");
  } catch (error) {
    return [];
  }
}

/**
 * Persist enrolled course IDs to localStorage without throwing on quota/privacy errors.
 */
function saveEnrolled(ids) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  } catch (error) {
    // Ignore storage errors in restricted browsing modes
  }
}

let enrolled = loadEnrolled();

/**
 * Escape HTML special characters before inserting dynamic text into card markup.
 */
function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Filter courses by multi-term text query (across title, teacher, tags, category,
 * level, and description) and by selected category.
 */
function filterCourses(items, query, category) {
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);

  return items.filter((course) => {
    const tagsText = Array.isArray(course.tags) ? course.tags.join(" ") : "";
    const searchable = [
      course.title,
      course.teacher,
      tagsText,
      course.category,
      course.level,
      course.about
    ].join(" ").toLowerCase();

    const matchText = terms.length === 0 || terms.every((term) => searchable.includes(term));
    const matchCategory = category === "All" || course.category === category;

    return matchText && matchCategory;
  });
}

/**
 * Return a sorted copy of the course array without mutating the original list.
 * Uses ES2023+ Array.prototype.toSorted() with a slice().sort() fallback.
 */
function sortCourses(items, sortMode) {
  let compareFn = null;

  if (sortMode === "students") {
    compareFn = (a, b) => b.students - a.students;
  } else if (sortMode === "price") {
    compareFn = (a, b) => a.price - b.price;
  } else if (sortMode === "title") {
    compareFn = (a, b) => a.title.localeCompare(b.title);
  }

  if (!compareFn) {
    return items.slice();
  }

  return (typeof items.toSorted === "function")
    ? items.toSorted(compareFn)
    : items.slice().sort(compareFn);
}

/**
 * Calculate total hours for the displayed courses.
 * Uses ES2026 Math.sumPrecise() with a reduce() fallback and avoids -0 on empty arrays.
 */
function sumHours(items) {
  const hours = items.map((course) => Number(course.hours) || 0);

  if (hours.length === 0) {
    return 0;
  }

  return (typeof Math.sumPrecise === "function")
    ? Math.sumPrecise(hours)
    : hours.reduce((acc, h) => acc + h, 0);
}

/**
 * Update the live summary counter with course count, total hours, and enrolled count.
 */
function updateSummary(result, totalHours) {
  const courseLabel = result.length === 1 ? "course" : "courses";
  const hourLabel = totalHours === 1 ? "hour" : "hours";
  const enrolledCount = enrolled.filter((id) =>
    catalogCourses.some((course) => course.id === id)
  ).length;

  let text = `${result.length} ${courseLabel}, ${totalHours} ${hourLabel} in total`;
  if (enrolledCount > 0) {
    text += ` · ${enrolledCount} enrolled`;
  }

  countLine.textContent = text;
}

/**
 * Build a single course card DOM element.
 */
function buildCourseCard(course) {
  const card = document.createElement("div");
  card.className = "course";

  const isEnrolled = enrolled.includes(course.id);
  const tagsHtml = (Array.isArray(course.tags) ? course.tags : [])
    .map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`)
    .join("");

  card.innerHTML =
    `<div class="top">` +
      `<span class="badge">${escapeHtml(course.category)}</span>` +
      `<span class="badge level">${escapeHtml(course.level)}</span>` +
    `</div>` +
    `<div class="body">` +
      `<h3><a href="course.html?id=${encodeURIComponent(course.id)}">${escapeHtml(course.title)}</a></h3>` +
      `<p class="info">${escapeHtml(course.about)}</p>` +
      `<div class="tags">${tagsHtml}</div>` +
      `<p class="meta">${escapeHtml(course.teacher)} &middot; ${Number(course.hours) || 0} hours &middot; ${Number(course.students) || 0} students</p>` +
    `</div>` +
    `<div class="bottom">` +
      `<span class="price">${Number(course.price) || 0} EGP</span>` +
      `<button type="button" data-id="${escapeHtml(course.id)}" aria-pressed="${isEnrolled}"${isEnrolled ? ' class="done"' : ""}>` +
        `${isEnrolled ? "Enrolled" : "Enrol"}` +
      `</button>` +
    `</div>`;

  return card;
}

/**
 * Filter, sort, compute total hours, and render matching course cards.
 */
function showCourses() {
  const filtered = filterCourses(catalogCourses, searchInput.value, categorySelect.value);
  const result = sortCourses(filtered, sortSelect.value);
  const totalHours = sumHours(result);

  updateSummary(result, totalHours);
  list.innerHTML = "";

  if (result.length === 0) {
    const emptyBox = document.createElement("div");
    emptyBox.style.gridColumn = "1 / -1";
    emptyBox.innerHTML =
      `<p>No course matches your search or filters.</p>` +
      `<button type="button" class="plain" data-action="reset">Reset filters</button>`;
    list.appendChild(emptyBox);
    return;
  }

  const fragment = document.createDocumentFragment();
  result.forEach((course) => {
    fragment.appendChild(buildCourseCard(course));
  });
  list.appendChild(fragment);
}

/**
 * Check whether any search query, category filter, or sort option is active.
 */
function hasActiveFilters() {
  return searchInput.value !== "" || categorySelect.value !== "All" || sortSelect.value !== "default";
}

/**
 * Reset search text, category filter, and sort order back to defaults.
 */
function resetFilters() {
  searchInput.value = "";
  categorySelect.value = "All";
  sortSelect.value = "default";
  showCourses();
}

/**
 * Toggle enrolment state for a course ID and persist changes in localStorage.
 */
function toggleEnrolment(courseId) {
  const position = enrolled.indexOf(courseId);

  if (position === -1) {
    enrolled.push(courseId);
  } else {
    enrolled.splice(position, 1);
  }

  saveEnrolled(enrolled);
  showCourses();
}

if (list && searchInput && categorySelect && sortSelect && countLine) {
  countLine.setAttribute("aria-live", "polite");

  // Event delegation: handle enrolment toggles and empty-state reset button clicks
  list.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;

    if (button.getAttribute("data-action") === "reset") {
      resetFilters();
      return;
    }

    const id = button.getAttribute("data-id");
    if (!id) return;

    toggleEnrolment(id);
  });

  searchInput.addEventListener("input", showCourses);
  categorySelect.addEventListener("change", showCourses);
  sortSelect.addEventListener("change", showCourses);

  // Global Escape key shortcut resets search input, category filter, and sort order
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && hasActiveFilters()) {
      resetFilters();
    }
  });

  // Sync enrolment badges if updated in another tab or from the course details page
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
