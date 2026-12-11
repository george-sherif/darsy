// Single course details page: reads ?id= from the URL and manages enrolment state.

function getIdFromUrl() {
  const params = new URLSearchParams(window.location.search);
  return params.get("id");
}

const courseId = getIdFromUrl();
let course = null;

for (let i = 0; i < courses.length; i++) {
  if (courses[i].id === courseId) {
    course = courses[i];
    break;
  }
}

const box = document.getElementById("course");

if (!course) {
  box.innerHTML = '<h1>Course not found</h1><p>Go back to the <a href="index.html">course list</a>.</p>';
} else {
  document.title = course.title + " - درسي";

  const moduleList = course.modules.map(function (name, index) {
    return "<li>" + (index + 1) + ". " + name + "</li>";
  }).join("");

  box.innerHTML =
    '<div class="left">' +
      '<p class="info">' + course.category + ' / ' + course.level + '</p>' +
      '<h1>' + course.title + '</h1>' +
      '<p>' + course.about + '</p>' +
      '<h2>What is inside</h2>' +
      '<ul>' + moduleList + '</ul>' +
    '</div>' +
    '<div class="side">' +
      '<p class="price">' + course.price + ' EGP</p>' +
      '<p class="info">' + course.hours + ' hours with ' + course.teacher + '</p>' +
      '<dl>' +
        '<div><dt>Level</dt><dd>' + course.level + '</dd></div>' +
        '<div><dt>Students</dt><dd>' + course.students + '</dd></div>' +
        '<div><dt>Language</dt><dd>English</dd></div>' +
      '</dl>' +
      '<p><button id="enrol"></button></p>' +
      '<p class="info" id="note"></p>' +
    '</div>';

  const enrolButton = document.getElementById("enrol");
  const noteLine = document.getElementById("note");

  function renderEnrolState() {
    const enrolled = JSON.parse(localStorage.getItem("darsy-enrolled") || "[]");
    const isEnrolled = enrolled.indexOf(course.id) !== -1;

    if (isEnrolled) {
      enrolButton.textContent = "Enrolled (click to remove)";
      enrolButton.className = "done";
      noteLine.textContent = "Saved. You will find it marked on the course list.";
    } else {
      enrolButton.textContent = "Enrol in this course";
      enrolButton.className = "";
      noteLine.textContent = "";
    }
  }

  enrolButton.addEventListener("click", function () {
    const enrolled = JSON.parse(localStorage.getItem("darsy-enrolled") || "[]");
    const position = enrolled.indexOf(course.id);

    if (position === -1) {
      enrolled.push(course.id);
    } else {
      enrolled.splice(position, 1);
    }

    localStorage.setItem("darsy-enrolled", JSON.stringify(enrolled));
    renderEnrolState();
  });

  renderEnrolState();
}
