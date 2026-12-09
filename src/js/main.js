// main.js - entry script for the home page (index.html)
import { renderListWithTemplate, loadHeaderFooter } from "./utils.mjs";
import { loadServiceCards } from "./ServiceCards.mjs";
import NewsService from "./NewsService.mjs";

loadHeaderFooter();
loadServiceCards(document.querySelector(".service-list"));

// HTML for one news headline (works for both news sources)
function newsItemTemplate(story) {
  return `<li class="news-item">
    <a href="${story.url}" target="_blank" rel="noopener">${story.title}</a>
    <span class="news-item__meta">${story.meta}</span>
  </li>`;
}

// Show Ghana tech news first; if that fails, fall back to Hacker News
async function loadNews() {
  const list = document.querySelector(".news-list");
  const heading = document.querySelector(".news h2");
  const news = new NewsService();

  list.innerHTML = "<li>Loading the latest IT news…</li>";

  try {
    const stories = await news.getGhanaTechNews(5);
    if (stories.length === 0) throw new Error("No Ghana stories found");
    heading.textContent = "Latest IT News in Ghana";
    renderListWithTemplate(newsItemTemplate, list, stories);
  } catch {
    try {
      const stories = await news.getTopStories(5);
      heading.textContent = "Latest Global IT News";
      renderListWithTemplate(newsItemTemplate, list, stories);
    } catch {
      list.innerHTML =
        "<li>Sorry, the news could not be loaded right now.</li>";
    }
  }
}
loadNews();
