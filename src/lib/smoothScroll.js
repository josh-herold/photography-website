import Lenis from "lenis";
import "lenis/dist/lenis.css";

// Weiches Scrollen (wie auf der alten Seite). Bei "Bewegung reduzieren" aus.
let lenis = null;

export function initSmoothScroll() {
  if (lenis || typeof window === "undefined") return lenis;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return null;

  lenis = new Lenis({
    // leicht: kurzes Nachlaufen, reagiert direkt (höher = direkter, 1 = aus)
    lerp: 0.2,
    wheelMultiplier: 1,
    anchors: true,
  });

  const raf = (time) => {
    lenis.raf(time);
    requestAnimationFrame(raf);
  };
  requestAnimationFrame(raf);
  return lenis;
}

export function getLenis() {
  return lenis;
}

// Seite sperren/freigeben (Menü, Lightbox)
export function lockScroll(locked) {
  document.body.style.overflow = locked ? "hidden" : "";
  if (locked) lenis?.stop();
  else lenis?.start();
}

export function scrollToTop() {
  if (lenis) lenis.scrollTo(0, { immediate: true });
  else window.scrollTo(0, 0);
}

// Weich nach oben scrollen (Pfeil "nach oben")
export function scrollToTopSmooth() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (lenis) lenis.scrollTo(0, { duration: 1.4 });
  else window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
}
