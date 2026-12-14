import Page from "../components/Page.jsx";
import TextLink from "../components/TextLink.jsx";
import "./Simple.css";

export default function NotFound() {
  return (
    <Page title="Not found">
      <section className="not-found site-shell">
        <h1 className="display">Lost.</h1>
        <p className="lede">This page doesn’t exist — or it has moved on.</p>
        <hr className="rule rule--short" />
        <TextLink to="/projects">See the projects</TextLink>
      </section>
    </Page>
  );
}
