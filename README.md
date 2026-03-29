# concrete-calculator

SEO-friendly microtool website built with Next.js App Router and TypeScript.

## What it does

Concrete Calculator helps users estimate concrete volume for slabs, footings, columns, and stairs. It outputs cubic yards, cubic meters, and approximate bag counts.

## Pages included

- `/`
- `/about`
- `/privacy`
- `/terms`
- `/contact`
- `/robots.txt`
- `/sitemap.xml`

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm start
```

## Environment variable

Create a `.env.local` file:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.example
```

The sitemap and robots metadata use `NEXT_PUBLIC_SITE_URL`.

## AdSense note

AdSense is intentionally not included yet because the production domain is not ready. Add it later after domain setup and policy review.

## Deployment

Import the repo into Vercel and set `NEXT_PUBLIC_SITE_URL` in the project environment settings.
