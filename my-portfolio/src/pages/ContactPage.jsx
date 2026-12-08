import { lazy, Suspense } from "react";

import ContactSect from "../components/ContactSection/ContactSect";
import Header from "../components/Header/Header";

const Footer = lazy(() => import("../components/Footer/Footer"));

import "../assets/css/style.css";
function ContactPage() {
  return (
    <div className="background contact-page">
      <Header />
      <ContactSect />
      <footer className="contact-page-footer">
        <Suspense fallback={<div className="fallback">Loading...</div>}>
          <Footer />
        </Suspense>
      </footer>
    </div>
  );
}

export default ContactPage;
