import { createHash } from "node:crypto";

export const confirmationLifetime = 15 * 60;

const reserveMessage = `
for i = 1, 3 do
  local count = tonumber(redis.call("GET", KEYS[i]) or "0")
  if count >= tonumber(ARGV[i]) then return 0 end
end
for i = 1, 3 do
  local count = redis.call("INCR", KEYS[i])
  if count == 1 then redis.call("EXPIRE", KEYS[i], ARGV[i + 3]) end
end
redis.call("SET", KEYS[4], ARGV[7], "EX", ARGV[8])
return 1
`;

function digest(value) {
  return createHash("sha256").update(value).digest("hex");
}

export function createContactStore(env, fetchRedis = fetch) {
  const [url, token] = env.UPSTASH_REDIS_REST_URL && env.UPSTASH_REDIS_REST_TOKEN
    ? [env.UPSTASH_REDIS_REST_URL, env.UPSTASH_REDIS_REST_TOKEN]
    : [env.KV_REST_API_URL, env.KV_REST_API_TOKEN];
  if (!url?.startsWith("https://") || !token) return null;

  const stage = env.VERCEL_ENV ?? "development";
  const prefix = `portfolio:{contact:${stage}}`;
  const pendingKey = (confirmation) => `${prefix}:pending:${digest(confirmation)}`;

  async function command(name, ...args) {
    const response = await fetchRedis(url, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify([name, ...args]),
      redirect: "error",
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) throw new Error("Contact store is unavailable.");

    const payload = await response.json();
    if (payload.error || !Object.hasOwn(payload, "result")) {
      throw new Error("Contact store command failed.");
    }
    return payload.result;
  }

  return {
    async save(confirmation, message, clientIp) {
      // Gmail dots and + tags share one rate limit. Delivery keeps the original address.
      const mailbox = message.email.toLowerCase().split(/[+@]/, 1)[0].replaceAll(".", "");
      const reserved = await command(
        "EVAL", reserveMessage, 4,
        `${prefix}:mailbox:${digest(mailbox)}`, `${prefix}:ip:${digest(clientIp)}`,
        `${prefix}:daily`, pendingKey(confirmation),
        3, 8, 50, confirmationLifetime, confirmationLifetime, 86400,
        JSON.stringify(message), confirmationLifetime
      );
      return reserved === 1;
    },
    async take(confirmation) {
      const saved = await command("GETDEL", pendingKey(confirmation));
      return saved === null ? null : JSON.parse(saved);
    },
    async discard(confirmation) {
      await command("DEL", pendingKey(confirmation));
    },
  };
}
