import { useEffect, useState } from "react";

import "./styleFooter.css";
import "../../assets/css/style.css";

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
        // Show the WhatsApp label until a valid configured number is available.
      }
    }

    fetchNumber();
    return () => request.abort();
  }, []);

  return (
    <div className="footerDiv">
      <div className="container">
        <div className="footerİnfoDiv">
          <div className="infoSection">
            <div className="socialMediaDiv">
              <h3>Social Media</h3>
              <ul>
                <li>
                  <img src="/icons/instagram.webp" alt="" loading="lazy" />
                  <a
                    href="https://www.instagram.com/selimeminoglu/"
                    target="_blank" rel="noreferrer"
                  >
                    İnstagram
                  </a>
                </li>
                <li>
                  <img src="/icons/twitter.webp" alt="" loading="lazy" />
                  <a href="https://x.com/SelimEminolu3" target="_blank" rel="noreferrer">
                    Twitter
                  </a>
                </li>
                <li>
                  <img src="/icons/facebook.webp" alt="" loading="lazy" />
                  <a
                    href="https://www.facebook.com/selim.eminoglu.92?locale=tr_TR"
                    target="_blank" rel="noreferrer"
                  >
                    Facebook
                  </a>
                </li>
              </ul>
            </div>
            <div className="businessDiv">
              <h3>Business</h3>
              <ul>
                <li>
                  <img src="/icons/github_small.webp" alt="" loading="lazy" />
                  <a href="https://github.com/SelimEminoglu61" target="_blank" rel="noreferrer">
                    Github
                  </a>
                </li>
                <li>
                  <img src="/icons/linkedin_small.webp" alt="" loading="lazy" />
                  <a
                    href="https://www.linkedin.com/in/selim-eminoglu/"
                    target="_blank" rel="noreferrer"
                  >
                    Linkedin
                  </a>
                </li>
                <li>
                  <img src="/icons/whatsapp_small.webp" alt="" loading="lazy" />
                  {myNumber ? (
                    <a href={`https://wa.me/${myNumber}`} target="_blank" rel="noreferrer">Whatsapp</a>
                  ) : (
                    <span>Whatsapp</span>
                  )}
                </li>
              </ul>
            </div>
          </div>
          <p className="madePersonText">
            This page made by <span>Selim Eminoğlu</span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Footer;
