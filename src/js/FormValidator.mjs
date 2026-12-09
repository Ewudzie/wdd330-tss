// FormValidator.mjs - shows accessible error messages for any form
export default class FormValidator {
  // form: the <form> element; customMessages: { fieldName: "message" }
  constructor(form, customMessages = {}) {
    this.form = form;
    this.customMessages = customMessages;
  }

  // Removes all error messages from a previous attempt
  clearErrors() {
    this.form
      .querySelectorAll(".field-error")
      .forEach((error) => error.remove());
    this.form.querySelectorAll("[aria-invalid]").forEach((field) => {
      field.removeAttribute("aria-invalid");
      field.removeAttribute("aria-describedby");
    });
  }

  // Shows an error message under one field and links it for screen readers
  showError(field, message) {
    field.setAttribute("aria-invalid", "true");
    field.setAttribute("aria-describedby", `${field.id}-error`);
    field.insertAdjacentHTML(
      "afterend",
      `<p class="field-error" id="${field.id}-error">${message}</p>`,
    );
  }

  // Picks our custom message, or the browser's message for empty fields
  messageFor(field) {
    if (field.validity.valueMissing || !this.customMessages[field.name]) {
      return field.validationMessage;
    }
    return this.customMessages[field.name];
  }

  // Checks the whole form. Shows errors and returns false if anything is wrong.
  validate() {
    this.clearErrors();
    if (this.form.checkValidity()) return true;

    const invalidFields = [...this.form.elements].filter(
      (field) => field.willValidate && !field.validity.valid,
    );
    invalidFields.forEach((field) =>
      this.showError(field, this.messageFor(field)),
    );
    invalidFields[0].focus();
    return false;
  }
}
