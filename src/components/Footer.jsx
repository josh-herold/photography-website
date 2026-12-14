import { Link } from "react-router-dom";
import { SITE } from "../data/site.js";

export default function Footer() {
  return (
    <footer className="site-footer site-shell">
      <span>
        © {new Date().getFullYear()} {SITE.name}
      </span>
      <nav className="site-footer__links" aria-label="Footer">
        <a href={`mailto:${SITE.email}`}>Email</a>
        {SITE.instagram && (
          <a href={SITE.instagram} target="_blank" rel="noreferrer">
            Instagram
          </a>
        )}
        <Link to="/imprint">Impressum</Link>
        <Link to="/privacy">Datenschutz</Link>
      </nav>
    </footer>
  );
}
