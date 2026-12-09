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
