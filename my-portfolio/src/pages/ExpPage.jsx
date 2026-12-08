import { lazy, Suspense } from "react";

import Header from "../components/Header/Header";
import ExperienceSect from "../components/ExperienceSection/ExperienceSect";

const Footer = lazy(() => import("../components/Footer/Footer"));

import "../assets/css/style.css";
function ExpPage() {
  return (
    <div className="background">
      <Header />
      <ExperienceSect />
      <Suspense fallback={<div className="fallback">Loading...</div>}>
        <Footer />
      </Suspense>
    </div>
  );
}

export default ExpPage;
