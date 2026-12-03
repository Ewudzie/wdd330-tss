// NewsService.mjs - fetches technology news from two external APIs:
//   1. NewsData.io  - Ghana technology news (needs a free key in src/.env)
//   2. Hacker News  - global tech news (free, no key), used as the fallback
import { getJSON } from "./utils.mjs";

const hackerNewsURL = "https://hacker-news.firebaseio.com/v0/";
const newsDataURL = "https://newsdata.io/api/1/latest";
const newsDataKey = import.meta.env.VITE_NEWSDATA_KEY;

// Every method returns stories in the same shape, so one template can show them:
// { title, url, meta }

export default class NewsService {
  // Ghana technology news from NewsData.io
  async getGhanaTechNews(count = 5) {
    if (!newsDataKey) {
      throw new Error("No NewsData API key found in .env");
    }
    const url = `${newsDataURL}?apikey=${newsDataKey}&country=gh&category=technology&language=en`;
    const data = await getJSON(url);

    return data.results
      .filter((article) => !article.duplicate) // skip repeated stories
      .filter((article) => !/ign/i.test(article.source_id)) // skip video game guides
      .slice(0, count)
      .map((article) => ({
        title: article.title,
        url: article.link,
        meta: `${article.source_name} · ${formatDate(article.pubDate)}`,
      }));
  }

  // Global top stories from Hacker News
  async getTopStories(count = 5) {
    const ids = await getJSON(`${hackerNewsURL}topstories.json`);
    const requests = ids
      .slice(0, count)
      .map((id) => getJSON(`${hackerNewsURL}item/${id}.json`));
    const stories = await Promise.all(requests);

    return stories.map((story) => ({
      title: story.title,
      url: story.url || `https://news.ycombinator.com/item?id=${story.id}`,
      meta: `${story.score} points · by ${story.by}`,
    }));
  }
}

// "2026-12-03 00:17:55" (UTC) -> "Dec 3, 2026"
function formatDate(pubDate) {
  const date = new Date(`${pubDate.replace(" ", "T")}Z`);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}
