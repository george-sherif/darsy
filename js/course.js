// Single course details page: reads ?id= from the URL and manages enrolment state.
const STORAGE_KEY = "darsy-enrolled";

function createEl(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined && text !== null) el.textContent = String(text);
  return el;
}

function getIdFromUrl() {
  const rawId = new URLSearchParams(window.location.search).get("id");
  const trimmed = rawId ? rawId.trim() : "";
  return trimmed || null;
}

function findCourseById(id) {
  if (!id || typeof courses === "undefined" || !Array.isArray(courses)) return null;
  const target = String(id).trim().toLowerCase();
  return courses.find((c) => String(c.id).trim().toLowerCase() === target) || null;
}

function getEnrolledIds() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    return [];
  }
}

function saveEnrolledIds(ids) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  } catch (err) {}
}

function isCourseEnrolled(ids, id) {
  return ids.some((savedId) => String(savedId) === String(id));
}

function renderNotFound(container, breadcrumbEl, requestedId) {
  document.title = "Course not found - درسي";
  if (breadcrumbEl) breadcrumbEl.textContent = "Course not found";
  container.innerHTML = "";
  const section = createEl("section", "course-not-found");
  const msg = requestedId
    ? `We could not find a course matching "${requestedId}". It may have been moved or removed.`
    : "No course ID was provided in the page URL.";
  const backLink = createEl("a", "back-link", "Back to all courses");
  backLink.href = "index.html";
  section.append(createEl("h1", "", "Course not found"), createEl("p", "", msg), backLink);
  container.appendChild(section);
}

function renderCourse(container, breadcrumbEl, course) {
  document.title = `${course.title} - درسي`;
  if (breadcrumbEl) breadcrumbEl.textContent = course.title;
  container.innerHTML = "";

  const left = createEl("div", "left");
  const badges = createEl("div", "course-badges");
  badges.append(createEl("span", "badge", course.category), createEl("span", "badge level", course.level));
  left.append(badges, createEl("h1", "", course.title), createEl("p", "", course.about));

  if (Array.isArray(course.tags) && course.tags.length > 0) {
    const tagsWrap = createEl("div", "tags");
    course.tags.forEach((tag) => tagsWrap.appendChild(createEl("span", "tag", tag)));
    left.appendChild(tagsWrap);
  }

  left.appendChild(createEl("h2", "", "Course modules"));
  const moduleList = document.createElement("ul");
  const modules = Array.isArray(course.modules) ? course.modules : [];
  modules.forEach((name, i) => moduleList.appendChild(createEl("li", "", `${i + 1}. ${name}`)));
  left.appendChild(moduleList);

  const side = createEl("aside", "side");
  side.appendChild(createEl("p", "price", `${course.price} EGP`));

  const metaList = document.createElement("dl");
  [
    ["Instructor", course.teacher],
    ["Duration", `${course.hours} hours`],
    ["Category", course.category],
    ["Level", course.level],
    ["Modules", `${modules.length} modules`],
    ["Students", Number(course.students).toLocaleString()]
  ].forEach(([label, value]) => {
    const row = document.createElement("div");
    row.append(createEl("dt", "", label), createEl("dd", "", value));
    metaList.appendChild(row);
  });

  const enrolBtn = createEl("button", "", "");
  enrolBtn.type = "button";
  enrolBtn.id = "enrolBtn";

  const enrolNote = createEl("p", "enrol-note", "");
  enrolNote.id = "enrolNote";
  enrolNote.setAttribute("aria-live", "polite");

  side.append(metaList, enrolBtn, enrolNote);
  container.append(left, side);

  function updateEnrolUI() {
    const enrolled = isCourseEnrolled(getEnrolledIds(), course.id);
    enrolBtn.textContent = enrolled ? "Enrolled (click to unenrol)" : "Enrol in this course";
    enrolBtn.classList.toggle("done", enrolled);
    enrolBtn.setAttribute("aria-pressed", String(enrolled));
    enrolNote.textContent = enrolled
      ? "You are enrolled in this course. Your status is saved in this browser."
      : "Save this course to track it on the catalogue page.";
    enrolNote.classList.toggle("is-enrolled", enrolled);
  }

  enrolBtn.addEventListener("click", () => {
    const ids = getEnrolledIds();
    const updated = isCourseEnrolled(ids, course.id)
      ? ids.filter((savedId) => String(savedId) !== String(course.id))
      : [...ids, course.id];
    saveEnrolledIds(updated);
    updateEnrolUI();
  });

  window.addEventListener("storage", (e) => { if (e.key === STORAGE_KEY) updateEnrolUI(); });
  updateEnrolUI();
}

(() => {
  const container = document.getElementById("course");
  if (!container) return;
  const breadcrumbEl = document.getElementById("breadcrumbTitle");
  const requestedId = getIdFromUrl();
  const course = findCourseById(requestedId);
  if (course) renderCourse(container, breadcrumbEl, course);
  else renderNotFound(container, breadcrumbEl, requestedId);
})();
