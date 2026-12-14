import Page from "../components/Page.jsx";
import Reveal from "../components/Reveal.jsx";
import TextLink from "../components/TextLink.jsx";
import { SITE } from "../data/site.js";
import "./Simple.css";

export default function About() {
  return (
    <Page title="About">
      <section className="about site-shell">
        <div className="about__text">
          <h1 className="display">About.</h1>
          <p className="lede">A photographer based in {SITE.location}.</p>
          <hr className="rule rule--short" />

          {/* Platzhaltertext – bitte durch eigene Biografie ersetzen */}
          <div className="prose">
            <p>
              I’m a photographer and web designer drawn to the streets — to light falling on a wall,
              to strangers crossing it, and to the short moments in between that nobody planned.
            </p>
            <p>
              My work moves between street, travel and cultural documentary photography: from
              Berlin, where I live, to the medinas of Marrakech, the ferries of Istanbul and the
              rainy evenings of Glasgow and Edinburgh.
            </p>
            <p>
              I’m available for editorial and commercial assignments, collaborations and print
              sales.
            </p>
          </div>

          <TextLink href={`mailto:${SITE.email}`}>Get in touch</TextLink>
        </div>

        <Reveal className="about__portrait" direction="left">
          <img
            src="/images/about/portrait.webp"
            width="860"
            height="860"
            alt={`Portrait of ${SITE.name}`}
            loading="lazy"
            decoding="async"
          />
        </Reveal>
      </section>
    </Page>
  );
}
