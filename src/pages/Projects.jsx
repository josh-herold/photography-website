import { Link } from "react-router-dom";
import Page from "../components/Page.jsx";
import Photo from "../components/Photo.jsx";
import Reveal from "../components/Reveal.jsx";
import TextLink from "../components/TextLink.jsx";
import { PROJECTS } from "../data/projects.js";
import "./Projects.css";

export default function Projects() {
  return (
    <Page title="Projects">
      <header className="page-intro site-shell">
        <h1 className="display">Projects.</h1>
        <div className="page-intro__text">
          <p className="lede">
            Curated photo series from around the world — street, people and culture.
          </p>
        </div>
      </header>

      <ol className="project-list site-shell">
        {PROJECTS.map((p, i) => (
          <li
            key={p.slug}
            className={`project-row project-row--${i % 2 ? "right" : "left"} ${p.cover.h > p.cover.w ? "is-portrait" : ""}`}
            style={{ "--ratio": p.cover.w / p.cover.h }}
          >
            <Reveal className="project-row__image" direction={i % 2 ? "left" : "right"}>
              <Link to={`/projects/${p.slug}`} tabIndex={-1} aria-hidden="true" className="project-card">
                <Photo
                  project={p.slug}
                  img={p.cover}
                  alt=""
                  sizes="(max-width: 760px) 100vw, 58vw"
                />
              </Link>
            </Reveal>
            <Reveal className="project-row__text" delay={0.1}>
              <p className="meta">
                {String(i + 1).padStart(2, "0")} — {[p.place, p.year].filter(Boolean).join(", ")}
              </p>
              <h2 className="heading">
                <Link to={`/projects/${p.slug}`}>{p.title}</Link>
              </h2>
              <p className="lede">{p.tagline}</p>
              <hr className="rule rule--short" />
              <TextLink to={`/projects/${p.slug}`}>
                View series <span className="visually-hidden">{p.title}</span>
              </TextLink>
              <p className="meta">{p.images.length} photographs</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </Page>
  );
}
