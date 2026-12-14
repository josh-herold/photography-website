import Page from "../components/Page.jsx";
import { SITE } from "../data/site.js";
import "./Simple.css";

export default function Imprint() {
  const { imprint } = SITE;

  return (
    <Page title="Impressum">
      <section className="legal site-shell" lang="de">
        <h1 className="heading">Impressum</h1>

        <h2>Angaben gemäß § 5 DDG</h2>
        <p>
          {imprint.name}
          <br />
          {imprint.street}
          <br />
          {imprint.city}
          <br />
          {imprint.country === "Germany" ? "Deutschland" : imprint.country}
        </p>

        <h2>Kontakt</h2>
        <p>
          E-Mail: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </p>

        <h2>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
        <p>
          {imprint.name}, Anschrift wie oben
        </p>

        <h2>Urheberrecht</h2>
        <p>
          Alle Fotografien auf dieser Website sind urheberrechtlich geschützt. Jede Verwendung,
          Vervielfältigung oder Veröffentlichung ohne vorherige schriftliche Zustimmung ist nicht
          gestattet.
        </p>
      </section>
    </Page>
  );
}
