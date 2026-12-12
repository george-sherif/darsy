(() => {
  "use strict";
  const form = document.getElementById("contactForm");
  if (!(form instanceof HTMLFormElement)) return;

  const successEl = document.getElementById("okMessage");
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const fieldNames = ["name", "email", "topic", "message"];
  const touched = new Set();

  function getErrorMessage(name, rawValue) {
    const value = rawValue.trim();
    if (name === "name") return !value ? "Please enter your full name." : value.length < 3 ? "Name must be at least 3 characters long." : "";
    if (name === "email") return !value ? "Please enter your email address." : !emailPattern.test(value) ? "Please enter a valid email address (e.g. student@example.com)." : "";
    if (name === "topic") return value === "" ? "Please select a topic for your message." : "";
    if (name === "message") return !value ? "Please enter a message." : value.length < 20 ? `Message must be at least 20 characters (${value.length}/20).` : "";
    return "";
  }

  function setFieldUI(input, errorBox, message, showValid) {
    const isInvalid = message !== "";
    if (errorBox) errorBox.textContent = message;
    if (!input) return;
    input.classList.toggle("bad", isInvalid);
    input.classList.toggle("valid", !isInvalid && showValid);
    if (isInvalid) input.setAttribute("aria-invalid", "true");
    else if (showValid) input.setAttribute("aria-invalid", "false");
    else input.removeAttribute("aria-invalid");
  }

  function checkField(name, value) {
    const input = form.elements[name];
    const errorBox = document.getElementById(name + "Error");
    const message = getErrorMessage(name, value);
    setFieldUI(input instanceof HTMLElement ? input : null, errorBox, message, message === "");
    return message === "";
  }

  function showSuccess(message) {
    if (!successEl) return;
    successEl.textContent = message;
    successEl.classList.toggle("visible", message !== "");
  }

  fieldNames.forEach((fieldName) => {
    const input = form.elements[fieldName];
    if (!(input instanceof HTMLElement)) return;
    const errorBox = document.getElementById(fieldName + "Error");
    const eventType = input.tagName === "SELECT" ? "change" : "input";

    input.addEventListener("blur", () => {
      touched.add(fieldName);
      checkField(fieldName, input.value);
    });

    input.addEventListener(eventType, () => {
      showSuccess("");
      if (eventType === "change") touched.add(fieldName);
      const message = getErrorMessage(fieldName, input.value);
      const hasError = errorBox ? errorBox.textContent !== "" : false;
      if (touched.has(fieldName) || hasError) checkField(fieldName, input.value);
      else if (message === "") setFieldUI(input, errorBox, "", true);
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    let firstInvalid = null;
    fieldNames.forEach((fieldName) => {
      touched.add(fieldName);
      if (!checkField(fieldName, form.elements[fieldName].value) && !firstInvalid) {
        firstInvalid = form.elements[fieldName];
      }
    });
    if (firstInvalid) {
      showSuccess("");
      firstInvalid.focus();
      return;
    }
    form.reset();
    touched.clear();
    fieldNames.forEach((name) => setFieldUI(form.elements[name], document.getElementById(name + "Error"), "", false));
    showSuccess("Thanks! Your message has been sent. We will reply by email soon.");
  });
})();
