import Link from "next/link";
import { Suspense } from "react";
import { plans, product, stripe } from "@/lib/saas";

export default function Dashboard({ searchParams }: PageProps<"/demos/saas/dashboard">) {
  return (
    <Suspense fallback={<main className="mx-auto w-full max-w-3xl px-6 py-16 text-muted">Loading your account…</main>}>
      <Account searchParams={searchParams} />
    </Suspense>
  );
}

async function Account({ searchParams }: Pick<PageProps<"/demos/saas/dashboard">, "searchParams">) {
  const params = await searchParams;
  const sessionId = typeof params.session_id === "string" ? params.session_id : undefined;
  let planId = typeof params.plan === "string" ? params.plan : undefined;
  let email: string | undefined;
  let status = "demo (no payment)";

  const s = stripe();
  if (s && sessionId) {
    const session = await s.checkout.sessions.retrieve(sessionId);
    planId = session.metadata?.plan ?? planId;
    email = session.customer_details?.email ?? undefined;
    status = session.payment_status === "paid" ? "active" : session.payment_status;
  }
  const plan = plans.find((p) => p.id === planId);

  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-16">
      <Link href="/demos/saas" className="text-sm text-muted hover:text-foreground">← {product.name}</Link>
      <h1 className="mt-6 text-3xl font-semibold tracking-tight">Welcome to {product.name} 🎉</h1>
      <p className="mt-2 text-muted">Your subscription is set up. This is where the product&apos;s app would start.</p>
      <dl className="mt-8 grid grid-cols-2 gap-4 rounded-2xl border border-line bg-card p-6 text-sm">
        <dt className="text-muted">Plan</dt>
        <dd className="font-medium">{plan ? `${plan.name} · €${plan.priceEur}/mo` : "—"}</dd>
        <dt className="text-muted">Status</dt>
        <dd className="font-medium">{status}</dd>
        {email && (
          <>
            <dt className="text-muted">Email</dt>
            <dd className="font-medium">{email}</dd>
          </>
        )}
      </dl>
      <p className="mt-8 text-sm text-muted">
        In a client project this page is behind login, and the Stripe webhook keeps the plan in the database in sync
        (upgrades, cancellations, failed payments).
      </p>
    </main>
  );
}
