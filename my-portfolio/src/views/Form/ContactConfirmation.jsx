import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { postContact } from "./contact-request.js";
import "./styleForm.css";

function ContactConfirmation() {
  const { hash } = useLocation();
  const token = new URLSearchParams(hash.slice(1)).get("verify") ?? "";
  const [result, setResult] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const validToken = /^[A-Za-z0-9_-]{43}$/.test(token);
  const canConfirm = validToken && !result?.ok && !["invalid_link", "delivery_failed"].includes(result?.error);

  async function confirmMessage() {
    if (isSubmitting || !canConfirm) return;
    setIsSubmitting(true);
    setResult(null);
    setResult(await postContact({ action: "confirm", token }));
    setIsSubmitting(false);
  }

  return (
    <section className="profile-card contact-confirmation" aria-labelledby="contact-confirmation-title">
      <h3 id="contact-confirmation-title">Confirm your message</h3>
      {canConfirm && <p>Confirm that you requested to send a message to Selim Eminoğlu.</p>}
      {canConfirm && (
        <button className="profile-cv contact-submit" type="button" onClick={confirmMessage} disabled={isSubmitting}>
          {isSubmitting ? "Sending message…" : "Confirm and send message"}
        </button>
      )}
      {result?.ok && <p className="contact-feedback" role="status">Thank you. Your message has been sent.</p>}
      {!validToken && <p className="contact-feedback contact-feedback-error" role="alert">This confirmation link is invalid.</p>}
      {result && !result.ok && (
        <p className="contact-feedback contact-feedback-error" role="alert">{result.message}</p>
      )}
      <Link className="contact-return" to="/contact" replace>Return to the contact form</Link>
    </section>
  );
}

export default ContactConfirmation;
