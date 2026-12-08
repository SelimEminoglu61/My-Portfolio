const errors = {
  invalid_fields: "Check the highlighted fields and try again.",
  rate_limited: "Too many verification requests. Please try again later.",
  verification_failed: "The verification email could not be sent. Your message is still here.",
  invalid_link: "This link has expired or has already been used. Start a new message to get another link.",
  delivery_failed: "The message could not be delivered. Start a new message and try again.",
  service_unavailable: "The form is temporarily unavailable. Please try again later.",
};

export async function postContact(payload) {
  try {
    const response = await fetch("/api/contact-message", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const result = await response.json();
    if (response.ok && result.ok === true) return { ok: true };

    return {
      ok: false,
      message: errors[result.error] ?? "The request could not be completed. Please try again.",
      fields: result.fields,
      error: result.error,
    };
  } catch {
    return { ok: false, message: "Could not reach the contact service. Please try again." };
  }
}
