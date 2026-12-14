// URLs für Bilder aus public/images/<projekt>/{webp,sm}/<datei>

const enc = (s) => encodeURIComponent(s);

export function imageUrl(project, file, size = "full") {
  const folder = size === "sm" ? "sm" : "webp";
  return `/images/${enc(project)}/${folder}/${enc(file)}`;
}

export function srcSet(project, img) {
  const small = Math.min(1200, img.w);
  if (img.w <= 1200) return `${imageUrl(project, img.file, "sm")} ${small}w`;
  return `${imageUrl(project, img.file, "sm")} ${small}w, ${imageUrl(project, img.file)} ${img.w}w`;
}
