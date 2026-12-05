import { useState } from "react";

const EMAIL = "arnav.shukla2607@gmail.com";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title" tabIndex={-1}>
      <div className="container">
        <header className="section-head">
          <h2 id="contact-title" data-split>
            Email me.
          </h2>
          <p className="contact-sub" data-fade>
            Questions about one of my projects, or about the MLWGS Programming Club, are welcome.
          </p>
        </header>

        <div className="contact-row" data-fade>
          <a className="contact-email" href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>
          <button type="button" className="btn btn--ghost btn--sm" onClick={copy}>
            {copied ? "Copied" : "Copy address"}
          </button>
          <span className="sr-only" aria-live="polite">
            {copied ? "Email address copied" : ""}
          </span>
        </div>

        <ul className="contact-links" data-stagger>
          <li>
            <span className="key">Code</span>
            <a href="https://github.com/TechByArnav" target="_blank" rel="noopener noreferrer">
              github.com/TechByArnav<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
          <li>
            <span className="key">Based in</span>
            <span>Richmond, Virginia</span>
          </li>
        </ul>
      </div>
    </section>
  );
}
