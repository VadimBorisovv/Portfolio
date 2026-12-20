import Link from "next/link";
import type { Metadata } from "next";
import ChatWidget from "@/components/ChatWidget";
import { business } from "@/lib/salon";

export const metadata: Metadata = { title: "Demo · AI front-desk assistant" };

export default function AssistantDemo() {
  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-12">
      <Link href="/" className="text-sm text-muted hover:text-foreground">← Back to portfolio</Link>
      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_420px]">
        <section>
          <p className="font-mono text-sm text-accent">Live demo</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">AI front-desk assistant</h1>
          <p className="mt-4 text-muted">
            A 24/7 assistant for a (fictional) salon, {business.name}. It answers questions using only the business&apos;s
            own information, checks free time slots and books appointments, in the customer&apos;s language.
          </p>
          <h2 className="mt-8 font-semibold">How it works</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted">
            <li>Claude (Anthropic) with tool use: the model calls <code>get_available_slots</code> and <code>book_appointment</code>.</li>
            <li>Business facts live in one config file, so it can be adapted to a new client in an hour.</li>
            <li>The same backend can be plugged into a website widget, Telegram, WhatsApp or Instagram.</li>
            <li>In production the tools connect to a real calendar (Google Calendar, Calendly, a CRM) and notify staff.</li>
          </ul>
          <h2 className="mt-8 font-semibold">Try asking</h2>
          <p className="mt-2 text-sm text-muted">
            &ldquo;Do you do colouring and how long does it take?&rdquo; · &ldquo;I&apos;d like a men&apos;s haircut on
            Thursday afternoon&rdquo; · or write in German, Spanish, Russian…
          </p>
        </section>
        <ChatWidget businessName={business.name} />
      </div>
    </main>
  );
}
