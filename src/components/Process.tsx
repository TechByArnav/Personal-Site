import { motion } from "framer-motion";

const steps = [
  { n: "01", title: "Discover", desc: "Understand the problem, the user, and the constraints before writing any code." },
  { n: "02", title: "Design", desc: "Sketch, iterate, and prototype. Lock the direction before building." },
  { n: "03", title: "Build", desc: "Implement with care. Small, testable steps. Refactor as I go." },
];

export default function Process() {
  return (
    <section className="section" id="process" aria-labelledby="process-title">
      <div className="container">
        <div className="section-head">
          <span className="kicker mono">Process</span>
          <motion.h2
            id="process-title"
            initial={{ opacity: 0, clipPath: "inset(0 100% 0 0)" }}
            whileInView={{ opacity: 1, clipPath: "inset(0 0% 0 0)" }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            How I work
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            style={{ color: "var(--ink-muted)", maxWidth: "560px", marginTop: "1.25rem" }}
          >
            A simple, repeatable loop. Process builds trust — you can see how I think, not just what I ship.
          </motion.p>
        </div>

        <div className="process-steps">
          {steps.map((s, i) => (
            <motion.div
              key={s.n}
              className="process-step"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="process-num">{s.n}</div>
              <div className="process-title">{s.title}</div>
              <p className="process-desc">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
