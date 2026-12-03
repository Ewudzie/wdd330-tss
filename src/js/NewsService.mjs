// NewsService.mjs - fetches technology news from the Hacker News API
// Docs: https://github.com/HackerNews/API (free, no API key needed)
import { getJSON } from "./utils.mjs";

const baseURL = "https://hacker-news.firebaseio.com/v0/";

export default class NewsService {
  // Returns the top `count` stories as objects: { id, title, url, score, by }
  async getTopStories(count = 5) {
    // 1. List of the current top story IDs (about 500 numbers)
    const ids = await getJSON(`${baseURL}topstories.json`);

    // 2. Fetch the first `count` stories at the same time
    const requests = ids
      .slice(0, count)
      .map((id) => getJSON(`${baseURL}item/${id}.json`));
    const stories = await Promise.all(requests);

    // Some posts (like "Ask HN") have no external link: use the discussion page instead
    return stories.map((story) => ({
      ...story,
      url: story.url || `https://news.ycombinator.com/item?id=${story.id}`,
    }));
  }
}
