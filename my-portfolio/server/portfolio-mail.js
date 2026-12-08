import nodemailer from "nodemailer";

export const portfolioRecipient = "selim.eminoglu.9257@gmail.com";

export function createPortfolioMailer(env, createTransport = nodemailer.createTransport) {
  const { EMAIL_USER: user, EMAIL_PASS: pass } = env;
  if (!user || !pass) return null;

  return async function sendMail({ to, replyTo, subject, text }) {
    const transporter = createTransport({
      service: "Gmail",
      auth: { user, pass },
      connectionTimeout: 8000,
      greetingTimeout: 8000,
      socketTimeout: 10000,
      disableFileAccess: true,
      disableUrlAccess: true,
    });
    const result = await transporter.sendMail({ from: user, to, replyTo, subject, text });
    if (!result.accepted?.some((address) => address.toLowerCase() === to.toLowerCase())) {
      throw new Error("SMTP did not accept the recipient.");
    }
  };
}
