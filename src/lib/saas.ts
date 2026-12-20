import Stripe from "stripe";

export const product = {
  name: "Shipnote",
  pitch: "Beautiful changelogs and product updates your customers actually read.",
};

export type Plan = {
  id: "starter" | "pro";
  name: string;
  priceEur: number;
  features: string[];
  priceEnv: string; // env var holding the Stripe Price ID
  highlight?: boolean;
};

export const plans: Plan[] = [
  {
    id: "starter",
    name: "Starter",
    priceEur: 9,
    features: ["1 project", "Hosted changelog page", "Email notifications", "Basic analytics"],
    priceEnv: "STRIPE_PRICE_STARTER",
  },
  {
    id: "pro",
    name: "Pro",
    priceEur: 29,
    features: ["Unlimited projects", "Custom domain", "In-app widget", "Team members", "Priority support"],
    priceEnv: "STRIPE_PRICE_PRO",
    highlight: true,
  },
];

let client: Stripe | null = null;
export function stripe(): Stripe | null {
  if (!process.env.STRIPE_SECRET_KEY) return null;
  client ??= new Stripe(process.env.STRIPE_SECRET_KEY);
  return client;
}
