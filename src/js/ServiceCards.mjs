// ServiceCards.mjs - service cards shared by the home and services pages
import { getJSON, renderListWithTemplate } from "./utils.mjs";

// HTML for one service card, with a link that pre-selects it on the quote form
function serviceCardTemplate(service) {
  return `<li class="service-card">
    <span class="service-card__icon" aria-hidden="true">${service.icon}</span>
    <h3>${service.name}</h3>
    <p>${service.description}</p>
    <a href="/quote/index.html?service=${service.id}" class="service-card__link">
      Request a quote<span class="visually-hidden"> for ${service.name}</span>
    </a>
  </li>`;
}

// Loads services.json and renders a card for each service into listElement
export async function loadServiceCards(listElement) {
  const services = await getJSON("/json/services.json");
  renderListWithTemplate(serviceCardTemplate, listElement, services);
}
