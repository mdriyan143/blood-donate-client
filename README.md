# Raktosetu Client

Web app for Raktosetu, a blood donation platform for Bangladesh. Built with Next.js, Tailwind CSS and BetterAuth.

Server repo: [blood-donate-server](https://github.com/mdriyan143/blood-donate-server)

## Run locally

```bash
npm install
cp .env.example .env     # set API_URL to your running server
npm run dev
```

Open http://localhost:3000. Scripts: `npm run dev`, `npm run build`, `npm start`.

## Folders

```
app/            pages (public site and dashboard)
components/     shared components
hooks/          data fetching hook
lib/            api helper, auth client, constants, types
providers/      session provider
data/           districts and upazilas
proxy.ts        redirects visitors who are not signed in
```

## How it talks to the server

The browser only talks to this app. `next.config.ts` forwards `/api/*` to the Express server (`API_URL`), so the login cookie stays first-party. For private routes the client gets a short-lived JWT from BetterAuth and sends it as a Bearer token.

## Features

- Guest: home, search donors, pending requests, contact form, chatbot
- Donor: create, edit and delete requests, donate to a request, profile, funding with Stripe
- Volunteer: see all requests and update their status
- Admin: manage users and roles, read messages, dashboard charts

## Funding

Funding uses Stripe Checkout. After paying, Stripe sends the donor back to `/funding?session_id=...` and the page confirms the payment with the server. Test with card `4242 4242 4242 4242`.

## Deploy

Works on Vercel. Set `API_URL` to your server address, and set the server's `CLIENT_URL` to this site's address.
