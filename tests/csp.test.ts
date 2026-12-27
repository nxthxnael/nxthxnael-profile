import { test } from "node:test";
import assert from "node:assert/strict";
import nextConfig from "../next.config.ts";

// Browsers apply form-action to redirects too, so a checkout form that ends on
// Paystack is blocked, with no visible error, unless its host is listed.
test("the checkout forms may redirect to Paystack", async () => {
  const config = await nextConfig;
  const headers = await (
    config as {
      headers: () => Promise<{ headers: { key: string; value: string }[] }[]>;
    }
  ).headers();
  const csp = headers
    .flatMap((rule) => rule.headers)
    .find(({ key }) => key === "Content-Security-Policy");
  const formAction = csp?.value
    .split(";")
    .find((part) => part.trim().startsWith("form-action"));
  assert.ok(formAction?.trim().split(/\s+/).includes("https://checkout.paystack.com"));
});
