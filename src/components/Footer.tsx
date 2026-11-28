export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-inner">
          <span className="footer-text">© {new Date().getFullYear()} Arnav Shukla</span>
          <span className="footer-text colophon">
            Built with React · Vite · TypeScript · Bodoni Moda · Manrope · IBM Plex Mono
          </span>
          <span className="footer-text">
            <a href="mailto:arnav.shukla2607@gmail.com">arnav.shukla2607@gmail.com</a>
            {" · "}
            <a href="#privacy">Privacy</a>
            {" · "}
            <a href="#terms">Terms</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
