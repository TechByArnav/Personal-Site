import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useEffect } from "react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "./gsap";

let lenis: Lenis | null = null;
export const getLenis = () => lenis;

/** One Lenis instance, driven by the GSAP ticker and synced to ScrollTrigger. */
export function useSmoothScroll() {
  useEffect(() => {
    const reduce = prefersReducedMotion();
    const l = new Lenis({ autoRaf: false, lerp: reduce ? 1 : 0.11, smoothWheel: !reduce });
    lenis = l;

    l.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => l.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // In-page anchors: scroll with Lenis, then move focus to the target.
    // Lenis honours html { scroll-padding-top }, which clears the fixed nav.
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      const id = a.hash.slice(1);
      const el = id ? document.getElementById(id) : null;
      if (!el) return;
      e.preventDefault();
      history.pushState(null, "", a.hash);
      l.scrollTo(id === "top" ? 0 : el, {
        duration: reduce ? 0 : 1.2,
        immediate: reduce,
        easing: (t) => 1 - Math.pow(1 - t, 4),
        onComplete: () => el.focus({ preventScroll: true }),
      });
    };
    document.addEventListener("click", onClick);

    // Late layout changes (fonts, images) move trigger positions.
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    return () => {
      document.removeEventListener("click", onClick);
      gsap.ticker.remove(tick);
      l.destroy();
      lenis = null;
    };
  }, []);
}
