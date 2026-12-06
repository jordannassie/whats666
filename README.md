This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Environment variables

Copy the example file and fill in local values:

```bash
cp .env.example .env.local
```

`.env.local` stays on your machine. `.env.example` is the list of keys to add in Netlify.

`NEXT_PUBLIC_` variables are public and get baked into the browser bundle at build time. Anything secret must use a name without that prefix, and on Netlify it needs both the Builds and Functions scopes.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Netlify

1. Push this repo to GitHub.
2. In Netlify, choose **Add new project** > **Import an existing project** and select `jordannassie/whats666`.
3. Netlify reads `netlify.toml` (`npm run build`, publish `.next`, Node 22). Leave those build settings as they are.
4. Add the keys from `.env.example` under **Site configuration > Environment variables**, then deploy.

Public `NEXT_PUBLIC_` values are fixed at build time. After you change one in Netlify, trigger a new deploy.
