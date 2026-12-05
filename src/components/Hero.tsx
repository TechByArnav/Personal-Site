import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { gsap, SplitText, useGSAP, MOTION, prefersReducedMotion, padMasks } from "../lib/gsap";
import { simulate, HORIZON, PATHS, type Run } from "../lib/montecarlo";

/*
  The name and the chart are one lockup. The simulated price history is drawn as an
  underline beneath the name, and "today" sits just past the end of "Shukla", where the
  fan of possible futures opens out. On narrow screens the fan sits in the band below.
*/

type Layout = {
  side: boolean;
  w: number;
  h: number;
  todayX: number;
  plotR: number;
  ppd: number; // pixels per day, the same for past and future
  fanTop: number;
  fanBot: number;
  n: number; // history days shown
  s: number; // pixels per price unit
  yLast: number;
  last: number;
};

function layoutFor(run: Run, wrap: HTMLElement, title: HTMLElement): Layout {
  const wr = wrap.getBoundingClientRect();
  const w = wr.width;
  const h = wr.height;
  // Measure the glyphs only. SplitText wraps lines in full-width blocks, so the title's own box is too wide.
  let titleRight = 0;
  const walker = document.createTreeWalker(title, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    if (!node.textContent?.trim()) continue;
    range.selectNodeContents(node);
    titleRight = Math.max(titleRight, range.getBoundingClientRect().right - wr.left);
  }
  const titleBottom = title.getBoundingClientRect().bottom - wr.top;

  const padR = w < 520 ? 44 : 60;
  const plotR = w - padR;
  const side = w - titleRight >= 260;
  const todayX = side ? titleRight + 28 : Math.round(plotR * 0.64);
  const ppd = (plotR - todayX) / HORIZON;
  const bandTop = titleBottom + 14;
  const bandBot = h - 10;
  const fanTop = side ? 6 : bandTop;
  const fanBot = bandBot;

  const hist = run.history;
  const lastI = hist.length - 1;
  const n = Math.min(lastI, Math.floor(todayX / ppd));
  const last = hist[lastI];
  let hMax = -Infinity, hMin = Infinity;
  for (let i = lastI - n; i <= lastI; i++) {
    hMax = Math.max(hMax, hist[i]);
    hMin = Math.min(hMin, hist[i]);
  }
  const fMax = Math.max(...run.p95);
  const fMin = Math.min(...run.p5);

  // Largest scale where the history fits the band under the name and the fan fits its area.
  const fit = (s: number): [number, number] => [
    Math.max(bandTop + (hMax - last) * s, fanTop + (fMax - last) * s),
    Math.min(bandBot - (last - hMin) * s, fanBot - (last - fMin) * s),
  ];
  let lo = 0, hi = (bandBot - bandTop) / Math.max(hMax - hMin, 1e-6);
  for (let k = 0; k < 40; k++) {
    const mid = (lo + hi) / 2;
    const [a, b] = fit(mid);
    if (a <= b) lo = mid;
    else hi = mid;
  }
  const [a, b] = fit(lo);
  return { side, w, h, todayX, plotR, ppd, fanTop, fanBot, n, s: lo, yLast: (a + b) / 2, last };
}

