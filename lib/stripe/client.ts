import Stripe from "stripe";
import { stripeConfigured } from "../config";

let stripe: Stripe | null = null;

export function getStripe() {
  if (!stripeConfigured() || !process.env.STRIPE_SECRET_KEY) {
    throw new Error("Stripe is not configured.");
  }
  stripe ??= new Stripe(process.env.STRIPE_SECRET_KEY);
  return stripe;
}
