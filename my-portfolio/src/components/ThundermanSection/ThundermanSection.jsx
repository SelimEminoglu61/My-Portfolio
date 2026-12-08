import { useState } from "react";
import { getDriveTrailer } from "./driveTrailer";
import "./styleThundermanSection.css";

const trailerCover = "/thunderman/fragman-kapagi.jpg";
const defaultTrailerUrl = "https://drive.google.com/file/d/1f21x1FIa1iTjcmZ5v5bPyWtiUlcBsA8e/view";
const driveTrailer = getDriveTrailer(import.meta.env.VITE_THUNDERMAN_DRIVE_URL)
  ?? getDriveTrailer(defaultTrailerUrl);

function ThundermanTrailer() {
  const [showPlayer, setShowPlayer] = useState(false);

  return (
    <div>
      {showPlayer ? (
        <iframe
          className="thunderman-trailer"
          src={driveTrailer.preview}
          title="Thunderman resmî fragmanı"
          allowFullScreen
        />
      ) : (
        <button className="thunderman-trailer thunderman-trailer-button" type="button" onClick={() => setShowPlayer(true)}>
          <img src={trailerCover} alt="" loading="lazy" />
          <span>Fragmanı izle</span>
        </button>
      )}
      <a className="thunderman-drive-link" href={driveTrailer.view} target="_blank" rel="noreferrer">
        Fragmanı Drive’da aç
      </a>
    </div>
  );
}

function ThundermanSection() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("idle");

  async function sendRequest(event) {
    event.preventDefault();
    if (status === "sending") return;
    setStatus("sending");

    try {
      const response = await fetch("/api/thunderman-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), message: message.trim() }),
      });
      const result = await response.json();
      if (!response.ok || result?.ok !== true) throw new Error("Request not accepted");

      setStatus("sent");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="container thunderman-section" lang="tr" aria-labelledby="thunderman-heading">
      <div className="thunderman-panel">
        <div className="midTitleDiv">
          <h3 id="thunderman-heading">Thunderman</h3>
        </div>

        <div className="thunderman-content">
          <ThundermanTrailer />

          <form className="thunderman-request" onSubmit={sendRequest} aria-labelledby="thunderman-request-heading">
            <h4 id="thunderman-request-heading">Kitabı iste</h4>
            <p>Thunderman romanını okumak istersen e-posta adresini bırak. Kitabı sana e-postayla göndereceğim.</p>

            <label htmlFor="thunderman-email">E-posta adresin</label>
            <input
              id="thunderman-email"
              type="email"
              name="email"
              autoComplete="email"
              maxLength={254}
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              disabled={status === "sending"}
            />

            <label htmlFor="thunderman-message">Mesajın <span>(isteğe bağlı)</span></label>
            <textarea
              id="thunderman-message"
              name="message"
              rows={3}
              maxLength={500}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              disabled={status === "sending"}
            />

            <button type="submit" disabled={status === "sending"}>
              {status === "sending" ? "Gönderiliyor…" : "İsteği gönder"}
            </button>

            {status === "sent" && <p role="status">Kitap isteğin gönderildi.</p>}
            {status === "error" && (
              <p role="alert">İsteğin gönderilemedi. Yazdıkların duruyor. Lütfen tekrar dene.</p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

export default ThundermanSection;
