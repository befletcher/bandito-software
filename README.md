# Bandito Software

Landing page for Bandito Software, LLC.

## Setup

```bash
pnpm install
cp .env.example .env.local
# Add your Resend API key to .env.local
pnpm dev
```

## Environment Variables

| Variable | Description |
|---|---|
| `RESEND_API_KEY` | Your Resend API key (from resend.com/api-keys) |

## Deploy

Push to GitHub and connect to Vercel. Set the `RESEND_API_KEY` environment variable in your Vercel project settings.
