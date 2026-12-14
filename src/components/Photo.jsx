import { useEffect, useRef, useState } from "react";
import { imageUrl, srcSet } from "../lib/images.js";

// Responsives Foto mit festem Seitenverhältnis (kein Springen beim Laden)
// und sanftem Einblenden, sobald das Bild geladen ist.
export default function Photo({
  project,
  img,
  alt = "",
  sizes = "100vw",
  priority = false,
  cover = false,
  className = "",
}) {
  const [loaded, setLoaded] = useState(false);
  const ref = useRef(null);

  // Bild war schon im Cache -> onLoad feuert evtl. nicht mehr
  useEffect(() => {
    if (ref.current?.complete && ref.current.naturalWidth) setLoaded(true);
  }, []);

  if (!img) return null;

  return (
    <div
      className={`photo ${cover ? "photo--cover" : ""} ${loaded ? "is-loaded" : ""} ${className}`}
      style={cover ? undefined : { aspectRatio: `${img.w} / ${img.h}` }}
    >
      <img
        ref={ref}
        src={imageUrl(project, img.file, img.w > 1200 ? "sm" : "full")}
        srcSet={srcSet(project, img)}
        sizes={sizes}
        width={img.w}
        height={img.h}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        onLoad={() => setLoaded(true)}
      />
    </div>
  );
}
