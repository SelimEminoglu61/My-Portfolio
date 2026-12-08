import { Buffer } from "node:buffer";
import process from "node:process";
import nodemailer from "nodemailer";

const recipient = "selim.eminoglu.9257@gmail.com";
const maxBodySize = 4096;
const emailPattern = /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i;

function sendJson(response, status, data) {
  response.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
  });
  response.end(JSON.stringify(data));
}

async function readBody(request) {
  if (request.body !== undefined) {
    return typeof request.body === "string" ? JSON.parse(request.body) : request.body;
  }

  const chunks = [];
  let size = 0;
  for await (const chunk of request) {
    size += chunk.length;
    if (size > maxBodySize) throw new Error("Request body is too large");
    chunks.push(chunk);
  }
  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}

export function createThundermanHandler(env, createTransport = nodemailer.createTransport) {
  return async function handleThundermanRequest(request, response) {
    if (request.method !== "POST") {
      response.setHeader("Allow", "POST");
      return sendJson(response, 405, { error: "method_not_allowed" });
    }

    if (Number(request.headers["content-length"]) > maxBodySize) {
      return sendJson(response, 413, { error: "request_too_large" });
    }

    let body;
    try {
      body = await readBody(request);
    } catch {
      return sendJson(response, 400, { error: "invalid_request" });
    }

    const email = typeof body?.email === "string" ? body.email.trim() : "";
    if (email.length > 254 || !emailPattern.test(email)) {
      return sendJson(response, 400, { error: "invalid_email" });
    }

    const message = typeof body.message === "string" ? body.message.trim() : "";
    if (message.length > 500) {
      return sendJson(response, 400, { error: "message_too_long" });
    }

    const { EMAIL_USER: user, EMAIL_PASS: pass } = env;
    if (!user || !pass) {
      return sendJson(response, 503, { error: "mail_unavailable" });
    }

    try {
      const transporter = createTransport({
        service: "Gmail",
        auth: { user, pass },
        connectionTimeout: 8000,
        greetingTimeout: 8000,
        socketTimeout: 10000,
        disableFileAccess: true,
        disableUrlAccess: true,
      });
      const result = await transporter.sendMail({
        from: user,
        to: recipient,
        replyTo: email,
        subject: "Thunderman kitap isteği",
        text: [
          "Thunderman romanını okumak isteyen bir okur istek gönderdi.",
          `E-posta: ${email}`,
          ...(message ? [`Okurun mesajı:\n${message}`] : []),
          "Bu mesaja yanıt vererek kitabı gönderebilirsin.",
        ].join("\n\n"),
      });

      if (!result.accepted.includes(recipient)) {
        return sendJson(response, 502, { error: "mail_unavailable" });
      }
      return sendJson(response, 202, { ok: true });
    } catch (error) {
      console.error("Thunderman request email failed:", error.code ?? error.name);
      return sendJson(response, 502, { error: "mail_unavailable" });
    }
  };
}

export default createThundermanHandler(process.env);
