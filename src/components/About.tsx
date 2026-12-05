const base = import.meta.env.BASE_URL;

const facts: [string, string][] = [
  ["School", "Maggie L. Walker Governor's School, 9th grade"],
  ["Based in", "Richmond, Virginia"],
  ["Works in", "Python, TypeScript, JavaScript"],
  ["Interested in", "Machine Learning, Data Analysis, FinTech"],
];

export default function About() {
  return (
    <section className="section about" id="about" aria-labelledby="about-title" tabIndex={-1}>
      <div className="container">
        <header className="section-head">
          <h2 id="about-title" data-split>
            Most of what I build mixes code, data and finance.
          </h2>
        </header>
        <div className="about-body">
          <div className="portrait">
            <img src={`${base}photo.webp`} alt="Arnav Shukla" width={686} height={915} loading="lazy" decoding="async" />
          </div>
          <div>
            <p className="lead" data-fade>
              I&apos;m Arnav, a 9th grader at Maggie L. Walker Governor&apos;s School (MLWGS). I&apos;m interested in AI,
              data analysis and finance, and my biggest project, Kraton TFA, combines all three.
            </p>
            <p className="muted" data-fade>
              I also make tools for people around me at school: a study timer for freshmen and the website for the
              Programming Club.
            </p>
            <dl className="facts" data-stagger>
              {facts.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
