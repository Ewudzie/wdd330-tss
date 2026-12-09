// utils.mjs - small helper functions shared by every page
import Cart from "./Cart.mjs";

// Fetch a JSON file or API and return the parsed data
export async function getJSON(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }
  return response.json();
}

// Turn each item into HTML with templateFn and insert the result into parentElement
export function renderListWithTemplate(templateFn, parentElement, list) {
  parentElement.innerHTML = list.map(templateFn).join("");
}

// Render a single HTML string into parentElement, then run the optional callback
export function renderWithTemplate(template, parentElement, data, callback) {
  parentElement.innerHTML = template;
  if (callback) {
    callback(data);
  }
}

// Fetch an HTML file and return its contents as a string
export async function loadTemplate(path) {
  const response = await fetch(path);
  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }
  return response.text();
}

// Load the shared header and footer partials into the current page.
// Each page needs <header id="main-header"> and <footer id="main-footer">.
export async function loadHeaderFooter() {
  const [headerTemplate, footerTemplate] = await Promise.all([
    loadTemplate("/partials/header.html"),
    loadTemplate("/partials/footer.html"),
  ]);

  renderWithTemplate(
    headerTemplate,
    document.querySelector("#main-header"),
    null,
    updateCartCount,
  );
  renderWithTemplate(footerTemplate, document.querySelector("#main-footer"));
}

// Show the number of items in the cart next to the Cart link (hidden when 0)
export function updateCartCount() {
  const badge = document.querySelector(".cart-count");
  if (!badge) return;

  const count = new Cart().getCount();
  badge.textContent = count;
  badge.classList.toggle("hide", count === 0);
}

// Fills a form's matching fields from the saved Sign up profile, if there is one
export function prefillFromProfile(form) {
  const profile = JSON.parse(localStorage.getItem("tss-profile"));
  if (!profile) return;

  ["firstName", "lastName", "email", "phone", "country"].forEach((name) => {
    if (form.elements[name]) form.elements[name].value = profile[name] ?? "";
  });
}
