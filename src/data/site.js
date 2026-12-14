// Allgemeine Angaben zur Seite – hier zentral anpassen.

export const SITE = {
  name: "Janosch Herold",
  role: "Photography",
  categories: ["Street", "People", "Culture"],
  email: "contact@janoschherold.de",
  instagram: "", // z. B. "https://www.instagram.com/deinname/" – leer = wird nicht angezeigt
  location: "Berlin",
  // Hero-Bild der Startseite (liegt direkt in public/, 2:1 – aus header.jpg erzeugt)
  hero: {
    src: "/hero.webp",
    w: 2560,
    h: 1280,
    alt: "A hooded figure walks past a glowing clay wall at night in Marrakech",
  },
  // Projekte im Bereich "Projects." auf der Startseite (Reihenfolge = Anzeige).
  // "file" ist optional und ersetzt dort das Titelbild des Projekts.
  homeProjects: [
    { slug: "berlin" },
    { slug: "istanbul", file: "ist (3).webp" },
    { slug: "marrakesh" },
    { slug: "tanzania" },
  ],
  // Hervorgehobene Serie weiter unten auf der Startseite
  featuredProject: "scotland",
  // Pflichtangaben für Impressum (§ 5 DDG)
  imprint: {
    name: "Janosch Herold",
    street: "Yorckstrasse 59",
    city: "10965 Berlin",
    country: "Germany",
  },
};