const fmt = (v: number) => v.toFixed(1);

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const lockRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const layoutRef = useRef<Layout | null>(null);
  const progress = useRef({ history: 0, fan: 0 });
  const firstRun = useRef(true);

  const [seed, setSeed] = useState(() => (Math.random() * 1e9) | 0);
  const run = useMemo(() => simulate(seed), [seed]);
  const [hover, setHover] = useState<number | null>(null);

  const draw = useCallback(() => {
    const canvas = canvasRef.current, wrap = lockRef.current, title = titleRef.current;
    if (!canvas || !wrap || !title) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const L = layoutFor(run, wrap, title);
    layoutRef.current = L;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cw = Math.round(L.w * dpr), ch = Math.round(L.h * dpr);
    if (canvas.width !== cw || canvas.height !== ch) {
      canvas.width = cw;
      canvas.height = ch;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, L.w, L.h);

    const css = getComputedStyle(wrap);
    const ink = css.getPropertyValue("--ink").trim();
    const subtle = css.getPropertyValue("--ink-subtle").trim();
    const accent = css.getPropertyValue("--accent").trim();
    const accentText = css.getPropertyValue("--accent-text").trim();
    const rule = css.getPropertyValue("--border-strong").trim();
    ctx.font = `500 12px ${css.getPropertyValue("--font-sans")}`;

    const lastI = run.history.length - 1;
    const y = (v: number) => L.yLast - (v - L.last) * L.s;
    const xh = (i: number) => L.todayX - (lastI - i) * L.ppd;
    const xf = (s: number) => L.todayX + s * L.ppd;
    const { history: hp, fan: fp } = progress.current;
    const line = (n: number, px: (k: number) => number, py: (k: number) => number) => {
      ctx.beginPath();
      for (let k = 0; k <= n; k++) (k ? ctx.lineTo : ctx.moveTo).call(ctx, px(k), py(k));
      ctx.stroke();
    };

    // "today" rule and label
    if (hp > 0) {
      ctx.globalAlpha = Math.min(1, hp * 2);
      ctx.strokeStyle = rule;
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 4]);
      ctx.beginPath();
      ctx.moveTo(Math.round(L.todayX) + 0.5, L.fanTop);
      ctx.lineTo(Math.round(L.todayX) + 0.5, L.fanBot);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = subtle;
      ctx.textBaseline = "top";
      ctx.fillText("today", L.todayX + 8, L.fanTop);
      ctx.globalAlpha = 1;
    }

    // history, drawn left to right under the name
    const count = Math.floor(hp * L.n);
    if (count > 0) {
      ctx.strokeStyle = ink;
      ctx.lineWidth = L.side ? 2 : 1.5;
      ctx.lineJoin = "round";
      const start = lastI - L.n;
      line(count, (k) => xh(start + k), (k) => y(run.history[start + k]));
    }

    if (fp > 0) {
      const steps = Math.max(1, Math.floor(fp * HORIZON));
      ctx.strokeStyle = accent;
      ctx.lineWidth = 1;
      ctx.globalAlpha = 0.07;
      for (const p of run.paths) line(steps, xf, (s) => y(p[s]));
      ctx.globalAlpha = 1;

      ctx.setLineDash([2, 3]);
      ctx.strokeStyle = subtle;
      line(steps, xf, (s) => y(run.p5[s]));
      line(steps, xf, (s) => y(run.p95[s]));
      ctx.setLineDash([]);

      ctx.strokeStyle = accent;
      ctx.lineWidth = 2;
      line(steps, xf, (s) => y(run.p50[s]));

      if (fp >= 1) {
        ctx.textBaseline = "middle";
        let prev = -Infinity;
        for (const [v, c] of [[run.p95[HORIZON], subtle], [run.p50[HORIZON], accentText], [run.p5[HORIZON], subtle]] as [number, string][]) {
          const ly = Math.min(L.fanBot - 6, Math.max(y(v), prev + 15, L.fanTop + 6));
          prev = ly;
          ctx.fillStyle = c;
          ctx.fillText(fmt(v), L.plotR + 8, ly);
        }
      }
    }

    // pointer readout
    if (hover !== null && fp >= 1) {
      const hx = hover <= 0 ? xh(lastI + hover) : xf(hover);
      ctx.strokeStyle = ink;
      ctx.globalAlpha = 0.35;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(Math.round(hx) + 0.5, 0);
      ctx.lineTo(Math.round(hx) + 0.5, L.h);
      ctx.stroke();
      ctx.globalAlpha = 1;
      const pts: [number, string][] =
        hover <= 0 ? [[run.history[lastI + hover], ink]] : [[run.p95[hover], subtle], [run.p50[hover], accent], [run.p5[hover], subtle]];
      for (const [v, c] of pts) {
        ctx.fillStyle = c;
        ctx.beginPath();
        ctx.arc(hx, y(v), 3.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }, [run, hover]);

  const drawRef = useRef(draw);
  drawRef.current = draw;

  // Draw-in: on load the history writes itself under the name, then the fan opens.
  // "Run again" replays only the fan.
  useEffect(() => {
    const p = progress.current;
    const paint = () => drawRef.current();
    if (prefersReducedMotion()) {
      p.history = 1;
      p.fan = 1;
      paint();
      return;
    }
    const tl = gsap.timeline({ onUpdate: paint });
    if (firstRun.current) {
      firstRun.current = false;
      p.history = 0;
      p.fan = 0;
      tl.to(p, { history: 1, duration: 1.5, ease: "power2.inOut" }, 0.35);
      tl.to(p, { fan: 1, duration: 1.4, ease: "power4.out" }, ">-0.1");
    } else {
      p.history = 1;
      p.fan = 0;
      tl.to(p, { fan: 1, duration: 1.1, ease: "power4.out" });
    }
    return () => {
      tl.kill();
    };
  }, [run]);

  // Redraw on resize, hover, font load and theme change.
  useEffect(() => {
    draw();
    const ro = new ResizeObserver(() => drawRef.current());
    if (lockRef.current) ro.observe(lockRef.current);
    const mo = new MutationObserver(() => drawRef.current());
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    document.fonts?.ready.then(() => drawRef.current());
    return () => {
      ro.disconnect();
      mo.disconnect();
    };
  }, [draw]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION, (ctx) => {
        const { full } = ctx.conditions as { full: boolean };
        if (!full) {
          gsap.from(".hero-title, .hero-foot", { autoAlpha: 0, duration: 0.4 });
          return;
        }
        // Returned from onSplit so a re-split (font load, resize) reverts and resumes it cleanly.
        SplitText.create(".hero-title", {
          type: "lines,chars",
          mask: "lines",
          autoSplit: true,
          onSplit: (s) => {
            padMasks(s);
            return gsap.from(s.chars, { yPercent: 120, duration: 1.1, stagger: { amount: 0.35 } });
          },
        });
        gsap.from(".hero-foot > *", { autoAlpha: 0, y: 20, duration: 0.9, stagger: 0.12, delay: 0.55 });
        // As the page scrolls, the lockup drifts up a little slower than the content.
        gsap.to(".hero-lockup", {
          yPercent: -12,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const onMove = (e: React.PointerEvent) => {
    const L = layoutRef.current;
    if (e.pointerType !== "mouse" || !L || !lockRef.current) return;
    const x = e.clientX - lockRef.current.getBoundingClientRect().left;
    const d = x <= L.todayX ? -Math.round((L.todayX - x) / L.ppd) : Math.round((x - L.todayX) / L.ppd);
    setHover(d < -L.n || d > HORIZON ? null : d);
  };

  const lastI = run.history.length - 1;
  const readout =
    hover === null
      ? `${PATHS} paths · μ ${(run.mu * 100).toFixed(2)}% · σ ${(run.sigma * 100).toFixed(2)}% a day`
      : hover <= 0
        ? `Day ${hover} · ${fmt(run.history[lastI + hover])}`
        : `Day +${hover} · p5 ${fmt(run.p5[hover])} · p50 ${fmt(run.p50[hover])} · p95 ${fmt(run.p95[hover])}`;
  const summary = `Simulated price history, then ${PATHS} possible futures over ${HORIZON} days. The median ends at ${fmt(run.p50[HORIZON])}, with 90% of paths between ${fmt(run.p5[HORIZON])} and ${fmt(run.p95[HORIZON])}, from a start of ${fmt(run.history[lastI])}.`;

  return (
    <section className="hero" id="top" ref={root} aria-labelledby="hero-title" tabIndex={-1}>
      <div className="container hero-inner">
        <div className="hero-lockup" ref={lockRef} onPointerMove={onMove} onPointerLeave={() => setHover(null)}>
          <h1 className="hero-title" id="hero-title" ref={titleRef}>
            <span>Arnav</span> <span>Shukla</span>
          </h1>
          <div className="hero-band" aria-hidden="true" />
          <canvas ref={canvasRef} className="hero-canvas" role="img" aria-label={summary} />
        </div>

        <div className="hero-foot">
          <div className="hero-copy">
            <p className="hero-sub">
              I&apos;m a 9th grader at Maggie L. Walker Governor&apos;s School in Richmond, Virginia. I build AI tools and
              work with data. Right now that means Kraton TFA, a stock forecaster that runs simulations like this one.
            </p>
            <div className="hero-actions">
              <a href="#work" className="btn btn--accent">
                See the work
              </a>
              <a href="https://github.com/TechByArnav" className="btn btn--ghost" target="_blank" rel="noopener noreferrer">
                GitHub<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>
          <div className="mc-cap">
            <p className="mc-read" aria-hidden="true">{readout}</p>
            <p className="mc-note">
              A Monte Carlo simulation, run live in your browser. Not market data. Kraton TFA uses this method on real prices.
            </p>
            <button type="button" className="mc-rerun" onClick={() => setSeed((s) => (s * 16807 + 1) % 2147483647)}>
              <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M13.5 8A5.5 5.5 0 1 1 11.9 4.1M13.5 2.5v3h-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Run again
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
