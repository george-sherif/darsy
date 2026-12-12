const STORAGE_KEY = "darsy-enrolled";
const list = document.getElementById("courseList");
const searchInput = document.getElementById("search");
const categorySelect = document.getElementById("category");
const sortSelect = document.getElementById("sort");
const countLine = document.getElementById("count");

let enrolled = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

function sortCourses(items, mode) {
  let compareFn = null;
  if (mode === "students") compareFn = (a, b) => b.students - a.students;
  else if (mode === "price") compareFn = (a, b) => a.price - b.price;
  else if (mode === "title") compareFn = (a, b) => a.title.localeCompare(b.title);
  if (!compareFn) return items.slice();
  return typeof items.toSorted === "function" ? items.toSorted(compareFn) : items.slice().sort(compareFn);
}

function sumHours(items) {
  const hours = items.map((c) => c.hours);
  if (hours.length === 0) return 0;
  return typeof Math.sumPrecise === "function"
    ? Math.sumPrecise(hours)
    : hours.reduce((acc, h) => acc + h, 0);
}

function showCourses() {
  const query = searchInput.value.trim().toLowerCase();
  const category = categorySelect.value;

  const filtered = courses.filter((course) => {
    const text = (course.title + " " + course.teacher + " " + course.tags.join(" ") + " " + course.about).toLowerCase();
    return text.includes(query) && (category === "All" || course.category === category);
  });

  const result = sortCourses(filtered, sortSelect.value);
  const totalHours = sumHours(result);
  countLine.textContent = `${result.length} courses, ${totalHours} hours in total` +
    (enrolled.length > 0 ? ` · ${enrolled.length} enrolled` : "");

  list.innerHTML = "";
  if (result.length === 0) {
    list.innerHTML = `<p>No courses match your search.</p>`;
    return;
  }

  result.forEach((course) => {
    const card = document.createElement("div");
    card.className = "course";
    const isEnrolled = enrolled.includes(course.id);
    const tagsHtml = course.tags.map((tag) => `<span class="tag">${tag}</span>`).join("");

    card.innerHTML =
      `<div class="top"><span class="badge">${course.category}</span><span class="badge level">${course.level}</span></div>` +
      `<div class="body"><h3><a href="course.html?id=${course.id}">${course.title}</a></h3>` +
      `<p class="info">${course.about}</p><div class="tags">${tagsHtml}</div>` +
      `<p class="meta">${course.teacher} &middot; ${course.hours} hours &middot; ${course.students} students</p></div>` +
      `<div class="bottom"><span class="price">${course.price} EGP</span>` +
      `<button type="button" data-id="${course.id}"${isEnrolled ? ' class="done"' : ""}>${isEnrolled ? "Enrolled" : "Enrol"}</button></div>`;
    list.appendChild(card);
  });
}

list.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  const id = button.getAttribute("data-id");
  const position = enrolled.indexOf(id);
  if (position === -1) enrolled.push(id);
  else enrolled.splice(position, 1);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(enrolled));
  showCourses();
});

searchInput.addEventListener("input", showCourses);
categorySelect.addEventListener("change", showCourses);
sortSelect.addEventListener("change", showCourses);
searchInput.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    searchInput.value = "";
    showCourses();
  }
});

showCourses();
