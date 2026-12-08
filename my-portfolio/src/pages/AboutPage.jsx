import { lazy, Suspense } from "react";

import Header from "../components/Header/Header";
import AboutSect from "../components/AboutSection/AboutSect";

const Footer = lazy(() => import("../components/Footer/Footer"));

import "../assets/css/style.css";
function AboutPage() {
  return (
    <div className="background">
      <Header />
      <AboutSect />
      <Suspense fallback={<div className="fallback">Loading...</div>}>
        <Footer />
      </Suspense>
    </div>
  );
}

export default AboutPage;
