import { useRef } from "react";
import { gsap, ScrollTrigger, SplitText, useGSAP, MOTION, padMasks } from "./lib/gsap";
import { useSmoothScroll } from "./lib/smoothScroll";
import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Motto from "./components/Motto";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

/*
  Scroll motion for the whole page, driven by data attributes:
  [data-split]   headings rise line by line out of a mask
  [data-fade]    text blocks fade up
  [data-stagger] children arrive one after another
  [data-card]    project cards arrive in batches
  .shot img      screenshots drift inside their frames (parallax)
  .portrait      the photo wipes open from the bottom
  Opacity is used rather than visibility so hidden items can still be reached by Tab;
  focusing one shows it straight away.
*/
export default function App() {
  useSmoothScroll();
  const bar = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Reading progress: a scrubbed scaleX, no React state on scroll.
    gsap.to(bar.current, { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: true } });

    const mm = gsap.matchMedia();
    mm.add(MOTION.full, () => {
      gsap.utils.toArray<HTMLElement>("[data-split]").forEach((el) => {
        SplitText.create(el, {
          type: "lines",
          mask: "lines",
          autoSplit: true,
          onSplit: (s) => {
            padMasks(s);
            return gsap.from(s.lines, {
              yPercent: 115,
              duration: 1.1,
              stagger: 0.09,
              scrollTrigger: { trigger: el, start: "top 88%", once: true },
            });
          },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-fade]").forEach((el) => {
        gsap.from(el, { opacity: 0, y: 28, duration: 1, scrollTrigger: { trigger: el, start: "top 90%", once: true } });
      });

      gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((el) => {
        gsap.from(el.children, {
          opacity: 0,
          y: 18,
          duration: 0.8,
          stagger: 0.07,
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
        });
      });

      const cards = gsap.utils.toArray<HTMLElement>("[data-card]");
      gsap.set(cards, { opacity: 0, y: 48 });
      ScrollTrigger.batch(cards, {
        start: "top 88%",
        once: true,
        onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 1.1, stagger: 0.12, overwrite: true }),
      });

      gsap.utils.toArray<HTMLElement>(".shot img").forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -5, scale: 1.12 },
          { yPercent: 5, scale: 1.12, ease: "none", scrollTrigger: { trigger: img.closest(".shot"), start: "top bottom", end: "bottom top", scrub: true } },
        );
      });

      const portrait = document.querySelector<HTMLElement>(".portrait");
      if (portrait) {
        gsap
          .timeline({ scrollTrigger: { trigger: portrait, start: "top 85%", once: true } })
          .from(portrait, { clipPath: "inset(100% 0% 0% 0%)", duration: 1.3, ease: "power4.inOut" })
          .from(portrait.querySelector("img"), { scale: 1.3, duration: 1.8 }, 0);
      }
    });

    const onFocus = (e: FocusEvent) => {
      const el = (e.target as Element).closest?.("[data-card], [data-fade], [data-stagger] > *");
      if (el) gsap.to(el, { opacity: 1, y: 0, duration: 0.3, overwrite: true });
    };
    document.addEventListener("focusin", onFocus);
    return () => {
      document.removeEventListener("focusin", onFocus);
      mm.revert();
    };
  });

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className="progress-bar" ref={bar} aria-hidden="true" />
      <Navigation />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Projects />
        <Motto />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
