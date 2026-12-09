// checkout.js - entry script for the checkout page
import {
  loadHeaderFooter,
  prefillFromProfile,
  updateCartCount,
} from "./utils.mjs";
import CheckoutProcess from "./CheckoutProcess.mjs";
import FormValidator from "./FormValidator.mjs";

loadHeaderFooter();

const checkout = new CheckoutProcess();
const form = document.querySelector("#checkout-form");
const momoFields = document.querySelector("#momo-fields");

const phoneMessage =
  "Enter a phone number like 024 123 4567, or include your country code.";
const validator = new FormValidator(form, {
  phone: phoneMessage,
  momoNumber: phoneMessage,
});

// Show the Mobile Money fields only when Mobile Money is chosen.
// A disabled fieldset is skipped by validation, so COD needs no MoMo number.
function updatePaymentFields() {
  const usingMomo = form.payment.value === "momo";
  momoFields.disabled = !usingMomo;
  momoFields.classList.toggle("hide", !usingMomo);
}

// Replaces the page content with the order confirmation
function showConfirmation(order) {
  const paymentNote =
    order.customer.payment === "momo"
      ? `A ${order.customer.momoNetwork} payment request for $${order.total.toFixed(2)} would now be sent to ${order.customer.momoNumber}.`
      : `Please have $${order.total.toFixed(2)} ready when your order arrives.`;

  document.querySelector(".checkout").innerHTML = `
    <div class="quote-thanks" role="status">
      <h1>Thank you, ${order.customer.firstName}!</h1>
      <p>Your order number is <strong>${order.id}</strong>.</p>
      <p>${paymentNote}</p>
      <p>We'll deliver to ${order.customer.address}, ${order.customer.city}.</p>
      <a href="/supplies/index.html" class="button">Continue Shopping</a>
    </div>`;
}

if (checkout.items.length === 0) {
  // Nothing to check out: send the customer back to the cart
  location.assign("/cart/index.html");
} else {
  checkout.displaySummary();
  prefillFromProfile(form);
  updatePaymentFields();

  form.addEventListener("change", (event) => {
    if (event.target.name === "payment") updatePaymentFields();
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!validator.validate()) return;

    const order = checkout.placeOrder(Object.fromEntries(new FormData(form)));
    updateCartCount();
    showConfirmation(order);
  });
}
