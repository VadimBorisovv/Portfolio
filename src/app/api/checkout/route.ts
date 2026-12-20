import { plans, stripe } from "@/lib/saas";

export async function POST(req: Request) {
  const form = await req.formData();
  const plan = plans.find((p) => p.id === form.get("plan"));
  if (!plan) return Response.json({ error: "Unknown plan" }, { status: 400 });

  const origin = new URL(req.url).origin;
  const s = stripe();
  const price = process.env[plan.priceEnv];

  // Without Stripe keys the demo skips payment and shows the dashboard.
  if (!s || !price) {
    return Response.redirect(`${origin}/demos/saas/dashboard?demo=1&plan=${plan.id}`, 303);
  }

  const session = await s.checkout.sessions.create({
    mode: "subscription",
    line_items: [{ price, quantity: 1 }],
    allow_promotion_codes: true,
    success_url: `${origin}/demos/saas/dashboard?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/demos/saas#pricing`,
    metadata: { plan: plan.id },
  });
  return Response.redirect(session.url!, 303);
}
