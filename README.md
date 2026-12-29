# Priti Jani — Portfolio

A faithful rebuild of the [port-perfect-clone](https://port-perfect-clone.lovable.app)
portfolio as a clean **Vite + React + TypeScript + Tailwind CSS** app.

## Stack

- **Vite** — build tooling & dev server
- **React 18** + **TypeScript**
- **Tailwind CSS** with shadcn-style CSS variable theme tokens (`--background`,
  `--foreground`, `--card`, `--primary`, `--muted-foreground`, `--border`)
- **lucide-react** — icons

## Getting started

```bash
npm install
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # type-check + production build to /dist
npm run preview  # preview the production build
```

## Project structure

```
index.html
src/
  main.tsx          # React entry
  App.tsx           # full page (Header, SideNav, Hero, Work, About, Writing, Footer)
  index.css         # Tailwind layers + theme tokens
  data/content.ts   # projects, expertise, writing entries, links
tailwind.config.js
```

## Resume

The Resume button opens pictures of `public/Priti-Jani-CV.pdf`. After changing the PDF, make the
pictures again (needs poppler and ImageMagick):

```bash
pdftoppm -r 220 -png public/Priti-Jani-CV.pdf /tmp/cv
for i in 1 2; do convert /tmp/cv-$i.png -colorspace Gray -quality 86 public/resume/page-$i.webp; done
```

If the number of pages or the links change, update `PAGES` in `src/ResumePanel.tsx`, and the date
after `?v=` in `links.cv` in `src/data/content.ts`.

## Ask Priti

The chat in `src/ask/`. `facts.ts` is all it knows, taken from `src/data/content.ts` and the resume.
`answers.ts` has ready answers, used when no AI is connected or the AI does not reply.

The AI runs on a small Cloudflare Worker, `server/ask.ts`, set up in `wrangler.jsonc`. Cloudflare
deploys it from `main` with `npx wrangler deploy`. It needs one secret, `ANTHROPIC_API_KEY`, set in the
Cloudflare dashboard and never in this repository. The Worker's address goes in `SERVER` in
`src/ask/ai.ts`.

## Project images

Project cards render a gradient placeholder by default. To use the real
screenshots, drop image files into `public/projects/` and set the `image`
field for each entry in `src/data/content.ts`, e.g.:

```ts
{
  id: "project-avoda",
  title: "Avoda",
  image: "/projects/avoda.jpg",
  // ...
}
```

All editorial content, links, and copy live in `src/data/content.ts` and
`src/App.tsx` for easy editing.
