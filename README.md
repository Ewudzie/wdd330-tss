# Techy Solutions and Services (TSS)

WDD330 final project: a web application where individuals and organizations can explore TSS services
(networking, CCTV installation, computer repair), shop for office supplies, and request a quote.

## Tech stack

- HTML, CSS and vanilla JavaScript (ES Modules and classes)
- Vite (dev server and build), ESLint, Prettier
- External APIs: DummyJSON (supplies), Hacker News (IT news)

## Run locally

```
npm install
npm start
```

## Environment variables

Copy `src/.env.example` to `src/.env` and add a free [NewsData.io](https://newsdata.io) key to show
Ghana technology news. Without a key, the news section falls back to Hacker News.
