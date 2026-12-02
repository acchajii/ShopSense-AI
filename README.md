# ShopSense AI

A responsive Next.js 14 + TypeScript + Tailwind storefront starter. The shopping experience works immediately in demo mode: search, category filters, sort, product details, compare, wishlist, cart quantity controls, and profile preferences are all client-side and persist in local storage.

## Requirements
- Node.js 18.17+ (Node 20 LTS recommended)
- npm

## Run locally
```bash
npm install
cp .env.example .env.local
npm run dev
```
Open http://localhost:3000.

## Enable the AI shopping assistant
Add a server-side OpenAI key to `.env.local`:
```env
OPENAI_API_KEY=your_key_here
OPENAI_MODEL=gpt-4o-mini
```
Restart the dev server. The key is only read by the server route (`/api/assistant`) and is never sent to the browser. Without a key, the assistant uses a helpful local demo response.

## Production build
```bash
npm run typecheck
npm run build
npm start
```

## Project structure
- `src/app` — App Router pages and API route
- `src/components` — storefront UI, product cards, assistant
- `src/context` — persisted cart and wishlist state
- `src/lib` — demo catalogue and shared types

## Before a real launch
This is a production-oriented frontend starter, not a complete commerce backend. Connect a trusted commerce/payment provider for inventory, orders, tax, shipping, authentication and checkout. Do not collect or store payment card data yourself. Add a database, rate limiting, bot protection, observability, transactional email, privacy/consent flows, and automated tests before public launch. AI output is advisory; validate product facts and prices against your commerce database.
