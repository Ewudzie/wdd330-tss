// main.js - entry script for the home page (index.html)
import { getJSON, renderListWithTemplate } from "./utils.mjs";
import NewsService from "./NewsService.mjs";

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

// HTML for one news headline
function newsItemTemplate(story) {
  return `<li class="news-item">
    <a href="${story.url}" target="_blank" rel="noopener">${story.title}</a>
    <span class="news-item__meta">${story.score} points · by ${story.by}</span>
  </li>`;
}

async function loadNews() {
  const list = document.querySelector(".news-list");
  list.innerHTML = "<li>Loading the latest IT news…</li>";
  try {
    const stories = await new NewsService().getTopStories(5);
    renderListWithTemplate(newsItemTemplate, list, stories);
  } catch (err) {
    list.innerHTML = "<li>Sorry, the news could not be loaded right now.</li>";
  }
}

loadNews();
