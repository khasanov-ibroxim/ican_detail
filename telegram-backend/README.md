# ICAN DETAIL — Telegram contact API

This small Node.js service receives the contact form and forwards it to a Telegram group. It is intentionally separate from the Next.js static export, so the bot token never enters browser code.

## Environment variables

Set these in the backend hosting provider's environment settings:

- `TELEGRAM_BOT_TOKEN` — create/rotate the bot token with BotFather and add the bot to the target group.
- `TELEGRAM_CHAT_ID` — target Telegram group ID.
- `ALLOWED_ORIGIN` — exact public website origin, for example `https://example.uz` (no trailing slash).
- `PORT` — supplied automatically by most hosts; local default is 3001.

Do not commit real credentials or put the bot token in any `NEXT_PUBLIC_*` variable.

## Run locally

```sh
cd telegram-backend
cp .env.example .env
# Fill the values in .env
node --env-file=.env server.js
```

The endpoint is `POST /contact`. It accepts JSON fields: `name`, `phone`, `company`, `location`, `message`, and optional `product`.

## Deploy

Deploy this folder as a separate Node.js web service on a Node 18+ host. Set the environment variables above and use `npm start` as the start command. Then set the frontend build environment variable:

```
NEXT_PUBLIC_CONTACT_API_URL=https://YOUR-BACKEND-DOMAIN/contact
```

Rebuild and redeploy the static Next.js site after setting that variable.

The endpoint includes basic origin checking, input length limits, and a simple per-IP request limit. For production, enable HTTPS on the hosting provider.
