# Roadmate frontend

Two-wheeler roadside assistance: a customer books a fixed-price repair, the nearest free mechanic
accepts it, and an admin approves mechanics and watches jobs. React, Vite, Tailwind and Leaflet.
Needs the [Roadmate backend](https://github.com/Charanb16/roadmate-backend).

## Run locally

```bash
npm install
cp .env.example .env
npm run dev          # http://localhost:5173
```

## Deploy

1. Set `VITE_API_BASE_URL` to your API, e.g. `https://api.example.com/api`.
2. Optionally set `VITE_SUPPORT_PHONE` to the number that takes SMS requests.
3. `npm run build` and serve `dist/` over **HTTPS** (phones only share location on secure pages).
   Every path must fall back to `index.html`; `vercel.json` does this on Vercel.

## How a job runs

1. Customer picks a vehicle and problem, sees the price, and shares their location.
2. The nearest approved, online mechanic within 8 km has 45 seconds to accept.
3. The customer sees the mechanic on a map and gives them a 4-digit code on arrival.
4. Before and after photos are taken; parts are added from the listed prices.
5. The customer pays the mechanic by UPI or cash, the mechanic confirms, the customer rates.

## Limits

- Mechanics are alerted only while their page is open. There is no push, SMS or WhatsApp alert.
- The offline SMS button opens a ready-written text that staff must book by hand. It works only if
  the page was already loaded before the connection dropped.
- Money goes straight to the mechanic; the app records what both sides say and takes no commission.
