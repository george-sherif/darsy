/**
 * Contact Form Real-Time Validation (M3)
 * Validates name, email, topic, and message fields on blur, input/change, and submit
 * with accessible ARIA state updates and zero global namespace pollution.
 */
(() => {
  "use strict";

  /* -------------------------------------------------------------------------
   * 1. Configuration & Validation Rules
   * ---------------------------------------------------------------------- */
  const CONFIG = {
    formId: "contactForm",
    successId: "okMessage",
    invalidClass: "bad",
    validClass: "valid",
    successVisibleClass: "visible",
    emailPattern: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
    minNameLength: 3,
    minMessageLength: 20,
    fieldNames: ["name", "email", "topic", "message"],
    successMessage: "Thanks! Your message has been sent. We will reply by email soon."
  };

  /* -------------------------------------------------------------------------
   * 2. Pure Validation Logic Helpers
   * ---------------------------------------------------------------------- */

  /**
   * Validates a single field's value against its rules.
   * Pure function: returns an empty string when valid, or an error message when invalid.
   * @param {string} fieldName
   * @param {string} rawValue
   * @returns {string}
   */
  function validateFieldValue(fieldName, rawValue) {
    const value = rawValue.trim();

    switch (fieldName) {
      case "name":
        if (value.length === 0) {
          return "Please enter your full name.";
        }
        if (value.length < CONFIG.minNameLength) {
          return `Name must be at least ${CONFIG.minNameLength} characters long.`;
        }
        return "";

      case "email":
        if (value.length === 0) {
          return "Please enter your email address.";
        }
        if (!CONFIG.emailPattern.test(value)) {
          return "Please enter a valid email address (e.g. student@example.com).";
        }
        return "";

      case "topic":
        if (value === "") {
          return "Please select a topic for your message.";
        }
        return "";

      case "message":
        if (value.length === 0) {
          return "Please enter a message.";
        }
        if (value.length < CONFIG.minMessageLength) {
          return `Message must be at least ${CONFIG.minMessageLength} characters (${value.length}/${CONFIG.minMessageLength}).`;
        }
        return "";

      default:
        return "";
    }
  }

  /* -------------------------------------------------------------------------
   * 3. DOM Querying & UI State Rendering Helpers
   * ---------------------------------------------------------------------- */

  /**
   * Retrieves the DOM input and error container for a field name.
   * @param {HTMLFormElement} form
   * @param {string} fieldName
   * @returns {{ input: HTMLElement | null, errorEl: HTMLElement | null }}
   */
  function getFieldElements(form, fieldName) {
    const input = form.elements.namedItem(fieldName);
    const errorEl = document.getElementById(`${fieldName}Error`);
    return {
      input: input instanceof HTMLElement ? input : null,
      errorEl
    };
  }

  /**
   * Renders the validation state (error message, CSS classes, and aria-invalid) for a field.
   * @param {HTMLElement} input
   * @param {HTMLElement | null} errorEl
   * @param {string} errorMessage
   * @param {boolean} showValidState
   */
  function renderFieldState(input, errorEl, errorMessage, showValidState) {
    const isInvalid = errorMessage !== "";

    if (errorEl) {
      errorEl.textContent = errorMessage;
    }

    input.classList.toggle(CONFIG.invalidClass, isInvalid);
    input.classList.toggle(CONFIG.validClass, !isInvalid && showValidState);

    if (isInvalid) {
      input.setAttribute("aria-invalid", "true");
    } else if (showValidState) {
      input.setAttribute("aria-invalid", "false");
    } else {
      input.removeAttribute("aria-invalid");
    }
  }

  /**
   * Resets all visual and ARIA validation states on the form.
   * @param {HTMLFormElement} form
   * @param {Set<string>} touchedFields
   */
  function resetValidationState(form, touchedFields) {
    touchedFields.clear();

    CONFIG.fieldNames.forEach((fieldName) => {
      const { input, errorEl } = getFieldElements(form, fieldName);
      if (input) {
        renderFieldState(input, errorEl, "", false);
      }
    });
  }

  /**
   * Displays or clears the form-level success message.
   * @param {HTMLElement | null} successEl
   * @param {string} message
   */
  function renderSuccessMessage(successEl, message) {
    if (!successEl) {
      return;
    }
    successEl.textContent = message;
    successEl.classList.toggle(CONFIG.successVisibleClass, message !== "");
  }

  /* -------------------------------------------------------------------------
   * 4. Event Handlers & Entry Point
   * ---------------------------------------------------------------------- */

  /**
   * Validates a single field and updates its UI state.
   * @param {HTMLFormElement} form
   * @param {string} fieldName
   * @returns {boolean} True if valid, false otherwise.
   */
  function validateAndRenderField(form, fieldName) {
    const { input, errorEl } = getFieldElements(form, fieldName);
    if (!input) {
      return true;
    }

    const errorMessage = validateFieldValue(fieldName, input.value);
    renderFieldState(input, errorEl, errorMessage, errorMessage === "");
    return errorMessage === "";
  }

  /**
   * Initializes real-time validation event listeners on the contact form.
   */
  function init() {
    const form = document.getElementById(CONFIG.formId);
    if (!(form instanceof HTMLFormElement)) {
      return;
    }

    const successEl = document.getElementById(CONFIG.successId);
    const touchedFields = new Set();

    CONFIG.fieldNames.forEach((fieldName) => {
      const { input, errorEl } = getFieldElements(form, fieldName);
      if (!input) {
        return;
      }

      const handleLiveUpdate = () => {
        renderSuccessMessage(successEl, "");

        const errorMessage = validateFieldValue(fieldName, input.value);
        const hasVisibleError = errorEl ? errorEl.textContent !== "" : false;

        if (touchedFields.has(fieldName) || hasVisibleError) {
          renderFieldState(input, errorEl, errorMessage, errorMessage === "");
        } else if (errorMessage === "") {
          renderFieldState(input, errorEl, "", true);
        }
      };

      input.addEventListener("blur", () => {
        touchedFields.add(fieldName);
        validateAndRenderField(form, fieldName);
      });

      input.addEventListener("input", handleLiveUpdate);

      if (input.tagName === "SELECT") {
        input.addEventListener("change", () => {
          touchedFields.add(fieldName);
          handleLiveUpdate();
        });
      }
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      let firstInvalidInput = null;

      CONFIG.fieldNames.forEach((fieldName) => {
        touchedFields.add(fieldName);
        const isValid = validateAndRenderField(form, fieldName);

        if (!isValid && !firstInvalidInput) {
          const { input } = getFieldElements(form, fieldName);
          firstInvalidInput = input;
        }
      });

      if (firstInvalidInput) {
        renderSuccessMessage(successEl, "");
        firstInvalidInput.focus();
        return;
      }

      form.reset();
      resetValidationState(form, touchedFields);
      renderSuccessMessage(successEl, CONFIG.successMessage);
    });
  }

  init();
})();
