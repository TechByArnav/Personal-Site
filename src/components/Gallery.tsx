export default function Gallery() {
  const images = Array.from({ length: 8 }, (_, i) => i + 1);

  return (
    <section className="section" id="gallery" aria-labelledby="gallery-title">
      <div className="container">
        <div className="section-head">
          <span className="kicker">Images</span>
          <h2 id="gallery-title">Image gallery</h2>
          <p
            className="max-w-md mx-auto mt-4"
            style={{
              color: "var(--color-ink-muted)",
              maxWidth: "520px",
              marginLeft: "auto",
              marginRight: "auto",
            }}
          >
            Placeholder image grid. Replace with your own photography or work
            screenshots.
          </p>
        </div>
        <div className="grid md:grid-cols-4 gap-5">
          {images.map((n) => (
            <div
              key={n}
              className="img-placeholder aspect-\[4\/5\]"
              aria-label={`Image placeholder ${n}`}
            >
              Image {n}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
