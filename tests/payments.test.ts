import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { test } from "node:test";
import { isValidSignature } from "../src/lib/paystack.ts";
import { getPackageById, servicePackages } from "../src/content/services.ts";

process.env.PAYSTACK_SECRET_KEY = "sk_test_unit";
const body = JSON.stringify({ event: "charge.success" });
const sign = (payload: string, key = "sk_test_unit") =>
  createHmac("sha512", key).update(payload).digest("hex");

test("accepts a correct signature", () => {
  assert.equal(isValidSignature(body, sign(body)), true);
});

test("rejects wrong, tampered, malformed and missing signatures", () => {
  assert.equal(isValidSignature(body, sign(body, "sk_test_other")), false);
  assert.equal(isValidSignature(body + " ", sign(body)), false);
  assert.equal(isValidSignature(body, "abc"), false);
  assert.equal(isValidSignature(body, "not-hex"), false);
  assert.equal(isValidSignature(body, ""), false);
  assert.equal(isValidSignature(body, null), false);
});

test("rejects a valid signature with anything appended", () => {
  // Buffer.from(x, "hex") silently stops at the first non-hex character, so
  // without a strict format check these would decode to the valid digest.
  for (const suffix of ["zz", "0", "g1", " "]) {
    assert.equal(isValidSignature(body, sign(body) + suffix), false, suffix);
  }
});

test("rejects everything when the secret key is unset", () => {
  const signature = sign(body);
  delete process.env.PAYSTACK_SECRET_KEY;
  assert.equal(isValidSignature(body, signature), false);
  process.env.PAYSTACK_SECRET_KEY = "sk_test_unit";
});

// Update this table when a price changes on purpose: that is the point. It
// would have caught the 35_000_00 typo, which is a valid whole number.
const expectedPricesInKobo: Record<string, number> = {
  "starter-site": 1_500_000,
  "business-site": 4_000_000,
  "custom-build": 6_000_000,
  "site-seo-audit": 400_000,
  "care-plan": 300_000,
  "grow-plan": 700_000,
  "partner-plan": 1_000_000,
  "brand-ui-kit": 0,
  "product-design-sprint": 0,
  "startup-advisory": 0,
};

test("every package has a unique id and exactly its expected price", () => {
  const ids = servicePackages.map((pkg) => pkg.id);
  assert.equal(new Set(ids).size, ids.length);
  assert.deepEqual([...ids].sort(), Object.keys(expectedPricesInKobo).sort());

  for (const pkg of servicePackages) {
    assert.equal(pkg.priceInKobo, expectedPricesInKobo[pkg.id], pkg.id);
    assert.equal(getPackageById(pkg.id), pkg);
    // Without a price, a package must never reach the checkout.
    if (!pkg.priceInKobo) assert.ok(pkg.bookCall, pkg.id);
  }

  assert.equal(getPackageById("nope"), undefined);
});
