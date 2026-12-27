import assert from "node:assert/strict";
import { register } from "node:module";
import { after, beforeEach, mock, test } from "node:test";

process.env.RESEND_API_KEY = "re_unit";
delete process.env.UPSTASH_REDIS_REST_URL;
register("./alias-hooks.mjs", import.meta.url);
mock.module("next/headers", {
  namedExports: { headers: async () => new Headers() },
});
mock.method(console, "warn", () => {});
const logged = mock.method(console, "error", () => {});

// Fake Resend: records each email and answers with the status set by the test.
let sent: Record<string, unknown>[] = [];
let status = 200;
const realFetch = globalThis.fetch;
globalThis.fetch = (async (_url: string, init: RequestInit) => {
  sent.push(JSON.parse(String(init.body)));
  return new Response("{}", { status });
}) as typeof fetch;
after(() => {
  globalThis.fetch = realFetch;
});
beforeEach(() => {
  sent = [];
  status = 200;
});

const { sendMessage } = await import("../src/app/contact/actions.ts");

const good = {
  name: "Asha",
  email: "asha@example.com",
  topic: "website",
  message: "A site for my salon.",
};
function send(fields: Partial<typeof good> & { website?: string }) {
  const data = new FormData();
  for (const [key, value] of Object.entries({ ...good, ...fields }))
    data.set(key, value);
  return sendMessage({ status: "idle" }, data);
}

test("a message is emailed to me with the visitor as reply-to", async () => {
  assert.equal(
    (await send({ name: "Asha\r\nBcc: x@evil.test" })).status,
    "sent",
  );
  assert.deepEqual(sent[0].to, ["info@nxthxnael.dev"]);
  assert.equal(sent[0].reply_to, good.email);
  assert.equal(sent[0].subject, "A new website: Asha Bcc: x@evil.test");
});

test("bad input is refused before anything is sent", async () => {
  for (const fields of [
    { email: "nope" },
    { message: " " },
    { topic: "made-up" },
    { message: "x".repeat(5001) },
  ]) {
    assert.equal((await send(fields)).status, "error");
  }
  assert.equal(sent.length, 0);
});

test("a bot that fills the hidden field sends nothing", async () => {
  assert.equal((await send({ website: "https://spam.test" })).status, "sent");
  assert.equal(sent.length, 0);
});

test("a failed send keeps the message and logs no personal data", async () => {
  status = 500;
  const result = await send({});
  assert.equal(result.status, "error");
  assert.equal(result.values?.message, good.message);
  assert.doesNotMatch(
    JSON.stringify(logged.mock.calls.map((call) => String(call.arguments))),
    /asha|salon/i,
  );
});
