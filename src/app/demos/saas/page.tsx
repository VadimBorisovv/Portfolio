import Link from "next/link";
import type { Metadata } from "next";
import { plans, product } from "@/lib/saas";

export const metadata: Metadata = { title: `Demo · ${product.name} SaaS starter` };

export default function SaasDemo() {
  return (
    <div className="min-h-full bg-[#0e1020] text-white">
      <div className="bg-accent px-6 py-2 text-center text-xs">
        Portfolio demo: a SaaS starter with Stripe subscriptions. <Link href="/" className="underline">Back to portfolio</Link>
      </div>
      <main className="mx-auto w-full max-w-5xl px-6 py-12">
        <header className="flex items-center justify-between">
          <span className="text-lg font-semibold">◆ {product.name}</span>
          <a href="#pricing" className="text-sm text-white/70 hover:text-white">Pricing</a>
        </header>

        <section className="mt-24 text-center">
          <h1 className="mx-auto max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">{product.pitch}</h1>
          <p className="mx-auto mt-5 max-w-xl text-white/70">
            Write once, publish everywhere: a hosted page, an in-app widget and an email digest. Set up in five minutes.
          </p>
          <a href="#pricing" className="mt-8 inline-block rounded-full bg-white px-6 py-3 text-sm font-medium text-[#0e1020]">
            Start free trial
          </a>
        </section>

        <section className="mt-24 grid gap-6 sm:grid-cols-3">
          {[
            ["Write in Markdown", "A fast editor with images, tags and scheduled posts."],
            ["Tell users in-app", "A small widget shows what's new right inside your product."],
            ["See what lands", "Views and reactions per update, so you know what users care about."],
          ].map(([t, d]) => (
            <div key={t} className="rounded-2xl border border-white/10 p-6">
              <h3 className="font-semibold">{t}</h3>
              <p className="mt-2 text-sm text-white/60">{d}</p>
            </div>
          ))}
        </section>

        <section id="pricing" className="mt-24">
          <h2 className="text-center text-3xl font-semibold tracking-tight">Simple pricing</h2>
          <div className="mx-auto mt-10 grid max-w-3xl gap-6 sm:grid-cols-2">
            {plans.map((p) => (
              <form
                key={p.id}
                action="/api/checkout"
                method="POST"
                className={`flex flex-col rounded-2xl p-6 ${p.highlight ? "bg-white text-[#0e1020]" : "border border-white/15"}`}
              >
                <input type="hidden" name="plan" value={p.id} />
                <h3 className="font-semibold">{p.name}</h3>
                <p className="mt-3 text-4xl font-semibold">
                  €{p.priceEur}
                  <span className="text-base font-normal opacity-60">/mo</span>
                </p>
                <ul className="mt-6 space-y-2 text-sm">
                  {p.features.map((f) => (
                    <li key={f}>✓ {f}</li>
                  ))}
                </ul>
                <button
                  className={`mt-8 rounded-full px-5 py-2.5 text-sm font-medium ${
                    p.highlight ? "bg-[#0e1020] text-white" : "bg-white text-[#0e1020]"
                  }`}
                >
                  Choose {p.name}
                </button>
              </form>
            ))}
          </div>
          <p className="mt-6 text-center text-xs text-white/50">
            Stripe test mode: use card 4242 4242 4242 4242, any future date and CVC.
          </p>
        </section>
      </main>
    </div>
  );
}
