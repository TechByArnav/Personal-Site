import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section className="section" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <div className="section-head">
          <span className="kicker mono">Contact</span>
          <motion.h2
            id="contact-title"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            Let&apos;s build something.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            style={{ color: "var(--ink-muted)", maxWidth: "560px", marginTop: "1.25rem" }}
          >
            Have a project in mind? Send a message and I&apos;ll get back to you.
          </motion.p>
        </div>

        <div className="contact-grid">
          <motion.form
            className="contact-form"
            action="mailto:arnav.shukla2607@gmail.com"
            method="post"
            encType="text/plain"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            onSubmit={(e) => {
              const form = e.currentTarget as HTMLFormElement;
              if (!form.checkValidity()) {
                form.reportValidity();
                e.preventDefault();
              }
            }}
          >
            <div className="field">
              <label htmlFor="name">Name</label>
              <input id="name" type="text" placeholder="Your name…" autoComplete="name" required aria-required="true" style={{ fontSize: "1rem" }} />
            </div>
            <div className="field">
              <label htmlFor="email">Email</label>
              <input id="email" type="email" placeholder="you@example.com" autoComplete="email" required aria-required="true" style={{ fontSize: "1rem" }} />
            </div>
            <div className="field">
              <label htmlFor="message">Message</label>
              <textarea id="message" rows={5} placeholder="Tell me about your project…" required aria-required="true" style={{ fontSize: "1rem" }} />
            </div>
            <button type="submit" className="btn btn--accent" style={{ justifySelf: "start" }}>
              Send message
            </button>
          </motion.form>

          <motion.div
            className="contact-info"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="contact-info-item">
              <div className="contact-info-label">Email</div>
              <div className="contact-info-value">arnav.shukla2607@gmail.com</div>
            </div>
            <div className="contact-info-item">
              <div className="contact-info-label">Location</div>
              <div className="contact-info-value">Richmond, Virginia</div>
            </div>
            <div className="contact-info-item">
              <div className="contact-info-label">GitHub</div>
              <div className="contact-info-value">github.com/TechByArnav</div>
            </div>
            <div className="contact-info-item">
              <div className="contact-info-label">Availability</div>
              <div className="contact-info-value">Open to projects & collabs</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
