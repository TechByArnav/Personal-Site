import { useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP, MOTION } from "../lib/gsap";

type Theme = "dark" | "light";

const current = (): Theme => (document.documentElement.classList.contains("light") ? "light" : "dark");

export default function Navigation() {
  // The inline script in index.html sets the class before first paint, so this reads the real value.
  const [theme, setTheme] = useState<Theme>(current);
  const ref = useRef<HTMLElement>(null);

  // Hide the bar while scrolling down, bring it back on any scroll up or keyboard focus.
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION.full, () => {
      let hidden = false;
      const set = (hide: boolean) => {
        if (hide === hidden) return;
        hidden = hide;
        gsap.to(ref.current, { yPercent: hide ? -100 : 0, duration: hide ? 0.5 : 0.6, ease: "power4.out", overwrite: true });
      };
      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => set(self.direction === 1 && self.scroll() > 320),
      });
      const show = () => set(false);
      ref.current?.addEventListener("focusin", show);
      return () => ref.current?.removeEventListener("focusin", show);
    });
    return () => mm.revert();
  });

  const toggle = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    const apply = () => {
      document.documentElement.classList.toggle("light", next === "light");
      document.querySelector('meta[name="theme-color"]')?.setAttribute("content", next === "light" ? "#f7f8fa" : "#111215");
      setTheme(next);
    };
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* storage can be blocked; the toggle still works for this visit */
    }
    const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
    if (doc.startViewTransition) doc.startViewTransition(apply);
    else apply();
  };

  return (
    <header className="nav" ref={ref}>
      <div className="container nav-inner">
        <a href="#top" className="nav-logo" aria-label="Arnav Shukla, back to top">
          <span className="nav-mark" aria-hidden="true">AS</span>
          <span className="nav-name">Arnav Shukla</span>
        </a>
        <nav aria-label="Sections">
          <ul className="nav-links">
            <li><a href="#work">Work</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
        <button type="button" className="theme-toggle" onClick={toggle} aria-pressed={theme === "light"}>
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
            <circle cx="8" cy="8" r="6.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <path d="M8 1.75a6.25 6.25 0 0 1 0 12.5Z" fill="currentColor" />
          </svg>
          <span className="sr-only">Light theme</span>
        </button>
      </div>
    </header>
  );
}
