import { Buffer } from "node:buffer";
import { randomBytes } from "node:crypto";
import process from "node:process";
import { contactSchema } from "../src/schema/index.js";
import { confirmationLifetime, createContactStore } from "../server/contact-store.js";
import { createPortfolioMailer, portfolioRecipient } from "../server/portfolio-mail.js";

const maxBodyBytes = 12 * 1024;
const productionOrigin = "https://selim-eminoglu-portfolio.vercel.app";
const tokenPattern = /^[A-Za-z0-9_-]{43}$/;

function sendJson(response, status, data) {
  response.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
  });
  response.end(JSON.stringify(data));
}

async function readJson(request) {
  if (request.body !== undefined) {
    return typeof request.body === "string" ? JSON.parse(request.body) : request.body;
  }

  const chunks = [];
  let bytes = 0;
  for await (const chunk of request) {
    bytes += chunk.length;
    if (bytes > maxBodyBytes) return null;
    chunks.push(chunk);
  }
  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}

export function createContactHandler(env, {
  store = createContactStore(env),
  sendMail = createPortfolioMailer(env),
  siteOrigin = env.VERCEL_ENV === "preview"
    ? (env.VERCEL_URL ? `https://${env.VERCEL_URL}` : null)
    : productionOrigin,
} = {}) {
  return async function handleContactMessage(request, response) {
    if (request.method !== "POST") {
      response.setHeader("Allow", "POST");
      return sendJson(response, 405, { error: "method_not_allowed" });
    }
    if (request.headers["sec-fetch-site"] === "cross-site") {
      return sendJson(response, 403, { error: "invalid_request" });
    }
    const contentType = request.headers["content-type"]?.split(";")[0].trim().toLowerCase();
    if (contentType !== "application/json") {
      return sendJson(response, 415, { error: "invalid_request" });
    }
    if (Number(request.headers["content-length"]) > maxBodyBytes) {
      return sendJson(response, 413, { error: "invalid_request" });
    }

    let body;
    try {
      body = await readJson(request);
    } catch {
      return sendJson(response, 400, { error: "invalid_request" });
    }
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return sendJson(response, 400, { error: "invalid_request" });
    }

    if (body.action === "confirm") {
      if (typeof body.token !== "string" || !tokenPattern.test(body.token)) {
        return sendJson(response, 400, { error: "invalid_link" });
      }
      if (!store || !sendMail) {
        return sendJson(response, 503, { error: "service_unavailable" });
      }
      let message;
      try {
        // Consume the token atomically before delivery, so concurrent clicks cannot send twice.
        message = await store.take(body.token);
      } catch (error) {
        console.error("Contact confirmation could not be read:", error.code ?? error.name);
        return sendJson(response, 503, { error: "service_unavailable" });
      }
      if (!message) return sendJson(response, 410, { error: "invalid_link" });

      try {
        await sendMail({
          to: portfolioRecipient,
          replyTo: message.email,
          subject: "Portfolio contact message",
          text: `Name: ${message.name} ${message.surname}\nEmail: ${message.email}\n\n${message.message}`,
        });
        return sendJson(response, 200, { ok: true });
      } catch (error) {
        console.error("Contact confirmation failed:", error.code ?? error.name);
        return sendJson(response, 502, { error: "delivery_failed" });
      }
    }

    if (body.action !== "request") {
      return sendJson(response, 400, { error: "invalid_request" });
    }

    let message;
    try {
      message = await contactSchema.validate(body, { abortEarly: false, stripUnknown: true });
    } catch (error) {
      const fields = {};
      for (const issue of error.inner ?? []) {
        fields[issue.path] ??= issue.message;
      }
      return sendJson(response, 422, { error: "invalid_fields", fields });
    }
    if (!store || !sendMail || !siteOrigin) {
      return sendJson(response, 503, { error: "service_unavailable" });
    }

    const confirmation = randomBytes(32).toString("base64url");
    const clientIp = env.VERCEL_ENV
      ? request.headers["x-forwarded-for"]?.split(",")[0]?.trim()
      : request.socket.remoteAddress;
    try {
      if (!await store.save(confirmation, message, clientIp || "unknown")) {
        return sendJson(response, 429, { error: "rate_limited" });
      }
    } catch (error) {
      console.error("Contact confirmation could not be stored:", error.code ?? error.name);
      return sendJson(response, 503, { error: "service_unavailable" });
    }

    try {
      const link = new URL(`/contact#verify=${confirmation}`, siteOrigin);
      await sendMail({
        to: message.email,
        subject: "Confirm your portfolio contact message",
        text: [
          "Someone entered this Gmail address on Selim Eminoğlu’s portfolio.",
          "To send the message to Selim, open this link and confirm it on the site:",
          link.href,
          `This link expires in ${confirmationLifetime / 60} minutes. If you did not fill out the form, ignore this email.`,
        ].join("\n\n"),
      });
      return sendJson(response, 202, { ok: true });
    } catch (error) {
      await store.discard(confirmation).catch(() => {});
      console.error("Contact confirmation email failed:", error.code ?? error.name);
      return sendJson(response, 502, { error: "verification_failed" });
    }
  };
}

export default createContactHandler(process.env);
