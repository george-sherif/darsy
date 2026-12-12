const STORAGE_KEY = "darsy-enrolled";
const container = document.getElementById("course");
const breadcrumbEl = document.getElementById("breadcrumbTitle");

function getIdFromUrl() {
  const params = new URLSearchParams(window.location.search);
  return params.get("id");
}

const course = courses.find((c) => c.id === getIdFromUrl());

if (!course) {
  document.title = "Course not found - درسي";
  breadcrumbEl.textContent = "Course not found";
  container.innerHTML =
    `<div class="course-not-found"><h1>Course not found</h1>` +
    `<p>We could not find the requested course.</p>` +
    `<a class="back-link" href="index.html">Back to all courses</a></div>`;
} else {
  document.title = course.title + " - درسي";
  breadcrumbEl.textContent = course.title;

  const tagsHtml = course.tags.map((t) => `<span class="tag">${t}</span>`).join("");
  const modulesHtml = course.modules.map((m, i) => `<li>${i + 1}. ${m}</li>`).join("");

  container.innerHTML =
    `<div class="left">` +
      `<div class="course-badges"><span class="badge">${course.category}</span><span class="badge level">${course.level}</span></div>` +
      `<h1>${course.title}</h1><p>${course.about}</p>` +
      `<div class="tags">${tagsHtml}</div>` +
      `<h2>Course modules</h2><ul>${modulesHtml}</ul>` +
    `</div>` +
    `<aside class="side">` +
      `<p class="price">${course.price} EGP</p>` +
      `<dl>` +
        `<div><dt>Instructor</dt><dd>${course.teacher}</dd></div>` +
        `<div><dt>Duration</dt><dd>${course.hours} hours</dd></div>` +
        `<div><dt>Category</dt><dd>${course.category}</dd></div>` +
        `<div><dt>Level</dt><dd>${course.level}</dd></div>` +
        `<div><dt>Modules</dt><dd>${course.modules.length} modules</dd></div>` +
        `<div><dt>Students</dt><dd>${course.students.toLocaleString()}</dd></div>` +
      `</dl>` +
      `<button type="button" id="enrolBtn"></button>` +
      `<p class="enrol-note" id="enrolNote"></p>` +
    `</aside>`;

  const enrolBtn = document.getElementById("enrolBtn");
  const enrolNote = document.getElementById("enrolNote");

  function updateEnrolUI() {
    const enrolled = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    const isEnrolled = enrolled.includes(course.id);
    enrolBtn.textContent = isEnrolled ? "Enrolled (click to unenrol)" : "Enrol in this course";
    enrolBtn.classList.toggle("done", isEnrolled);
    enrolNote.textContent = isEnrolled
      ? "You are enrolled in this course. Your status is saved in this browser."
      : "Save this course to track it on the catalogue page.";
    enrolNote.classList.toggle("is-enrolled", isEnrolled);
  }

  enrolBtn.addEventListener("click", () => {
    const enrolled = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    const pos = enrolled.indexOf(course.id);
    if (pos === -1) enrolled.push(course.id);
    else enrolled.splice(pos, 1);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(enrolled));
    updateEnrolUI();
  });

  updateEnrolUI();
}
