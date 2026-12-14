import { Link } from "react-router-dom";
import Page from "../components/Page.jsx";
import Photo from "../components/Photo.jsx";
import Reveal from "../components/Reveal.jsx";
import AnimatedText from "../components/AnimatedText.jsx";
import TextLink from "../components/TextLink.jsx";
import { getProject } from "../data/projects.js";
import { SITE } from "../data/site.js";
import "./Home.css";

export default function Home() {
  const featured = getProject(SITE.featuredProject);
  const teaser = SITE.homeProjects
    .map(({ slug, file }) => {
      const p = getProject(slug);
      if (!p) return null;
      const img = (file && p.images.find((i) => i.file === file)) || p.cover;
      return { ...p, cover: img };
    })
    .filter(Boolean);

  return (
    <Page className="home">
      {/* ---------- Hero ---------- */}
      <section className="hero">
        <div className="hero__text">
          <AnimatedText as="h1" className="display" text={"Moments\nin time."} delay={0.3} />
          <hr className="rule rule--short" />
          <p className="eyebrow">{SITE.categories.join("  /  ")}</p>
        </div>

        <div className="hero__image">
          <img
            src={SITE.hero.src}
            width={SITE.hero.w}
            height={SITE.hero.h}
            alt={SITE.hero.alt}
            loading="lazy"
            decoding="async"
          />
        </div>

        <a href="#work" className="hero__scroll eyebrow">
          Scroll
          <span aria-hidden="true" />
        </a>
      </section>

      {/* ---------- Projekte ---------- */}
      <section id="work" className="home-projects site-shell">
        <div className="home-projects__intro">
          <AnimatedText className="display display--md" text="Projects." />
          <Reveal className="home-projects__intro-text" delay={0.2}>
            <p className="lede">Curated photo series from around the world.</p>
            <hr className="rule rule--short" />
            <TextLink to="/projects">View all</TextLink>
          </Reveal>
        </div>

        <div className="home-projects__grid">
          {teaser.map((p, i) => (
            <div
              key={p.slug}
              className={`home-projects__item home-projects__item--${i + 1} ${p.cover.h > p.cover.w ? "is-portrait" : ""}`}
              style={{ "--ratio": p.cover.w / p.cover.h }}
            >
              <Reveal delay={0.6} direction={i % 2 ? "left" : "right"} duration={1.8}>
                <Link to={`/projects/${p.slug}`} className="project-card">
                  <Photo
                    project={p.slug}
                    img={p.cover}
                    alt=""
                    sizes="(max-width: 760px) 100vw, 55vw"
                  />
                  <span className="caption">
                    <span>
                      <span className="caption__index">{String(i + 1).padStart(2, "0")}</span>
                      {p.title}
                    </span>
                    <span>{p.place}</span>
                  </span>
                </Link>
              </Reveal>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- Feature ---------- */}
      <section className="home-feature site-shell">
        <Reveal className="home-feature__text" direction="right">
          <p className="meta">Featured series</p>
          <h2 className="heading">{featured.title}</h2>
          <p className="lede">{featured.tagline}</p>
          <hr className="rule rule--short" />
          <TextLink to={`/projects/${featured.slug}`}>View series</TextLink>
        </Reveal>
        <Reveal className="home-feature__image" direction="left" duration={1.8} delay={0.6}>
          <Link to={`/projects/${featured.slug}`} tabIndex={-1} aria-hidden="true">
            <Photo
              project={featured.slug}
              img={featured.cover}
              alt=""
              sizes="(max-width: 760px) 100vw, 65vw"
            />
          </Link>
        </Reveal>
      </section>

      {/* ---------- About & Kontakt ---------- */}
      <section className="home-closing site-shell">
        <Reveal className="home-closing__block">
          <h2 className="heading">About.</h2>
          <p className="lede">A photographer based in {SITE.location}.</p>
          <hr className="rule rule--short" />
          <TextLink to="/about">Learn more</TextLink>
        </Reveal>
        <Reveal className="home-closing__block" delay={0.1}>
          <h2 className="heading">Contact.</h2>
          <p className="lede">Let’s talk about your next project.</p>
          <hr className="rule rule--short" />
          <TextLink href={`mailto:${SITE.email}`}>Email me</TextLink>
        </Reveal>
      </section>
    </Page>
  );
}
