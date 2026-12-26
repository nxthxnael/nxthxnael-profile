import { createHash } from "node:crypto";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

const redis = (() => {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;
  return new Redis({ url, token });
})();

/**
 * The client IP used as the rate-limit key. Vercel sets x-real-ip on every
 * request; on any other host this header is client-controlled, so a caller
 * could dodge the limits. Revisit this function before moving hosts.
 */
export function getClientIp(headers: { get(name: string): string | null }) {
  return headers.get("x-real-ip") ?? "unknown";
}

if (!redis) {
  console.warn(
    "UPSTASH_REDIS_REST_URL/UPSTASH_REDIS_REST_TOKEN not set — checkout and " +
      "webhook rate limiting and replay protection are disabled (failing open), " +
      "and client sign-in is refused (failing closed).",
  );
}

const checkoutLimiter = redis
  ? new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(10, "60 s"),
      prefix: "ratelimit:checkout",
    })
  : null;

const webhookLimiter = redis
  ? new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(30, "60 s"),
      prefix: "ratelimit:webhook",
    })
  : null;

const contactLimiter = redis
  ? new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(5, "600 s"),
      prefix: "ratelimit:contact",
    })
  : null;

const signInLimiter = redis
  ? new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(5, "600 s"),
      prefix: "ratelimit:sign-in",
    })
  : null;

// Per address too, so requests spread over many IPs cannot flood one inbox; at
// worst a flood pauses that address's links for ten minutes.
const signInEmailLimiter = redis
  ? new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(5, "600 s"),
      prefix: "ratelimit:sign-in-email",
    })
  : null;

/** Fails open (allows the request) if Upstash isn't configured or errors. */
async function checkLimit(limiter: Ratelimit | null, ip: string) {
  if (!limiter) return true;

  try {
    const { success } = await limiter.limit(ip);
    return success;
  } catch (error) {
    console.error("Rate limiter unavailable, allowing request", error);
    return true;
  }
}

export const checkCheckoutRateLimit = (ip: string) =>
  checkLimit(checkoutLimiter, ip);

export const checkWebhookRateLimit = (ip: string) =>
  checkLimit(webhookLimiter, ip);

export const checkContactRateLimit = (ip: string) =>
  checkLimit(contactLimiter, ip);

/**
 * Fails closed: "unavailable" when Upstash is missing or errors, so sign-in
 * emails are never sent without a cap, and an outage isn't blamed on the client.
 */
export async function checkSignInRateLimit(
  ip: string,
  email: string,
): Promise<"ok" | "limited" | "unavailable"> {
  if (!signInLimiter || !signInEmailLimiter) return "unavailable";

  try {
    // Hashed, so Redis never holds the address itself.
    const emailKey = createHash("sha256").update(email).digest("hex");
    const [byIp, byEmail] = await Promise.all([
      signInLimiter.limit(ip),
      signInEmailLimiter.limit(emailKey),
    ]);
    return byIp.success && byEmail.success ? "ok" : "limited";
  } catch (error) {
    console.error("Rate limiter unavailable, refusing sign-in", error);
    return "unavailable";
  }
}

// Comfortably longer than Paystack's longest documented retry window
// (72 hours for live-mode webhooks), so genuine retries are deduped too.
const WEBHOOK_SEEN_TTL_SECONDS = 60 * 60 * 24 * 7;

// shortcut: per-instance memory only, so a replay can still slip through on a
// cold instance while Redis is down; upgrade if that ever shows up in Discord.
const seenWhileRedisDown = new Set<string>();

/**
 * Fails open (treats as "not a duplicate") if Upstash isn't configured. If it
 * errors, the first delivery goes through and repeats are caught in memory.
 */
export async function isDuplicateWebhookReference(
  reference: string,
): Promise<boolean> {
  if (!redis) return false;

  try {
    const result = await redis.set(`webhook-seen:${reference}`, "1", {
      nx: true,
      ex: WEBHOOK_SEEN_TTL_SECONDS,
    });

    return result === null;
  } catch (error) {
    console.error("Webhook dedupe unavailable, using in-memory check", error);
    if (seenWhileRedisDown.has(reference)) return true;
    if (seenWhileRedisDown.size >= 1000) seenWhileRedisDown.clear();
    seenWhileRedisDown.add(reference);
    return false;
  }
}

/** Lets Paystack's retry of a failed delivery through the dedupe check. */
export async function forgetWebhookReference(reference: string) {
  seenWhileRedisDown.delete(reference);
  if (!redis) return;

  try {
    await redis.del(`webhook-seen:${reference}`);
  } catch (error) {
    console.error("Failed to clear webhook reference", error);
  }
}
