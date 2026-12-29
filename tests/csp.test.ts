import { test } from "node:test";
import assert from "node:assert/strict";
import nextConfig from "../next.config.ts";

async function directive(name: string) {
  const config = await nextConfig;
  const headers = await (
    config as {
      headers: () => Promise<{ headers: { key: string; value: string }[] }[]>;
    }
  ).headers();
  const csp = headers
    .flatMap((rule) => rule.headers)
    .find(({ key }) => key === "Content-Security-Policy");
  const part = csp?.value.split(";").find((p) => p.trim().startsWith(`${name} `));
  return part?.trim().split(/\s+/) ?? [];
}

// Browsers apply form-action to redirects too, so a checkout form that ends on
// Paystack is blocked, with no visible error, unless its host is listed.
test("the checkout forms may redirect to Paystack", async () => {
  assert.ok((await directive("form-action")).includes("https://checkout.paystack.com"));
});

// Heatmaps stop, with no visible error, if either of these is missing.
test("Clarity may load and send its data", async () => {
  for (const name of ["script-src", "connect-src"]) {
    assert.ok((await directive(name)).includes("https://*.clarity.ms"), name);
  }
});

// Clarity's image pixel (c.clarity.ms/c.gif) syncs IDs with Bing, and the privacy notice rules that out.
test("Clarity's tracking pixel stays blocked", async () => {
  assert.deepEqual(await directive("img-src"), ["img-src", "'self'", "data:"]);
});
