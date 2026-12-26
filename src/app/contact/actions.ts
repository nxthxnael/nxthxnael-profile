"use server";

import { createHash } from "node:crypto";
import { headers } from "next/headers";
import { contactEmail, enquiryTopics } from "@/content/contact";
import { checkContactRateLimit, getClientIp } from "@/lib/rate-limit";

export type ContactState = {
  status: "idle" | "sent" | "error";
  error?: string;
  /** When the answer came back, so two identical failures still count as two. */
  at?: number;
  /** What was typed, so a failed send never costs the visitor their message. */
  values?: { name: string; email: string; topic: string; message: string };
};

const LIMITS = { name: 100, email: 254, message: 5000 };

/** Emails the enquiry to my inbox, with the visitor as the reply-to address. */
export async function sendMessage(
  _previous: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const read = (field: string) => String(formData.get(field) ?? "").trim();
  const values = {
    // One line only, since it goes into the subject.
    name: read("name").replace(/\s+/g, " "),
    email: read("email"),
    topic: read("topic"),
    message: read("message"),
  };
  const fail = (error: string): ContactState => ({
    status: "error",
    error,
    at: Date.now(),
    values,
  });

  // People never see this field, so only bots fill it in. Let them think it worked.
  if (read("website")) return { status: "sent" };

  const topic = enquiryTopics.find(({ id }) => id === values.topic);
  if (!values.name || !values.message || !topic) {
    return fail("Please fill in your name, what you need and a message.");
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    return fail("That email address doesn't look right. Please check it.");
  }
  if (
    values.name.length > LIMITS.name ||
    values.email.length > LIMITS.email ||
    values.message.length > LIMITS.message
  ) {
    return fail(
      `Please keep your message under ${LIMITS.message.toLocaleString("en")} characters.`,
    );
  }

  if (!(await checkContactRateLimit(getClientIp(await headers())))) {
    return fail(
      "That's a lot of messages in a short time. Please wait ten minutes and try again.",
    );
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      signal: AbortSignal.timeout(10_000),
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
        // A retry after a lost reply must not email me the same message twice.
        "Idempotency-Key": createHash("sha256")
          .update(JSON.stringify(values))
          .digest("hex"),
      },
      body: JSON.stringify({
        from: "nxthxnael.dev <website@nxthxnael.dev>",
        to: [contactEmail],
        reply_to: values.email,
        subject: `${topic.label}: ${values.name}`,
        text: `${values.message}\n\n${values.name}\n${values.email}`,
      }),
    });
    if (!response.ok) throw new Error(`Resend returned ${response.status}`);
  } catch (error) {
    // No name, email or message here: keep visitors' details out of the logs.
    console.error("Contact form message was not sent", error);
    return fail(
      `Your message didn't send. Please try again, or email me at ${contactEmail}.`,
    );
  }

  return { status: "sent" };
}
