import Page from "../components/Page.jsx";
import Photo from "../components/Photo.jsx";
import Reveal from "../components/Reveal.jsx";
import { getProject } from "../data/projects.js";
import { SITE } from "../data/site.js";
import "./Simple.css";

export default function Contact() {
  const berlin = getProject("berlin");

  return (
    <Page title="Contact">
      <section className="contact site-shell">
        <div className="contact__text">
          <h1 className="display">Contact.</h1>
          <p className="lede">Let’s talk about your next project.</p>
          <hr className="rule rule--short" />

          <a className="contact__email" href={`mailto:${SITE.email}`}>
            {SITE.email}
          </a>

          <dl className="contact__details">
            <div>
              <dt className="meta">Based in</dt>
              <dd>{SITE.location}, Germany</dd>
            </div>
            <div>
              <dt className="meta">Available for</dt>
              <dd>Editorial, commercial &amp; print</dd>
            </div>
            {SITE.instagram && (
              <div>
                <dt className="meta">Follow</dt>
                <dd>
                  <a href={SITE.instagram} target="_blank" rel="noreferrer">
                    Instagram
                  </a>
                </dd>
              </div>
            )}
          </dl>
        </div>

        <Reveal className="contact__image" direction="left">
          <Photo
            project={berlin.slug}
            img={berlin.images.find((i) => i.file === "berlin (28).webp") || berlin.cover}
            alt=""
            sizes="(max-width: 760px) 100vw, 50vw"
          />
        </Reveal>
      </section>
    </Page>
  );
}
