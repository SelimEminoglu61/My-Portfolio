import assert from "node:assert/strict";
import { once } from "node:events";
import { createServer } from "node:http";
import { test } from "node:test";
import { createContactHandler } from "../api/contact-message.js";
import { confirmationLifetime, createContactStore } from "../server/contact-store.js";
import { createPortfolioMailer, portfolioRecipient } from "../server/portfolio-mail.js";

const sender = "portfolio.sender@gmail.com";
const visitor = "reader.name+portfolio@gmail.com";
const values = {
  action: "request",
  name: " Çağrı ",
  surname: "Örnek",
  email: visitor,
  message: " First line\nSecond line ",
};

async function setup(t, { failSubject, envOverride = {} } = {}) {
  const env = {
    EMAIL_USER: sender,
    EMAIL_PASS: "test-only",
    UPSTASH_REDIS_REST_URL: "https://redis.example.test",
    UPSTASH_REDIS_REST_TOKEN: "test-only",
    ...envOverride,
  };
  const messages = [];
  const records = new Map();
  let now = 0;
  function read(key) {
    const record = records.get(key);
    return record?.expiresAt > now ? record.value : null;
  }
  function write(key, value, ttl) {
    records.set(key, { value, expiresAt: now + ttl });
  }

  const store = createContactStore(env, async (_, options) => {
    const [command, ...args] = JSON.parse(options.body);
    let result;
    if (command === "EVAL") {
      const [, keyCount, mailboxKey, ipKey, dailyKey, pendingKey, ...values] = args;
      assert.equal(keyCount, 4);
      const keys = [mailboxKey, ipKey, dailyKey];
      const counts = keys.map((key) => read(key) ?? 0);
      result = counts.some((count, index) => count >= values[index]) ? 0 : 1;
      if (result) {
        keys.forEach((key, index) => {
          const expiresAt = counts[index] ? records.get(key).expiresAt : now + values[index + 3];
          records.set(key, { value: counts[index] + 1, expiresAt });
        });
        write(pendingKey, values[6], values[7]);
      }
    } else if (command === "GETDEL") {
      result = read(args[0]);
      records.delete(args[0]);
    } else if (command === "DEL") {
      result = Number(records.delete(args[0]));
    } else {
      assert.fail(`Unexpected Redis command: ${command}`);
    }
    return Response.json({ result });
  });

  const sendMail = createPortfolioMailer(env, () => ({
    async sendMail(mail) {
      messages.push(mail);
      return { accepted: mail.subject === failSubject ? [] : [mail.to] };
    },
  }));
  const server = createServer(createContactHandler(env, { store, sendMail }));
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  t.after(() => {
    server.close();
    server.closeAllConnections();
  });
  const url = `http://127.0.0.1:${server.address().port}/api/contact-message`;
  function send(body) {
    return fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
  }
  function token() {
    return messages[0].text.match(/#verify=([A-Za-z0-9_-]{43})/)?.[1];
  }
  return { send, url, messages, token, advance: (seconds) => { now += seconds; } };
}

test("delivers only to the visitor before confirmation and forwards exactly once", async (t) => {
  const { send, messages, token } = await setup(t);
  assert.equal((await send(values)).status, 202);
  assert.equal(messages.length, 1);
  assert.equal(messages[0].to, visitor);
  assert.ok(!messages[0].text.includes("First line"));
  assert.ok(token());

  const confirmation = { action: "confirm", token: token() };
  const results = await Promise.all([send(confirmation), send(confirmation)]);
  assert.deepEqual(results.map(({ status }) => status).sort(), [200, 410]);
  assert.equal(messages.length, 2);
  assert.equal(messages[1].from, sender);
  assert.equal(messages[1].to, portfolioRecipient);
  assert.equal(messages[1].replyTo, visitor);
  assert.match(messages[1].text, /Çağrı Örnek.*\n.*\n\nFirst line\nSecond line/);
});

test("rejects invalid fields and does not send an email for an invalid request", async (t) => {
  const { send, url, messages } = await setup(t);
  const invalid = await send({ ...values, name: " ", surname: 123, email: "reader@gmail.com.example", message: "x".repeat(1501) });
  assert.equal(invalid.status, 422);
  assert.deepEqual(Object.keys((await invalid.json()).fields).sort(), ["email", "message", "name", "surname"]);
  assert.equal((await send({ ...values, email: "reader..name@gmail.com" })).status, 422);
  assert.equal((await send({ ...values, message: " " })).status, 422);
  assert.equal((await fetch(url)).status, 405);
  assert.equal((await fetch(url, { method: "POST", body: "not JSON" })).status, 415);
  assert.equal((await send({ action: "confirm", token: "not-a-token" })).status, 400);
  assert.equal(messages.length, 0);
});

test("expires unused tokens and applies a shared limit to Gmail aliases", async (t) => {
  const { send, messages, token, advance } = await setup(t);
  for (const email of [visitor, "readername@gmail.com", "Reader.Name+other@GMAIL.COM"]) {
    assert.equal((await send({ ...values, email })).status, 202);
  }
  assert.equal((await send({ ...values, email: "reader.name+fourth@gmail.com" })).status, 429);
  advance(confirmationLifetime + 1);
  assert.equal((await send({ action: "confirm", token: token() })).status, 410);
  assert.equal(messages.length, 3);
});

test("discards an unusable verification link when SMTP rejects it", async (t) => {
  const { send, messages, token } = await setup(t, { failSubject: "Confirm your portfolio contact message" });
  assert.equal((await send(values)).status, 502);
  assert.equal((await send({ action: "confirm", token: token() })).status, 410);
  assert.equal(messages.length, 1);
});

test("reports a delivery failure without forwarding again on a double click", async (t) => {
  const { send, messages, token } = await setup(t, { failSubject: "Portfolio contact message" });
  assert.equal((await send(values)).status, 202);
  const confirmation = { action: "confirm", token: token() };
  assert.equal((await send(confirmation)).status, 502);
  assert.equal((await send(confirmation)).status, 410);
  assert.equal(messages.length, 2);
});

test("fails closed when Redis settings are missing", async (t) => {
  const { send, messages } = await setup(t, { envOverride: { UPSTASH_REDIS_REST_TOKEN: undefined } });
  assert.equal((await send(values)).status, 503);
  assert.equal(messages.length, 0);
});

test("accepts Marketplace Redis settings and uses the Vercel preview URL for the link", async (t) => {
  const { send, messages } = await setup(t, { envOverride: {
    UPSTASH_REDIS_REST_URL: undefined,
    UPSTASH_REDIS_REST_TOKEN: undefined,
    KV_REST_API_URL: "https://redis.example.test",
    KV_REST_API_TOKEN: "test-only",
    VERCEL_ENV: "preview",
    VERCEL_URL: "portfolio-preview.vercel.app",
  } });
  assert.equal((await send(values)).status, 202);
  assert.match(messages[0].text, /https:\/\/portfolio-preview\.vercel\.app\/contact#verify=/);
});
