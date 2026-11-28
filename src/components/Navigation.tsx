import { useEffect, useState } from "react";

export default function Navigation() {
  const [dark, setDark] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem("theme");
    const isDark = stored ? stored === "dark" : true;
    setDark(isDark);
    document.documentElement.classList.toggle("light", !isDark);
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("light", !next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  return (
    <nav className="nav">
      <a href="#home" className="nav-logo mono">Arnav Shukla</a>
      <div style={{ display: "flex", alignItems: "center", gap: "2rem" }}>
        <ul className="nav-links">
          <li><a href="#about">About</a></li>
          <li><a href="#work">Work</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
        <button className="theme-toggle" onClick={toggle} aria-label="Toggle theme">
          {dark ? "LIGHT" : "DARK"}
        </button>
      </div>
    </nav>
  );
}
