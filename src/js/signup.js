// signup.js - entry script for the sign up page
import { loadHeaderFooter } from "./utils.mjs";
import FormValidator from "./FormValidator.mjs";

loadHeaderFooter();

const form = document.querySelector("#signup-form");
const confirmEmail = document.querySelector("#confirm-email");

const validator = new FormValidator(form, {
  phone:
    "Enter a phone number like 024 123 4567, or include your country code (e.g. +234 803 123 4567).",
});

// Replaces the form with a welcome message
function showWelcome(profile) {
  form.outerHTML = `<div class="quote-thanks" role="status">
    <h2>Welcome to TSS, ${profile.firstName}!</h2>
    <p>Your profile is saved. Your details will be filled in for you when you request a quote.</p>
    <a href="/quote/index.html" class="button">Request a Quote</a>
  </div>`;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  // Mark Confirm email invalid if it doesn't match, so it shows with the other errors
  const emailsMatch =
    confirmEmail.value.trim().toLowerCase() ===
    form.email.value.trim().toLowerCase();
  confirmEmail.setCustomValidity(
    emailsMatch ? "" : "The email addresses don't match.",
  );

  if (!validator.validate()) return;

  const profile = Object.fromEntries(new FormData(form));
  delete profile.confirmEmail;
  profile.updates = form.updates.checked;

  localStorage.setItem("tss-profile", JSON.stringify(profile));
  showWelcome(profile);
});
