import { motion, useMotionValue, useSpring } from "framer-motion";
import { useRef, useEffect } from "react";
import type { ReactNode } from "react";

const marqueeItems = [
  "AI Development",
  "Data Analysis",
  "FinTech",
  "Python",
  "Machine Learning",
  "Builder",
  "MLWGS",
  "Richmond VA",
];

function MagneticButton({ children, href, className }: { children: ReactNode; href: string; className?: string }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 250, damping: 20 });
  const sy = useSpring(y, { stiffness: 250, damping: 20 });

  const handleMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    const dist = Math.hypot(dx, dy);
    const radius = 90;
    if (dist < radius) {
      const pull = 1 - dist / radius;
      x.set(dx * pull * 0.35);
      y.set(dy * pull * 0.35);
    } else {
      x.set(0);
      y.set(0);
    }
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      className={className}
      style={{ x: sx, y: sy }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      {children}
    </motion.a>
  );
}

function DataViz() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let t = 0;
    const dpr = window.devicePixelRatio || 1;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const points = Array.from({ length: 40 }, (_, i) => ({
      x: (i / 39) * 100,
      phase: Math.random() * Math.PI * 2,
      speed: 0.6 + Math.random() * 0.8,
      amp: 8 + Math.random() * 14,
    }));

    const render = () => {
      const w = canvas.width / dpr;
      const h = canvas.height / dpr;
      ctx.clearRect(0, 0, w, h);

      ctx.strokeStyle = "rgba(229, 9, 20, 0.5)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      points.forEach((p, i) => {
        const y = h / 2 + Math.sin(t * p.speed + p.phase) * p.amp;
        const x = (p.x / 100) * w;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();

      // dots
      points.forEach((p) => {
        const y = h / 2 + Math.sin(t * p.speed + p.phase) * p.amp;
        const x = (p.x / 100) * w;
        ctx.beginPath();
        ctx.arc(x, y, 1.8, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(229, 9, 20, 0.9)";
        ctx.fill();
      });

      t += 0.02;
      raf = requestAnimationFrame(render);
    };
    render();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="viz" />;
}

const titleChars = "Arnav Shukla.".split("");

export default function Hero() {
  const track = [...marqueeItems, ...marqueeItems];

  return (
    <section className="hero" id="home">
      <div className="hero-inner">
        <div className="hero-split">
          <div>
            <motion.h1
              className="hero-title"
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.04, delayChildren: 0.1 } },
              }}
            >
              {titleChars.map((c, i) => (
                <motion.span
                  key={i}
                  style={{ display: "inline-block" }}
                  variants={{
                    hidden: { opacity: 0, y: 40 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
                  }}
                >
                  {c === " " ? "\u00A0" : c}
                </motion.span>
              ))}
            </motion.h1>

            <motion.div
              className="hero-marquee"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.9 }}
            >
              <div className="marquee-track">
                {track.map((item, i) => (
                  <span key={i}>
                    {item} <b>·</b>
                  </span>
                ))}
                {track.map((item, i) => (
                  <span key={`dup-${i}`}>
                    {item} <b>·</b>
                  </span>
                ))}
              </div>
            </motion.div>

            <motion.p
              className="hero-sub"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.2, ease: [0.22, 1, 0.36, 1] }}
            >
              I build AI tools and analyze data.
            </motion.p>

            <motion.div
              className="hero-actions"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <MagneticButton href="#work" className="btn btn--accent">
                View work <span>→</span>
              </MagneticButton>
              <MagneticButton href="#contact" className="btn btn--ghost">
                Get in touch
              </MagneticButton>
            </motion.div>
          </div>

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <img
              src={`${import.meta.env.BASE_URL}photo.jpg`}
              alt="Arnav Shukla"
              width={480}
              height={600}
              fetchPriority="high"
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              onError={(e) => {
                const target = e.currentTarget;
                target.style.display = "none";
                const fb = target.nextElementSibling as HTMLElement | null;
                if (fb) fb.style.display = "flex";
              }}
            />
            <div className="fallback" style={{ display: "none" }}>AS</div>
            <DataViz />
          </motion.div>
        </div>
      </div>

      <div className="hero-scroll">
        <span>Scroll</span>
        <div className="line" />
      </div>
    </section>
  );
}