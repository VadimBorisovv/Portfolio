import type Stripe from "stripe";
import { stripe } from "@/lib/saas";

// Stripe calls this endpoint on payment events. Signature is verified against the raw body.
export async function POST(req: Request) {
  const s = stripe();
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!s || !secret) return new Response("Stripe not configured", { status: 501 });

  const signature = req.headers.get("stripe-signature");
  if (!signature) return new Response("Missing signature", { status: 400 });

  let event: Stripe.Event;
  try {
    event = await s.webhooks.constructEventAsync(await req.text(), signature, secret);
  } catch {
    return new Response("Invalid signature", { status: 400 });
  }

  switch (event.type) {
    case "checkout.session.completed":
      // Production: create the account / mark the user as subscribed in your database.
      console.log("New subscription", event.data.object.id, event.data.object.metadata?.plan);
      break;
    case "customer.subscription.updated":
    case "customer.subscription.deleted":
      // Production: update plan / revoke access.
      console.log(event.type, event.data.object.id, event.data.object.status);
      break;
    case "invoice.payment_failed":
      // Production: email the customer and show a banner in the app.
      console.log("Payment failed", event.data.object.id);
      break;
  }
  return Response.json({ received: true });
}
