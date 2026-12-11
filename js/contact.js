// Contact form: real-time field validation on blur/input and final check on submit.

const form = document.getElementById("contactForm");
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const fieldNames = ["name", "email", "topic", "message"];

function checkField(name, value) {
  const errorBox = document.getElementById(name + "Error");
  let message = "";

  if (name === "name" && value.trim().length < 3) {
    message = "Write your name please.";
  }
  if (name === "email" && !emailPattern.test(value.trim())) {
    message = "This email does not look right.";
  }
  if (name === "topic" && value === "") {
    message = "Choose a topic.";
  }
  if (name === "message" && value.trim().length < 20) {
    message = "Write a bit more, at least 20 characters.";
  }

  const input = form.elements[name];
  errorBox.textContent = message;
  if (input) {
    input.classList.toggle("bad", message !== "");
  }
  return message === "";
}

// Validate each field as the user leaves it or edits it
fieldNames.forEach(function (fieldName) {
  const input = form.elements[fieldName];
  const eventType = input.tagName === "SELECT" ? "change" : "input";

  input.addEventListener("blur", function () {
    checkField(fieldName, input.value);
  });

  input.addEventListener(eventType, function () {
    const errorBox = document.getElementById(fieldName + "Error");
    if (errorBox.textContent !== "") {
      checkField(fieldName, input.value);
    }
  });
});

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const nameOk = checkField("name", form.name.value);
  const emailOk = checkField("email", form.email.value);
  const topicOk = checkField("topic", form.topic.value);
  const messageOk = checkField("message", form.message.value);

  const okBox = document.getElementById("okMessage");

  if (nameOk && emailOk && topicOk && messageOk) {
    okBox.textContent = "Thanks, we got it. We will reply on your email.";
    form.reset();
  } else {
    okBox.textContent = "";
  }
});
