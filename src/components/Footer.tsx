export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>© {new Date().getFullYear()} Arnav Shukla</span>
        <span className="footer-links">
          <a href="https://github.com/TechByArnav" target="_blank" rel="noopener noreferrer">
            GitHub<span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a href="#top">Back to top</a>
        </span>
      </div>
    </footer>
  );
}
