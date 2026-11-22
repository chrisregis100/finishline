import assert from "node:assert/strict";
import test from "node:test";
import { devCheckoutEnabled } from "../config";

test("dev checkout stays off in production even without Stripe keys", () => {
  const previous = {
    node: process.env.NODE_ENV,
    stripe: process.env.STRIPE_SECRET_KEY,
    fallback: process.env.STRIPE_DEV_FALLBACK,
  };
  (process.env as Record<string, string | undefined>).NODE_ENV = "production";
  delete process.env.STRIPE_SECRET_KEY;
  process.env.STRIPE_DEV_FALLBACK = "1";
  try {
    assert.equal(devCheckoutEnabled(), false);
  } finally {
    (process.env as Record<string, string | undefined>).NODE_ENV = previous.node;
    if (previous.stripe === undefined) delete process.env.STRIPE_SECRET_KEY;
    else process.env.STRIPE_SECRET_KEY = previous.stripe;
    if (previous.fallback === undefined) delete process.env.STRIPE_DEV_FALLBACK;
    else process.env.STRIPE_DEV_FALLBACK = previous.fallback;
  }
});
