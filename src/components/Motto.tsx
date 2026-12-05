import { useRef } from "react";
import { gsap, SplitText, useGSAP, MOTION } from "../lib/gsap";

export default function Motto() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION.full, () => {
        // Words fill in with scroll position. Scrub is `true` because Lenis already smooths scrolling.
        SplitText.create(".motto-text", {
          type: "words",
          autoSplit: true,
          onSplit: (s) =>
            gsap.fromTo(
              s.words,
              { opacity: 0.12, yPercent: 35 },
              {
                opacity: 1,
                yPercent: 0,
                ease: "none",
                stagger: 0.1,
                scrollTrigger: { trigger: ".motto-text", start: "top 82%", end: "bottom 45%", scrub: true },
              },
            ),
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section className="section motto" ref={root} aria-label="Motto">
      <div className="container">
        <figure>
          <blockquote className="motto-text">
            <p>If programming is your power, what are you without it?</p>
          </blockquote>
          <figcaption>Arnav Shukla</figcaption>
        </figure>
      </div>
    </section>
  );
}
