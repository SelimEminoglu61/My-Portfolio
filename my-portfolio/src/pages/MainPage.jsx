import { lazy, Suspense } from "react";

import Header from "../components/Header/Header";
import BottomArrow from "../components/BottomArrow/BottomArrow";
import TitleSect from "../components/TitleSection/TitleSect";
import ThundermanSection from "../components/ThundermanSection/ThundermanSection";

const ShortInfo = lazy(() =>
  import("../components/ShortInfoSection/ShortInfoSection")
);
const Footer = lazy(() => import("../components/Footer/Footer"));

import "../assets/css/style.css";

function MainPage() {
  return (
    <div className="background">
      {" "}
      <Header /> <TitleSect /> <BottomArrow />
      <Suspense fallback={<div className="fallback">Loading...</div>}>
        <ShortInfo />
      </Suspense>
      <ThundermanSection />
      <BottomArrow />
      <Suspense fallback={<div className="fallback">Loading...</div>}>
        <Footer />
      </Suspense>
    </div>
  );
}

export default MainPage;
