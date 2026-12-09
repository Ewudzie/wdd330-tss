// Quote page: fills the service list and handles the quote form
import { getJSON, loadHeaderFooter } from "./utils.mjs";

loadHeaderFooter();

const serviceSelect = document.querySelector("#service");

// Builds one <option> for the Service dropdown
function serviceOptionTemplate(service) {
  return `<option value="${service.id}">${service.name}</option>`;
}

// Adds every service from services.json to the dropdown,
// and pre-selects one if the URL has ?service=...
async function loadServiceOptions() {
  try {
    const services = await getJSON("/json/services.json");
    serviceSelect.insertAdjacentHTML(
      "beforeend",
      services.map(serviceOptionTemplate).join(""),
    );

    const params = new URLSearchParams(window.location.search);
    const chosen = params.get("service");
    if (chosen) serviceSelect.value = chosen;
  } catch {
    serviceSelect.insertAdjacentHTML(
      "beforeend",
      `<option value="other">Other (describe below)</option>`,
    );
  }
}

loadServiceOptions();

const form = document.querySelector("#quote-form");

// Clearer messages than the browser defaults for some fields
const customMessages = {
  phone:
    "Enter a phone number like 024 123 4567, or include your country code (e.g. +234 803 123 4567).",
  details: "Please describe your project in at least 10 characters.",
};

// Removes all error messages from a previous attempt
function clearErrors() {
  form.querySelectorAll(".field-error").forEach((error) => error.remove());
  form.querySelectorAll("[aria-invalid]").forEach((field) => {
    field.removeAttribute("aria-invalid");
    field.removeAttribute("aria-describedby");
  });
}

// Shows an error message under one field and links it for screen readers
function showError(field) {
  const message =
    field.validity.valueMissing || !customMessages[field.name]
      ? field.validationMessage
      : customMessages[field.name];

  field.setAttribute("aria-invalid", "true");
  field.setAttribute("aria-describedby", `${field.id}-error`);
  field.insertAdjacentHTML(
    "afterend",
    `<p class="field-error" id="${field.id}-error">${message}</p>`,
  );
}

// Saves the quote request to localStorage
function saveQuote(quote) {
  const quotes = JSON.parse(localStorage.getItem("tss-quotes")) ?? [];
  quotes.push(quote);
  localStorage.setItem("tss-quotes", JSON.stringify(quotes));
}

// Replaces the form with a thank-you message and a summary
function showThankYou(quote) {
  form.outerHTML = `<div class="quote-thanks" role="status">
    <h2>Thanks, ${quote.firstName}!</h2>
    <p>We received your request for <strong>${quote.serviceName}</strong> in ${quote.location}.</p>
    <p>We'll contact you at ${quote.email} or ${quote.phone} within one business day.</p>
    <a href="/index.html" class="button">Back to Home</a>
  </div>`;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  clearErrors();

  if (!form.checkValidity()) {
    const invalidFields = [...form.elements].filter(
      (field) => field.willValidate && !field.validity.valid,
    );
    invalidFields.forEach(showError);
    invalidFields[0].focus();
    return;
  }

  // Turn the form into a plain object: { firstName: "...", email: "...", ... }
  const quote = Object.fromEntries(new FormData(form));
  quote.serviceName = serviceSelect.selectedOptions[0].textContent;
  quote.date = new Date().toISOString();

  saveQuote(quote);
  showThankYou(quote);
});
