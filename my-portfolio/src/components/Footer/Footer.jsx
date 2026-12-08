import { useEffect, useState } from "react";
import "./styleFooter.css";

const socialLinks = [
  { label: "Instagram", url: "https://www.instagram.com/selimeminoglu/", icon: "instagram.webp" },
  { label: "X (Twitter)", url: "https://x.com/SelimEminolu3", icon: "twitter.webp" },
  { label: "Facebook", url: "https://www.facebook.com/selim.eminoglu.92?locale=tr_TR", icon: "facebook.webp" },
];

const professionalLinks = [
  { label: "GitHub", url: "https://github.com/SelimEminoglu61", icon: "github_small.webp" },
  { label: "LinkedIn", url: "https://www.linkedin.com/in/selim-eminoglu/", icon: "linkedin_small.webp" },
];

function Footer() {
  const [myNumber, setMyNumber] = useState("");

  useEffect(() => {
    const request = new AbortController();

    async function fetchNumber() {
      try {
        const response = await fetch("https://my-portfolio-fggu.onrender.com/api/contact", {
          signal: request.signal,
        });
        if (!response.ok) return;

        const number = (await response.text()).trim().replace(/[+"\s-]/g, "");
        if (/^[1-9]\d{6,14}$/.test(number)) setMyNumber(number);
      } catch {
        // Keep the other links available when the WhatsApp number cannot be loaded.
      }
    }

    fetchNumber();
    return () => request.abort();
  }, []);

  const groups = [
    { title: "Social Media", id: "footer-social-title", links: socialLinks },
    {
      title: "Professional",
      id: "footer-professional-title",
      links: myNumber
        ? [...professionalLinks, { label: "WhatsApp", url: `https://wa.me/${myNumber}`, icon: "whatsapp_small.webp" }]
        : professionalLinks,
    },
  ];

  return (
    <footer className="footerDiv">
      <div className="footer-content">
        <div className="footer-links">
          {groups.map(({ title, id, links }) => (
            <section aria-labelledby={id} key={id}>
              <h3 id={id}>{title}</h3>
              <ul role="list">
                {links.map(({ label, url, icon }) => (
                  <li key={label}>
                    <img src={`/icons/${icon}`} alt="" width="20" height="20" loading="lazy" />
                    <a href={url} target="_blank" rel="noreferrer">{label}</a>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <p className="footer-credit">
          Built by <strong>Selim Eminoğlu</strong>
        </p>
      </div>
    </footer>
  );
}

export default Footer;
