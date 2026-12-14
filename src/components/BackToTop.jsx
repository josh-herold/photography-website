import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { scrollToTopSmooth } from "../lib/smoothScroll.js";
import "./BackToTop.css";

// Pfeil am rechten Rand, erscheint nach etwas Scrollen und bringt zurück nach oben.
export default function BackToTop() {
  const [visible, setVisible] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          className="back-to-top"
          aria-label="Back to top"
          onClick={scrollToTopSmooth}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.svg
            viewBox="0 0 12 40"
            width="12"
            height="40"
            aria-hidden="true"
            animate={reduce ? undefined : { y: [0, -6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <path d="M6 39V2M1 7l5-5 5 5" fill="none" stroke="currentColor" strokeWidth="1" />
          </motion.svg>
          <span className="back-to-top__label">Top</span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
