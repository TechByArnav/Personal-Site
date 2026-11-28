# Arnav Shukla — Personal Portfolio

A premium, dark-themed personal portfolio site built with React, Vite, TypeScript, and Framer Motion. Black/near-black canvas with a crimson accent and antique-gold details, editorial magazine-style layout.

Live preview: https://techbyarnav.github.io/ (deploy target)

## Features

- **Hero** — oversized Bodoni Moda title with a character-level stagger entrance, an infinite marquee of focus keywords, magnetic CTA buttons, and an animated data-visualization canvas.
- **About** — editorial byline, drop-less summary, square profile photo, fact rows with hover underline micro-interactions, and a tech-stack chip row.
- **Work** — editorial project cards (featured + smaller) with real screenshots: Kraton TFA (FinTech/AI forecasting, in progress), Pomodoro (study tool), MLWGS Programming Club site.
- **Pull quote** — "If programming is your power, what are you without it?"
- **Tagline reveal** — large type with words activating one at a time on scroll.
- **Process** — held off per owner request.
- **Contact** — validated form (mailto fallback), contact info, availability.
- **Dark / light theme toggle** (persisted), smooth-scroll progress bar, skip-to-content link.
- **Premium touches** — antique-gold hairline rules, layered near-black surfaces (OKLCH tokens), Cormorant-italic pull quote, masthead nav, monospace bylines/colophon, full-bleed image breakout, cinematic 21:9 thumbnails.
- **Accessibility / SEO** — semantic HTML, focus rings, `aria-required` form fields, OG + Twitter Card meta, branded favicon, `robots.txt`, `sitemap.xml`, 404 page.

## Tech stack

- React 19 + TypeScript 7
- Vite 8
- Framer Motion 14
- Lucide React (icons)
- CSS (custom, OKLCH tokens, no Tailwind runtime dependency)
- Google Fonts: Bodoni Moda, Manrope, IBM Plex Mono

## Getting started

```bash
# install
npm install

# dev server (hot reload)
npm run dev
# -> http://localhost:8173

# production build
npm run build
# -> dist/

# preview the build
npm run preview
# -> http://localhost:4173
```

## Project structure

```
.
├── index.html              # entry, fonts, meta/OG tags
├── public/                 # static assets (photo.jpg, favicon.svg, screenshots, robots.txt, sitemap.xml, 404.html)
├── src/
│   ├── App.tsx             # layout, progress bar, skip link
│   ├── main.tsx
│   ├── style.css           # design tokens + all styles
│   └── components/
│       ├── Navigation.tsx  # masthead nav + theme toggle
│       ├── Hero.tsx        # title, marquee, magnetic CTAs, data-viz canvas, photo
│       ├── About.tsx       # byline, summary, photo card, facts, stack chips
│       ├── PullQuote.tsx   # editorial pull quote
│       ├── TaglineReveal.tsx
│       ├── Projects.tsx    # editorial project cards
│       ├── Contact.tsx     # validated contact form
│       └── Footer.tsx      # colophon
├── .gitignore
├── package.json
├── tsconfig.json
├── vite.config.ts
└── postcss.config.js
```

## Deployment (GitHub Pages)

```bash
npm run build
# deploy the contents of dist/ to GitHub Pages
```

If deploying to a project page (e.g. `https://techbyarnav.github.io/personal-site/`), set `base` in `vite.config.ts`:

```ts
export default defineConfig({
  base: "/personal-site/",
  plugins: [react()],
});
```

## Notes

- The hero photo is loaded from `public/photo.jpg` (with an "AS" monogram fallback).
- Project screenshots live in `public/` (`kraton-tfa.png`, `pomodoro.png`, `mlwgsprogclub.png`).
- The contact form uses a `mailto:` fallback; wire a real backend (Formspree/Netlify Forms) by replacing the form's `action`.

## License

MIT — see LICENSE (add one if you want).
