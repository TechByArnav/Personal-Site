import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

const projects = [
  {
    title: "Kraton TFA",
    category: "FinTech, AI Forecasting",
    description:
      "A research-grade quantitative financial market predictor and backtesting framework. Ensemble time-series forecasting (Monte Carlo, N-BEATS), S&P 500 screener, macro regime detection, FinBERT sentiment, and an AI assistant with tool access. Work in progress.",
    thumb: "01",
    image: `${import.meta.env.BASE_URL}kraton-tfa.png`,
    featured: true,
    link: null,
  },
  {
    title: "Pomodoro",
    category: "Study Tool, Web App",
    description:
      "A study tool built for MLWGS freshmen. Focus timer with task tracking and study aids; planned to grow throughout my time at MLWGS.",
    thumb: "02",
    image: `${import.meta.env.BASE_URL}pomodoro.png`,
    featured: false,
    link: "https://techbyarnav.github.io/Pomodoro/",
  },
  {
    title: "MLWGS Programming Club",
    category: "Club Site, Web",
    description:
      "A website I built for the MLWGS Programming Club — resources, events, and info for student programmers.",
    thumb: "03",
    image: `${import.meta.env.BASE_URL}mlwgsprogclub.png`,
    featured: false,
    link: "https://techbyarnav.github.io/MLWGS-Programming-Club/index.html",
  },
];

export default function Projects() {
  const featured = projects.find((p) => p.featured)!;
  const rest = projects.filter((p) => !p.featured);

  return (
    <section className="section" id="work" aria-labelledby="work-title">
      <div className="container">
        <div className="section-head">
          <span className="kicker mono">Work</span>
          <motion.h2
            id="work-title"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            Selected projects
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            style={{ color: "var(--ink-muted)", maxWidth: "640px", marginTop: "1.25rem" }}
          >
            Real projects I&apos;m building — from a FinTech forecasting engine to
            study tools for classmates. Kraton TFA is still a work in progress.
          </motion.p>
        </div>

        <div className="projects-editorial">
          <motion.div
            className="project-card featured"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -6 }}
          >
            <div className="project-thumb">
              <img
                src={featured.image}
                alt={featured.title}
                loading="lazy"
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                onError={(e) => {
                  const t = e.currentTarget;
                  t.style.display = "none";
                  const fb = t.nextElementSibling as HTMLElement | null;
                  if (fb) fb.style.display = "flex";
                }}
              />
              <span style={{ display: "none", fontFamily: "var(--font-display)", fontSize: "5rem", fontWeight: 600, color: "var(--ink-subtle)", alignItems: "center", justifyContent: "center", width: "100%", height: "100%" }}>
                {featured.thumb}
              </span>
            </div>
            <div className="project-body">
              <div className="project-meta">{featured.category} · In progress</div>
              <div className="project-cat">{featured.category}</div>
              <h3 className="project-title" style={{ fontSize: "1.5rem" }}>{featured.title}</h3>
              <p className="project-desc">{featured.description}</p>
              <div className="project-links">
                <span className="mono" style={{ color: "var(--ink-subtle)" }}>Work in progress</span>
              </div>
            </div>
          </motion.div>

          {rest.map((project, i) => (
            <motion.a
              key={project.title}
              href={project.link ?? "#"}
              target={project.link ? "_blank" : undefined}
              rel={project.link ? "noopener noreferrer" : undefined}
              className="project-card"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: (i + 1) * 0.12, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6 }}
            >
              <div className="project-thumb" style={{ aspectRatio: "16 / 9" }}>
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                  onError={(e) => {
                    const t = e.currentTarget;
                    t.style.display = "none";
                    const fb = t.nextElementSibling as HTMLElement | null;
                    if (fb) fb.style.display = "flex";
                  }}
                />
                <span style={{ display: "none", fontFamily: "var(--font-display)", fontSize: "2.5rem", fontWeight: 600, color: "var(--ink-subtle)", alignItems: "center", justifyContent: "center", width: "100%", height: "100%" }}>
                  {project.thumb}
                </span>
              </div>
              <div className="project-body">
                <div className="project-meta">{project.category} · Live</div>
                <div className="project-cat">{project.category}</div>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.description}</p>
                <div className="project-links">
                  <span>
                    Visit site <ExternalLink style={{ display: "inline", width: 12, height: 12, verticalAlign: "middle" }} />
                  </span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        <motion.div
          style={{ textAlign: "center", marginTop: "3rem" }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <a href="#contact" className="btn btn--ghost">
            Start a project
          </a>
        </motion.div>
      </div>
    </section>
  );
}
