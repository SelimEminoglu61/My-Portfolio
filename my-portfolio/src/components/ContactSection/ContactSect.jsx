import { useLocation } from "react-router-dom";
import Form from "../../views/Form/Form";
import ContactConfirmation from "../../views/Form/ContactConfirmation";
import "../../assets/css/profile-page.css";
import "./styleContactSect.css";

function ContactSect() {
  const { hash } = useLocation();
  const isConfirmation = new URLSearchParams(hash.slice(1)).has("verify");

  return (
    <main className="profile-page" id="contact" aria-labelledby="contact-title">
      <div className="profile-intro">
        <div>
          <h2 id="contact-title">Contact Me</h2>
          <p>Get in touch about frontend roles, projects, or collaboration.</p>
        </div>
      </div>
      <div className="contact-content">
        {isConfirmation ? <ContactConfirmation key={hash} /> : <Form />}
        <aside className="profile-card contact-links" aria-labelledby="contact-links-title">
          <h3 id="contact-links-title">Find me online</h3>
          <ul role="list">
            <li>
              <a href="https://www.linkedin.com/in/selim-eminoglu/" target="_blank" rel="noreferrer">
                <img src="/icons/linkedin_small.webp" width="22" height="22" alt="" />
                LinkedIn <span aria-hidden="true">↗</span>
              </a>
            </li>
            <li>
              <a href="https://github.com/SelimEminoglu61" target="_blank" rel="noreferrer">
                <img src="/icons/github_small.webp" width="22" height="22" alt="" />
                GitHub <span aria-hidden="true">↗</span>
              </a>
            </li>
          </ul>
        </aside>
      </div>
    </main>
  );
}

export default ContactSect;
