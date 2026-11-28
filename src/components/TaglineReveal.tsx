import { motion } from "framer-motion";

const words = "I turn data into decisions, and ideas into shipped products.".split(" ");

export default function TaglineReveal() {
  return (
    <section className="section" id="tagline" aria-label="Tagline">
      <div className="container">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.08 } },
          }}
          style={{ maxWidth: "900px" }}
        >
          <span className="kicker mono" style={{ marginBottom: "1.5rem", display: "block" }}>Tagline</span>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem, 5vw, 4rem)", lineHeight: 1.15, fontWeight: 600 }}>
            {words.map((w, i) => (
              <motion.span
                key={i}
                variants={{
                  hidden: { opacity: 0.25, y: 12 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
                }}
                style={{ display: "inline-block", marginRight: "0.3em" }}
              >
                {w}
              </motion.span>
            ))}
          </h2>
        </motion.div>
      </div>
    </section>
  );
}
