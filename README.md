# Arnav Shukla, personal site

Live: https://techbyarnav.github.io/Personal-Site/

A one-page portfolio. The hero is a Monte Carlo simulation that runs in the browser on every visit: a simulated price history, then 200 possible futures with the 5th, 50th and 95th percentiles. It is labelled as a simulation, not market data. It shows the method Kraton TFA uses on real prices. "Run again" re-seeds it, and hovering reads values off the chart.

## Sections

- **Hero**: name, one line about what I build, the Monte Carlo chart.
- **Work**: Kraton TFA (in progress), Pomodoro, MLWGS Programming Club site.
- **Motto**: a line that fills in word by word as you scroll.
- **About**: short bio and facts.
- **Contact**: email (with copy button) and GitHub.

## Stack

- React 19, TypeScript, Vite
- GSAP (ScrollTrigger, SplitText, `@gsap/react`) for all animation
- Lenis for smooth scroll, synced to ScrollTrigger
- Plain CSS with OKLCH tokens, dark and light themes
- Fonts: Switzer (Fontshare), IBM Plex Mono (Google Fonts)

All motion respects `prefers-reduced-motion`.

## Develop

```bash
npm install
npm run dev      # http://localhost:8173
npm run build    # type-check and build to dist/
```

Pushing to `main` deploys to GitHub Pages (`.github/workflows/deploy.yml`). `vite.config.ts` sets `base: "/Personal-Site/"`.

## Files

- `src/components/MonteCarlo.tsx`: the simulation and chart (canvas)
- `src/lib/gsap.ts`: plugin registration and motion media queries
- `src/lib/smoothScroll.ts`: Lenis setup and anchor scrolling
- `public/og.png`: 1200x630 share image, captured from the hero
