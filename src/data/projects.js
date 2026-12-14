// Inhalte der Projektseiten.
//
// - slug:    Ordnername unter public/images/ und Teil der URL (/projects/<slug>)
// - cover:   Dateiname des Titelbilds aus public/images/<slug>/webp/
// - images:  optional eigene Auswahl/Reihenfolge; ohne Angabe werden alle Bilder genutzt
// - notes:   optionale kurze Beobachtungen, die zwischen den Bildern erscheinen
//            (Schlüssel = Position des Bildes, nach dem der Text kommt, ab 1)
//
// Die Texte sind Platzhalter – bitte durch eigene ersetzen.

import manifest from "./images.json";

const projects = [
  {
    slug: "marrakesh",
    title: "Marrakech",
    place: "Morocco",
    year: "",
    tagline: "A study in color, light and people.",
    intro:
      "Late light on clay walls, narrow souks after closing time and the quiet figures moving through them.",
    cover: "mar (9).webp",
    notes: {
      4: "After dark, the medina turns into a stage of single light sources.",
    },
  },
  {
    slug: "berlin",
    title: "Berlin",
    place: "Germany",
    year: "",
    tagline: "A city of contrasts.",
    intro:
      "Everyday scenes from the streets of Berlin — chance encounters, color and the in-between moments of city life.",
    cover: "berlin (77).webp",
  },
  {
    slug: "istanbul",
    title: "Istanbul",
    place: "Turkey",
    year: "",
    tagline: "Between two shores.",
    intro:
      "Hard light, deep shadows and reflections — fragments of a city that never stands still.",
    cover: "ist (8).webp",
  },
  {
    slug: "scotland",
    title: "Scotland",
    place: "Glasgow & Edinburgh",
    year: "",
    tagline: "Rain, stone and ritual.",
    intro:
      "Parades, wet streets and long nights — from the gatherings of Glasgow to the misty hills of Edinburgh.",
    cover: "edin (1 von 1)-9.webp",
  },
  {
    slug: "tanzania",
    title: "Tanzania",
    place: "East Africa",
    year: "",
    tagline: "Land and faces.",
    intro: "Wide landscapes, red earth and the people who live with it.",
    cover: "tanzania (15).webp",
  },
];

function withImages(project) {
  const all = manifest[project.slug] ?? [];
  const images = project.images
    ? project.images.map((f) => all.find((i) => i.file === f)).filter(Boolean)
    : all;
  const cover = all.find((i) => i.file === project.cover) ?? images[0];
  return { ...project, images, cover };
}

export const PROJECTS = projects.map(withImages);

export function getProject(slug) {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getNextProject(slug) {
  const i = PROJECTS.findIndex((p) => p.slug === slug);
  return PROJECTS[(i + 1) % PROJECTS.length];
}
