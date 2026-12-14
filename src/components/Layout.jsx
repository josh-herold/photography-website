import { useEffect } from "react";
import { initSmoothScroll, scrollToTop } from "../lib/smoothScroll.js";
import { useLocation } from "react-router-dom";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import BackToTop from "./BackToTop.jsx";

export default function Layout({ children }) {
  const { pathname } = useLocation();

  useEffect(() => {
    initSmoothScroll();
  }, []);

  useEffect(() => {
    scrollToTop();
  }, [pathname]);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <BackToTop />
    </>
  );
}
