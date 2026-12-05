const base = import.meta.env.BASE_URL;

type Project = {
  title: string;
  kind: string;
  description: string;
  image: string;
  width: number;
  height: number;
  alt: string;
  link?: string;
  linkLabel?: string;
};

const featured = {
  title: "Kraton TFA",
  kind: "Market forecasting and backtesting, still in progress",
  description:
    "A framework for forecasting stock prices and testing those forecasts against history. It combines Monte Carlo simulation and N-BEATS forecasts, an S&P 500 screener, macro regime detection, FinBERT news sentiment, and an AI assistant that can call the other tools.",
  methods: ["Monte Carlo", "N-BEATS", "FinBERT", "S&P 500 screener", "Regime detection"],
  image: `${base}kraton-tfa.webp`,
  width: 1131,
  height: 791,
  alt: "Kraton TFA forecast for MU: a year of price history, then a 30-day median forecast with 15th and 85th percentile bands.",
};

const others: Project[] = [
  {
    title: "Pomodoro",
    kind: "Study timer",
    description:
      "A focus timer with task tracking and study aids, built for MLWGS freshmen. I plan to keep adding to it through high school.",
    image: `${base}pomodoro.webp`,
    width: 1600,
    height: 768,
    alt: "",
    link: "https://techbyarnav.github.io/Pomodoro/",
    linkLabel: "Open the timer",
  },
  {
    title: "MLWGS Programming Club",
    kind: "Club website",
    description: "The website for my school's programming club, with resources, events and information for student programmers.",
    image: `${base}mlwgsprogclub.webp`,
    width: 1600,
    height: 778,
    alt: "",
    link: "https://techbyarnav.github.io/MLWGS-Programming-Club/index.html",
    linkLabel: "Visit the site",
  },
];

function Arrow() {
  return (
    <svg className="arrow" width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M5 11 11 5M6 5h5v5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Shot({ src, alt, width, height }: { src: string; alt: string; width: number; height: number }) {
  return (
    <div className="shot">
      <div className="shot-inner">
        <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section className="section work" id="work" aria-labelledby="work-title" tabIndex={-1}>
      <div className="container">
        <header className="section-head">
          <h2 id="work-title" data-split>
            Three things I&apos;ve built so far.
          </h2>
        </header>

        <article className="work-feature" data-card>
          <Shot src={featured.image} alt={featured.alt} width={featured.width} height={featured.height} />
          <div className="work-feature-body">
            <h3 className="work-title">{featured.title}</h3>
            <p className="work-kind">{featured.kind}</p>
            <p className="work-desc">{featured.description}</p>
            <ul className="tags" aria-label="Methods" data-stagger>
              {featured.methods.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        </article>

        <div className="work-grid">
          {others.map((p) => (
            <article className="work-card" key={p.title} data-card>
              <a className="work-card-link" href={p.link} target="_blank" rel="noopener noreferrer">
                <Shot src={p.image} alt={p.alt} width={p.width} height={p.height} />
                <div className="work-card-body">
                  <h3 className="work-title">{p.title}</h3>
                  <p className="work-kind">{p.kind}</p>
                  <p className="work-desc">{p.description}</p>
                  <span className="work-cta">
                    {p.linkLabel}
                    <Arrow />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </span>
                </div>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
