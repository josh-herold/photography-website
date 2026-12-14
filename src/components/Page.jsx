import { useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { SITE } from "../data/site.js";

// Wrapper für jede Seite: setzt den Titel und blendet sanft ein/aus.
export default function Page({ title, className = "", children }) {
  const reduce = useReducedMotion();

  useEffect(() => {
    document.title = title ? `${title} — ${SITE.name}` : `${SITE.name} — ${SITE.role}`;
  }, [title]);

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduce ? 0 : 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {children}
    </motion.div>
  );
}
