# PostForge — AI Social Post Generator

Generate data-driven LinkedIn and X posts in the style of Seb Johnson. Powered by Claude AI with NotebookLM, ChatGPT, and Gemini as research sources.

## Features

- **📊 Data Breakdown** — Metrics-heavy posts with emojis and bold claims
- **🔬 Case Study** — Company deep-dives with lessons
- **🔥 Hot Take** — Contrarian opinions backed by data
- **🧵 Thread/Carousel** — Multi-part educational content
- **📡 News Break** — BREAKING style posts
- **LinkedIn & X Preview** — See exactly how your post will look
- **Post Library** — Save and manage your generated posts
- **2 Variants** — Each generation gives you a bold + analytical version

## Deploy to Vercel

```bash
npm install
npx vercel
```

Add environment variable in Vercel:
- `ANTHROPIC_API_KEY` = your Anthropic API key

## Tech Stack

- Next.js 14 (App Router)
- Claude Sonnet 4 API
- Server-side API route
- Zero external UI deps
