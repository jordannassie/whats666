# Whats666.com

The gospel for an AI generation. Next.js site, ready for Netlify.

## Local development

```bash
cp .env.example .env.local
npm install
npm run dev
```

Open http://localhost:3000.

`.env.local` stays on your machine. `.env.example` lists the keys to add in Netlify.

`NEXT_PUBLIC_` values are public and are baked into the browser bundle at build time. Do not put secrets in those names. On Netlify, server variables need both the Builds and Functions scopes. Changing any variable requires a new deploy.

## Deploy on Netlify

1. Import `jordannassie/whats666` from GitHub.
2. Leave the build settings from `netlify.toml`: `npm run build`, publish `.next`, Node 22.
3. Add `NEXT_PUBLIC_SITE_URL` as `https://whats666.com` before the first production deploy.
