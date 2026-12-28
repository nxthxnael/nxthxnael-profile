import { createHash } from "node:crypto";

type Email = {
  from: string;
  to: string;
  reply_to: string;
  subject: string;
  text: string;
  html?: string;
};

/**
 * Sends one email through Resend, and throws if it isn't accepted. A repeat with
 * the same `idempotencyKey` within a day is not sent twice.
 */
export async function sendEmail(email: Email, idempotencyKey: string) {
  const key = process.env.RESEND_API_KEY;
  if (!key) throw new Error("RESEND_API_KEY is not set");

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    signal: AbortSignal.timeout(10_000),
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      "Idempotency-Key": createHash("sha256").update(idempotencyKey).digest("hex"),
    },
    body: JSON.stringify({ ...email, to: [email.to] }),
  });
  if (!response.ok) throw new Error(`Resend returned ${response.status}`);
}
