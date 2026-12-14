import { lockScroll } from "../lib/smoothScroll.js";
import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { SITE } from "../data/site.js";
import "./Header.css";

const NAV = [
  { to: "/projects", label: "Projects" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export function Wordmark() {
  return (
    <Link to="/" className="wordmark" aria-label={`${SITE.name} — home`}>
      <span>{SITE.name}</span>
      <span>{SITE.role}</span>
    </Link>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const toggleRef = useRef(null);

  // Menü bei Seitenwechsel schließen
  useEffect(() => setOpen(false), [pathname]);

  // Scroll sperren + Escape zum Schließen
  useEffect(() => {
    if (!open) return;
    const toggle = toggleRef.current;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    lockScroll(true);
    window.addEventListener("keydown", onKey);
    return () => {
      lockScroll(false);
      window.removeEventListener("keydown", onKey);
      toggle?.focus();
    };
  }, [open]);

  return (
    <header className={`site-header site-shell ${pathname === "/" ? "site-header--overlay" : ""}`}>
      <Wordmark />

      <nav className="main-nav" aria-label="Main">
        {NAV.map((item) => (
          <NavLink key={item.to} to={item.to}>
            {item.label}
          </NavLink>
        ))}
      </nav>

      <button
        ref={toggleRef}
        type="button"
        className="menu-toggle"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((o) => !o)}
      >
        {open ? "Close" : "Menu"}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            <div className="mobile-menu__top site-shell">
              <Wordmark />
              <button
                type="button"
                className="menu-toggle"
                onClick={() => setOpen(false)}
                autoFocus
              >
                Close
              </button>
            </div>
            <nav className="mobile-menu__nav site-shell" aria-label="Mobile">
              {NAV.map((item) => (
                <NavLink key={item.to} to={item.to}>
                  {item.label}
                </NavLink>
              ))}
            </nav>
            <div className="mobile-menu__foot site-shell">
              <hr className="rule rule--short" />
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              {SITE.instagram && (
                <a href={SITE.instagram} target="_blank" rel="noreferrer">
                  Instagram
                </a>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
