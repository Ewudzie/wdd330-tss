// main.js - entry script for the home page (index.html)
import { getJSON, renderListWithTemplate } from "./utils.mjs";

// HTML for one service card
function serviceCardTemplate(service) {
  return `<li class="service-card">
    <span class="service-card__icon" aria-hidden="true">${service.icon}</span>
    <h3>${service.name}</h3>
    <p>${service.description}</p>
  </li>`;
}

async function loadServices() {
  const services = await getJSON("/json/services.json");
  const list = document.querySelector(".service-list");
  renderListWithTemplate(serviceCardTemplate, list, services);
}

loadServices();
