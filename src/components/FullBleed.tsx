export default function FullBleed() {
  return (
    <section
      style={{
        position: "relative",
        overflow: "hidden",
        lineHeight: 0,
        maxHeight: "42vh",
        minHeight: "220px",
      }}
    >
      <img
        src="/photo.jpg"
        alt="Arnav Shukla"
        className="image-feature"
        style={{
          width: "100%",
          height: "100%",
          maxHeight: "42vh",
          objectFit: "cover",
          objectPosition: "center 20%",
          display: "block",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to top, rgba(12, 12, 14, 0.9) 0%, rgba(12, 12, 14, 0.15) 50%, transparent 100%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "1.25rem",
          left: "2rem",
          right: "2rem",
          color: "var(--ink)",
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.68rem",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "var(--gold)",
          }}
        >
          Portrait · 2026
        </span>
      </div>
    </section>
  );
}
