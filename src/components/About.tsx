import { motion } from "framer-motion";
import { User, Code2, Globe, Sparkles } from "lucide-react";

const facts = [
  { icon: User, label: "Role", value: "9th Grade Student @ MLWGS" },
  { icon: Code2, label: "Focus", value: "AI Development, Data Analysis & FinTech" },
  { icon: Globe, label: "Based", value: "Richmond, Virginia" },
  { icon: Sparkles, label: "Status", value: "Open to projects & collabs" },
];

export default function About() {
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <div className="container">
        <div className="section-head">
          <span className="kicker mono">About</span>
          <motion.h2
            id="about-title"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            A 9th-grader building AI tools and analyzing data.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            style={{ color: "var(--ink-muted)", maxWidth: "640px", marginTop: "1.25rem" }}
          >
            <span className="byline">
              By <span>Arnav Shukla</span> — Richmond, Virginia — 9th grade at MLWGS
            </span>
            <span style={{ display: "block", color: "var(--ink-muted)", lineHeight: 1.75, fontSize: "1.05rem" }}>
              Hi, I&apos;m Arnav Shukla — a 9th grade student at Maggie L.
              Walker Governor&apos;s School (MLWGS) focused on AI development, data
              analysis, and FinTech. I build AI tools, analyze data, and explore
              the intersection of technology and finance.
            </span>
          </motion.p>
        </div>

        <div className="about-grid">
          <motion.div
            className="profile-card"
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="corner tl" />
            <span className="corner tr" />
            <span className="corner bl" />
            <span className="corner br" />
            <img
              src={`${import.meta.env.BASE_URL}photo.jpg`}
              alt="Arnav Shukla"
              width={360}
              height={360}
              loading="lazy"
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              onError={(e) => {
                const target = e.currentTarget;
                target.style.display = "none";
                const fb = target.nextElementSibling as HTMLElement | null;
                if (fb) fb.style.display = "flex";
              }}
            />
            <span
              className="fallback"
              style={{
                display: "none",
                alignItems: "center",
                justifyContent: "center",
                width: "100%",
                height: "100%",
                fontFamily: "var(--font-display)",
                fontSize: "5rem",
                fontWeight: 600,
                color: "var(--ink-subtle)",
                letterSpacing: "-0.02em",
              }}
            >
              AS
            </span>
          </motion.div>

          <div className="facts">
            {facts.map((fact, i) => (
              <motion.div
                key={fact.label}
                className="fact"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              >
                <fact.icon style={{ color: "var(--accent)", width: 20, height: 20, flexShrink: 0 }} />
                <div>
                  <div className="fact-label">{fact.label}</div>
                  <div className="fact-value">{fact.value}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          style={{ marginTop: "3rem" }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="kicker" style={{ marginBottom: "1rem" }}>Stack</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem" }}>
            {["Python", "Machine Learning", "Data Analysis", "FinTech", "JavaScript / TypeScript"].map((s) => (
              <span
                key={s}
                style={{
                  padding: "0.5rem 1rem",
                  border: "1px solid var(--border)",
                  borderRadius: "6px",
                  fontSize: "0.8rem",
                  color: "var(--ink-muted)",
                  background: "var(--surface)",
                }}
              >
                {s}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
