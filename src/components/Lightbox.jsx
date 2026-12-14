import { lockScroll } from "../lib/smoothScroll.js";
import { useCallback, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { imageUrl } from "../lib/images.js";
import "./Lightbox.css";

// Vollbild-Ansicht: Pfeiltasten / Wischen zum Blättern, Escape zum Schließen.
export default function Lightbox({ project, images, index, onChange, onClose, title }) {
  const open = index !== null;
  const closeRef = useRef(null);
  const touch = useRef(null);

  const go = useCallback(
    (dir) => onChange((index + dir + images.length) % images.length),
    [index, images.length, onChange]
  );

  // Fokus + Scroll-Sperre nur beim Öffnen/Schließen
  useEffect(() => {
    if (!open) return;
    const prevFocus = document.activeElement;
    closeRef.current?.focus();
    lockScroll(true);
    return () => {
      lockScroll(false);
      prevFocus?.focus?.({ preventScroll: true });
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, go, onClose]);

  // Nachbarbilder vorladen
  useEffect(() => {
    if (!open) return;
    [1, -1].forEach((d) => {
      const img = images[(index + d + images.length) % images.length];
      new Image().src = imageUrl(project, img.file);
    });
  }, [open, index, images, project]);

  const onTouchStart = (e) => (touch.current = e.touches[0].clientX);
  const onTouchEnd = (e) => {
    if (touch.current === null) return;
    const dx = e.changedTouches[0].clientX - touch.current;
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
    touch.current = null;
  };

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${title} — image ${index + 1} of ${images.length}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <button ref={closeRef} type="button" className="lightbox__close" onClick={onClose}>
            <span className="visually-hidden">Close</span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 5l14 14M19 5L5 19" />
            </svg>
          </button>

          <div className="lightbox__stage" onClick={onClose}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.img
                key={images[index].file}
                src={imageUrl(project, images[index].file)}
                width={images[index].w}
                height={images[index].h}
                alt=""
                onClick={(e) => e.stopPropagation()}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
              />
            </AnimatePresence>
          </div>

          <button type="button" className="lightbox__nav lightbox__nav--prev" onClick={() => go(-1)}>
            <span className="visually-hidden">Previous image</span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M15 4l-8 8 8 8" />
            </svg>
          </button>
          <button type="button" className="lightbox__nav lightbox__nav--next" onClick={() => go(1)}>
            <span className="visually-hidden">Next image</span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9 4l8 8-8 8" />
            </svg>
          </button>

          <p className="lightbox__count" aria-live="polite">
            {index + 1} / {images.length}
          </p>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
