// Single course details page: reads ?id= from the URL and manages enrolment state.

const STORAGE_KEY = "darsy-enrolled";

/**
 * Create an element with optional className and textContent.
 */
function createEl(tag, className, text) {
  const el = document.createElement(tag);
  if (className) {
    el.className = className;
  }
  if (text !== undefined && text !== null) {
    el.textContent = String(text);
  }
  return el;
}

/**
 * Read and trim the `id` query parameter from the current URL.
 */
function getCourseIdFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const rawId = params.get("id");
  if (!rawId) {
    return null;
  }
  const trimmed = rawId.trim();
  return trimmed ? trimmed : null;
}

/**
 * Find a course object matching `id` safely across string/number types and casing.
 */
function findCourseById(id) {
  if (!id || typeof courses === "undefined" || !Array.isArray(courses)) {
    return null;
  }
  const normalizedTarget = String(id).trim().toLowerCase();
  for (let i = 0; i < courses.length; i++) {
    if (String(courses[i].id).trim().toLowerCase() === normalizedTarget) {
      return courses[i];
    }
  }
  return null;
}

/**
 * Read enrolled course IDs from localStorage safely.
 */
function getEnrolledIds() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    return [];
  }
}

/**
 * Save enrolled course IDs to localStorage safely.
 */
function saveEnrolledIds(ids) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  } catch (err) {
    // Ignore storage quota or privacy mode errors
  }
}

/**
 * Check whether a course ID is present in the saved enrolled list.
 */
function isCourseEnrolled(ids, id) {
  const target = String(id);
  return ids.some(function (savedId) {
    return String(savedId) === target;
  });
}

/**
 * Render the fallback state when the course ID is missing or unknown.
 */
function renderNotFound(container, breadcrumbEl, requestedId) {
  document.title = "Course not found - درسي";
  if (breadcrumbEl) {
    breadcrumbEl.textContent = "Course not found";
  }

  container.innerHTML = "";
  const section = createEl("section", "course-not-found");

  section.appendChild(createEl("h1", "", "Course not found"));

  const message = requestedId
    ? 'We could not find a course matching "' + requestedId + '". It may have been moved or removed.'
    : "No course ID was provided in the page URL.";
  section.appendChild(createEl("p", "", message));

  const backLink = createEl("a", "back-link", "Back to all courses");
  backLink.href = "index.html";
  section.appendChild(backLink);

  container.appendChild(section);
}

/**
 * Build a single <dt>/<dd> metadata row inside the sidebar definition list.
 */
function createMetaRow(label, value) {
  const row = document.createElement("div");
  row.appendChild(createEl("dt", "", label));
  row.appendChild(createEl("dd", "", value));
  return row;
}

/**
 * Render the full course details, modules, metadata sidebar, and enrolment toggle.
 */
function renderCourse(container, breadcrumbEl, course) {
  document.title = course.title + " - درسي";
  if (breadcrumbEl) {
    breadcrumbEl.textContent = course.title;
  }

  container.innerHTML = "";

  // Left column: badges, title, description, tags, modules
  const left = createEl("div", "left");

  const badges = createEl("div", "course-badges");
  badges.appendChild(createEl("span", "badge", course.category));
  badges.appendChild(createEl("span", "badge level", course.level));
  left.appendChild(badges);

  left.appendChild(createEl("h1", "", course.title));
  left.appendChild(createEl("p", "", course.about));

  if (Array.isArray(course.tags) && course.tags.length > 0) {
    const tagsWrap = createEl("div", "tags");
    course.tags.forEach(function (tag) {
      tagsWrap.appendChild(createEl("span", "tag", tag));
    });
    left.appendChild(tagsWrap);
  }

  left.appendChild(createEl("h2", "", "Course modules"));
  const moduleList = document.createElement("ul");
  const modules = Array.isArray(course.modules) ? course.modules : [];
  modules.forEach(function (name, index) {
    moduleList.appendChild(createEl("li", "", (index + 1) + ". " + name));
  });
  left.appendChild(moduleList);

  // Right sidebar: price, metadata list, enrolment toggle
  const side = createEl("aside", "side");
  side.appendChild(createEl("p", "price", course.price + " EGP"));

  const metaList = document.createElement("dl");
  metaList.appendChild(createMetaRow("Instructor", course.teacher));
  metaList.appendChild(createMetaRow("Duration", course.hours + " hours"));
  metaList.appendChild(createMetaRow("Category", course.category));
  metaList.appendChild(createMetaRow("Level", course.level));
  metaList.appendChild(createMetaRow("Modules", modules.length + " modules"));
  metaList.appendChild(createMetaRow("Students", Number(course.students).toLocaleString()));
  side.appendChild(metaList);

  const enrolBtn = createEl("button", "", "");
  enrolBtn.type = "button";
  enrolBtn.id = "enrolBtn";
  side.appendChild(enrolBtn);

  const enrolNote = createEl("p", "enrol-note", "");
  enrolNote.id = "enrolNote";
  enrolNote.setAttribute("aria-live", "polite");
  side.appendChild(enrolNote);

  container.appendChild(left);
  container.appendChild(side);

  function updateEnrolUI() {
    const enrolledIds = getEnrolledIds();
    const enrolled = isCourseEnrolled(enrolledIds, course.id);

    if (enrolled) {
      enrolBtn.textContent = "Enrolled (click to unenrol)";
      enrolBtn.classList.add("done");
      enrolBtn.setAttribute("aria-pressed", "true");
      enrolNote.textContent = "You are enrolled in this course. Your status is saved in this browser.";
      enrolNote.classList.add("is-enrolled");
    } else {
      enrolBtn.textContent = "Enrol in this course";
      enrolBtn.classList.remove("done");
      enrolBtn.setAttribute("aria-pressed", "false");
      enrolNote.textContent = "Save this course to track it on the catalogue page.";
      enrolNote.classList.remove("is-enrolled");
    }
  }

  enrolBtn.addEventListener("click", function () {
    const enrolledIds = getEnrolledIds();
    if (isCourseEnrolled(enrolledIds, course.id)) {
      const updated = enrolledIds.filter(function (savedId) {
        return String(savedId) !== String(course.id);
      });
      saveEnrolledIds(updated);
    } else {
      enrolledIds.push(course.id);
      saveEnrolledIds(enrolledIds);
    }
    updateEnrolUI();
  });

  window.addEventListener("storage", function (event) {
    if (event.key === STORAGE_KEY) {
      updateEnrolUI();
    }
  });

  updateEnrolUI();
}

(function initCoursePage() {
  const container = document.getElementById("course");
  if (!container) {
    return;
  }
  const breadcrumbEl = document.getElementById("breadcrumbTitle");
  const requestedId = getCourseIdFromUrl();
  const course = findCourseById(requestedId);

  if (!course) {
    renderNotFound(container, breadcrumbEl, requestedId);
  } else {
    renderCourse(container, breadcrumbEl, course);
  }
})();
