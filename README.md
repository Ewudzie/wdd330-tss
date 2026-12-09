# Techy Solutions and Services (TSS)

WDD330 final project: a web application where homes, schools, churches and businesses in Ghana and
across West Africa can explore TSS services (networking, CCTV installation, computer repair and office
supplies), shop for electronics, request a quote and check out.

**Live site:** https://wdd330-tss-eke.onrender.com
**Trello board:** https://trello.com/b/oDOjouFH/my-trello-board

## Features

| Page | What it does |
| --- | --- |
| Home | Hero, service cards and the latest IT news (Ghana tech news, with Hacker News as a fallback) |
| Services | Service cards, each linking to the quote form with that service pre-selected |
| Supplies | Laptops, smartphones and tablets from DummyJSON, with category and brand filters, price sort and discount badges |
| Cart | Quantities, line totals, remove buttons and a running total; cart count badge in the header |
| Checkout | Order summary with delivery fee (free from $500), Mobile Money or cash on delivery (simulated payment) |
| Request a Quote | Validated form with accessible error messages; services loaded from JSON |
| Sign up | Customer profile (no password, as there is no server) that pre-fills the quote and checkout forms |

Data is kept in `localStorage`: `tss-cart`, `tss-profile`, `tss-quotes` and `tss-orders`.

## Third-party APIs

- [NewsData.io](https://newsdata.io): Ghana technology news (needs a free API key, see below)
- [Hacker News API](https://github.com/HackerNews/API): global IT news fallback
- [DummyJSON](https://dummyjson.com): products for the Supplies page

## Tech stack

- HTML, CSS and vanilla JavaScript (ES modules and classes, no frameworks)
- Vite (dev server and build), ESLint, Prettier
- Hosted on Render as a static site

### Code structure

- `src/js/*.mjs`: classes and shared modules (`Cart`, `ShoppingCart`, `CheckoutProcess`,
  `FormValidator`, `SupplyService`, `NewsService`, `ServiceCards`, `utils`)
- `src/js/*.js`: one entry script per page
- `src/public/partials/`: shared header and footer, loaded by `loadHeaderFooter()`
- `src/public/json/services.json`: the list of TSS services

## Accessibility and quality

- Lighthouse (mobile): 100 for Accessibility, Best Practices and SEO on every page
- W3C HTML and CSS validators: no errors
- Animations respect `prefers-reduced-motion`

## Run locally

```
npm install
npm start
```

Other scripts: `npm run build`, `npm run lint`, `npm run format`.

## Environment variables

Copy `src/.env.example` to `src/.env` and add a free [NewsData.io](https://newsdata.io) key to show
Ghana technology news. Without a key, the news section falls back to Hacker News.

On Render, set `VITE_NEWSDATA_KEY` under the site's **Environment** settings. Vite builds the key into
the site, so a change needs a new deploy.
