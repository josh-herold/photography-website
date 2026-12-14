import Page from "../components/Page.jsx";
import { SITE } from "../data/site.js";
import "./Simple.css";

// Vorlage – vor Veröffentlichung prüfen bzw. mit einem Datenschutz-Generator abgleichen.
export default function Privacy() {
  const { imprint } = SITE;

  return (
    <Page title="Datenschutz">
      <section className="legal site-shell" lang="de">
        <h1 className="heading">Datenschutzerklärung</h1>

        <h2>1. Verantwortlicher</h2>
        <p>
          {imprint.name}, {imprint.street}, {imprint.city}
          <br />
          E-Mail: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </p>

        <h2>2. Hosting und Server-Logfiles</h2>
        <p>
          Diese Website wird bei der Hetzner Online GmbH, Industriestr. 25, 91710 Gunzenhausen,
          Deutschland, gehostet. Beim Aufruf der Website werden durch den Server automatisch
          Informationen erfasst, die Ihr Browser übermittelt (z. B. IP-Adresse, Datum und Uhrzeit
          des Zugriffs, aufgerufene Seite, Browsertyp und Betriebssystem). Diese Daten sind für den
          sicheren und stabilen Betrieb der Website erforderlich. Rechtsgrundlage ist Art. 6 Abs. 1
          lit. f DSGVO. Mit Hetzner besteht ein Vertrag zur Auftragsverarbeitung.
        </p>

        <h2>3. Cookies, Tracking und externe Dienste</h2>
        <p>
          Diese Website verwendet keine Cookies, keine Analyse- oder Tracking-Tools und bindet
          keine externen Dienste ein. Schriftarten werden lokal von diesem Server geladen; es
          findet keine Verbindung zu Google oder anderen Drittanbietern statt.
        </p>

        <h2>4. Kontakt per E-Mail</h2>
        <p>
          Wenn Sie mich per E-Mail kontaktieren, werden Ihre Angaben zur Bearbeitung der Anfrage
          gespeichert und nicht ohne Ihre Einwilligung weitergegeben. Rechtsgrundlage ist Art. 6
          Abs. 1 lit. b bzw. f DSGVO. Die Daten werden gelöscht, sobald sie für die Bearbeitung
          nicht mehr erforderlich sind und keine gesetzlichen Aufbewahrungspflichten bestehen.
        </p>

        <h2>5. Ihre Rechte</h2>
        <p>
          Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der
          Verarbeitung, Datenübertragbarkeit sowie Widerspruch gegen die Verarbeitung Ihrer
          personenbezogenen Daten (Art. 15–21 DSGVO). Außerdem haben Sie das Recht, sich bei einer
          Datenschutz-Aufsichtsbehörde zu beschweren, z. B. bei der Berliner Beauftragten für
          Datenschutz und Informationsfreiheit.
        </p>
      </section>
    </Page>
  );
}
