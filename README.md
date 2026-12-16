# Vikaas Venkatesh, portfolio

Personal site. Next.js (App Router) + TypeScript + Tailwind CSS, deployed on Vercel.

## Edit content

- Projects: `content/projects.ts`
- Experience: `content/experience.ts`
- Name, links, about copy, greetings: `content/site.ts`

## Images

`node scripts/make-images.mjs` re-renders project thumbnails in `public/projects/` (Playwright screenshots of live sites, branded tiles for the rest) and the Open Graph image in `app/`.

## Develop

```bash
npm install
npm run dev
```

## Visibility

Unlisted: anyone with the link can open it, but `noindex` (meta tag and `X-Robots-Tag` header) keeps it out of search results.
