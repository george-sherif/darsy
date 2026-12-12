const form = document.getElementById("contactForm");
const okMessage = document.getElementById("okMessage");
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const fieldNames = ["name", "email", "topic", "message"];

function checkField(name, value) {
  const errorBox = document.getElementById(name + "Error");
  let message = "";

  if (name === "name" && value.trim().length < 3) {
    message = "Write your name please.";
  } else if (name === "email" && !emailPattern.test(value.trim())) {
    message = "This email does not look right.";
  } else if (name === "topic" && value === "") {
    message = "Choose a topic.";
  } else if (name === "message" && value.trim().length < 20) {
    message = "Write a bit more, at least 20 characters.";
  }

  const input = form.elements[name];
  errorBox.textContent = message;
  input.classList.toggle("bad", message !== "");
  input.classList.toggle("valid", message === "");
  return message === "";
}

fieldNames.forEach((fieldName) => {
  const input = form.elements[fieldName];
  const eventType = input.tagName === "SELECT" ? "change" : "input";
  input.addEventListener("blur", () => checkField(fieldName, input.value));
  input.addEventListener(eventType, () => {
    okMessage.textContent = "";
    okMessage.classList.remove("visible");
    if (document.getElementById(fieldName + "Error").textContent !== "") {
      checkField(fieldName, input.value);
    }
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  let allValid = true;
  fieldNames.forEach((fieldName) => {
    if (!checkField(fieldName, form.elements[fieldName].value)) allValid = false;
  });
  if (!allValid) return;

  form.reset();
  fieldNames.forEach((name) => form.elements[name].classList.remove("valid", "bad"));
  okMessage.textContent = "Thanks! Your message has been sent. We will reply by email soon.";
  okMessage.classList.add("visible");
});
