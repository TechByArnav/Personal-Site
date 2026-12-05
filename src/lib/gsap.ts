// Register GSAP plugins once for the whole app.
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

// One ease family for the page: power4.out for entrances, "none" for scrubbed motion.
gsap.defaults({ ease: "power4.out" });

export const MOTION = {
  full: "(prefers-reduced-motion: no-preference)",
  reduce: "(prefers-reduced-motion: reduce)",
};

export const prefersReducedMotion = () => window.matchMedia(MOTION.reduce).matches;

/**
 * SplitText masks clip with overflow, which cuts off round letters and descenders
 * that overshoot the line box. Pad each mask and pull it back with a negative margin
 * so nothing moves but the glyphs have room.
 */
export function padMasks(split: SplitText, em = 0.14) {
  const masks = (split as unknown as { masks?: HTMLElement[] }).masks ?? [];
  for (const m of masks) {
    m.style.padding = `${em * 0.5}em ${em * 0.6}em ${em}em`;
    m.style.margin = `-${em * 0.5}em -${em * 0.6}em -${em}em`;
  }
}

export { gsap, ScrollTrigger, SplitText, useGSAP };
