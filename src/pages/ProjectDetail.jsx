import { Fragment, useCallback, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Page from "../components/Page.jsx";
import Photo from "../components/Photo.jsx";
import Reveal from "../components/Reveal.jsx";
import Lightbox from "../components/Lightbox.jsx";
import { getNextProject, getProject } from "../data/projects.js";
import NotFound from "./NotFound.jsx";
import "./ProjectDetail.css";

// Wechselnde Platzierungen im 12er-Raster, damit die Bildfolge lebendig wirkt.
const LANDSCAPE = ["1 / span 12", "1 / span 8", "4 / span 9", "2 / span 10", "5 / span 8", "1 / span 9"];
const PORTRAIT = ["2 / span 5", "7 / span 5", "4 / span 5", "8 / span 4"];

// Bild fährt von der Seite ein, auf der es steht (Mitte links -> von links)
function fromSide(column) {
  const [start, span] = column.match(/\d+/g).map(Number);
  return start + span / 2 <= 7 ? "right" : "left";
}

function layout(images) {
  let l = 0;
  let p = 0;
  return images.map((img) => {
    const portrait = img.h > img.w * 1.05;
    return portrait ? PORTRAIT[p++ % PORTRAIT.length] : LANDSCAPE[l++ % LANDSCAPE.length];
  });
}

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = getProject(slug);
  const [open, setOpen] = useState(null);
  const close = useCallback(() => setOpen(null), []);
  const columns = useMemo(() => (project ? layout(project.images) : []), [project]);

  if (!project) return <NotFound />;
  const next = getNextProject(slug);
  const meta = [project.place, project.year].filter(Boolean).join(", ");

  return (
    <Page title={project.title}>
      <header className="page-intro site-shell">
        <h1 className="display">{project.title}</h1>
        <div className="page-intro__text">
          <p className="meta">
            {meta} · {project.images.length} photographs
          </p>
          <p className="lede">{project.intro}</p>
        </div>
      </header>

      <div className="series editorial-grid site-shell">
        {project.images.map((img, i) => (
          <Fragment key={img.file}>
            <Reveal className="series__item" style={{ gridColumn: columns[i] }} direction={fromSide(columns[i])}>
              <button
                type="button"
                className="series__button"
                onClick={() => setOpen(i)}
                aria-label={`Open image ${i + 1} of ${project.images.length}`}
              >
                <Photo
                  project={project.slug}
                  img={img}
                  alt=""
                  sizes="(max-width: 760px) 100vw, 75vw"
                />
              </button>
            </Reveal>
            {project.notes?.[i + 1] && (
              <Reveal className="series__note">
                <p className="lede">{project.notes[i + 1]}</p>
              </Reveal>
            )}
          </Fragment>
        ))}
      </div>

      {next && next.slug !== project.slug && (
        <nav className="next-project site-shell" aria-label="Next project">
          <p className="meta">Next project</p>
          <Link to={`/projects/${next.slug}`} className="next-project__link">
            <span className="display display--md">{next.title}</span>
            <span className="next-project__arrow" aria-hidden="true">
              →
            </span>
          </Link>
        </nav>
      )}

      <Lightbox
        project={project.slug}
        images={project.images}
        index={open}
        onChange={setOpen}
        onClose={close}
        title={project.title}
      />
    </Page>
  );
}
