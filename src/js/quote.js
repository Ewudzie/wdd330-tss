// Quote page: fills the service list and handles the quote form
import { getJSON, loadHeaderFooter } from "./utils.mjs";
import FormValidator from "./FormValidator.mjs";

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

const validator = new FormValidator(form, customMessages);
// Fills in the customer's details from their Sign up profile, if they have one
function prefillFromProfile() {
  const profile = JSON.parse(localStorage.getItem("tss-profile"));
  if (!profile) return;

  ["firstName", "lastName", "email", "phone"].forEach((name) => {
    form.elements[name].value = profile[name] ?? "";
  });
}

prefillFromProfile();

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
  if (!validator.validate()) return;

  // Turn the form into a plain object: { firstName: "...", email: "...", ... }
  const quote = Object.fromEntries(new FormData(form));
  quote.serviceName = serviceSelect.selectedOptions[0].textContent;
  quote.date = new Date().toISOString();

  saveQuote(quote);
  showThankYou(quote);
});
