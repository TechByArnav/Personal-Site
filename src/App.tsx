import { useEffect, useState } from "react";
import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import About from "./components/About";
import PullQuote from "./components/PullQuote";
import TaglineReveal from "./components/TaglineReveal";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const scrolled = h.scrollTop;
      const total = h.scrollHeight - h.clientHeight;
      setProgress(total > 0 ? (scrolled / total) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <a
        href="#home"
        style={{
          position: "absolute",
          left: "-9999px",
          top: 0,
          padding: "0.5rem 1rem",
          background: "var(--accent)",
          color: "#fff",
          zIndex: 100,
        }}
        onFocus={(e) => (e.currentTarget.style.left = "0")}
        onBlur={(e) => (e.currentTarget.style.left = "-9999px")}
      >
        Skip to content
      </a>

      <div className="progress-bar" style={{ width: `${progress}%` }} />

      <Navigation />

      <main>
        <Hero />
        <About />
        <PullQuote />
        <TaglineReveal />
        <Projects />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
