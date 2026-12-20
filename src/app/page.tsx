import Link from "next/link";
import { profile, projects, services } from "@/content/profile";

const contacts = [
  { label: "Email", href: `mailto:${profile.email}` },
  { label: "Telegram", href: profile.telegram },
  { label: "LinkedIn", href: profile.linkedin },
  { label: "Upwork", href: profile.upwork },
  { label: "GitHub", href: profile.github },
].filter((c) => c.href);

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-12 sm:py-20">
      <header className="flex items-center justify-between text-sm">
        <span className="font-semibold">{profile.name}</span>
        <nav className="flex gap-5 text-muted">
          <a href="#work" className="hover:text-foreground">Work</a>
          <a href="#services" className="hover:text-foreground">Services</a>
          <a href="#contact" className="hover:text-foreground">Contact</a>
        </nav>
      </header>

      <section className="mt-20 sm:mt-28">
        <p className="font-mono text-sm text-accent">{profile.role}</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
          {profile.tagline}
        </h1>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#contact" className="rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background">
            Start a project
          </a>
          <a href="#work" className="rounded-full border border-line px-5 py-2.5 text-sm font-medium hover:bg-card">
            See live demos
          </a>
        </div>
        <p className="mt-6 text-sm text-muted">{profile.location}</p>
      </section>

      <section id="work" className="mt-28">
        <h2 className="text-2xl font-semibold tracking-tight">Selected work</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {projects.map((p) => (
            <article key={p.title} className="flex flex-col rounded-2xl border border-line bg-card p-6">
              {p.isDemo && (
                <span className="mb-3 w-fit rounded-full bg-accent/10 px-2.5 py-0.5 font-mono text-xs text-accent">
                  live demo
                </span>
              )}
              <h3 className="text-lg font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm text-muted">{p.summary}</p>
              <dl className="mt-4 space-y-2 text-sm">
                <div><dt className="inline font-medium">Problem: </dt><dd className="inline text-muted">{p.problem}</dd></div>
                <div><dt className="inline font-medium">Result: </dt><dd className="inline text-muted">{p.result}</dd></div>
              </dl>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span key={t} className="rounded-md bg-background px-2 py-0.5 font-mono text-xs text-muted">{t}</span>
                ))}
              </div>
              <div className="mt-auto flex gap-4 pt-6 text-sm font-medium">
                {p.demoHref && <Link href={p.demoHref} className="text-accent hover:underline">Open demo →</Link>}
                {p.codeHref && <a href={p.codeHref} className="hover:underline">Code</a>}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="services" className="mt-28">
        <h2 className="text-2xl font-semibold tracking-tight">What I can do for you</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          {services.map((s) => (
            <div key={s.title} className="border-t border-foreground pt-4">
              <h3 className="font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted">{s.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap gap-2">
          {profile.stack.map((t) => (
            <span key={t} className="rounded-full border border-line px-3 py-1 text-sm">{t}</span>
          ))}
        </div>
      </section>

      <section className="mt-28">
        <h2 className="text-2xl font-semibold tracking-tight">How we work</h2>
        <ol className="mt-8 grid gap-6 sm:grid-cols-4">
          {[
            ["Call", "15–30 minutes to understand the goal and constraints."],
            ["Plan", "A fixed scope, price and timeline in writing."],
            ["Build", "Progress you can click every few days, not a black box."],
            ["Launch", "Deployed, documented, with a support window after."],
          ].map(([t, d], i) => (
            <li key={t}>
              <span className="font-mono text-sm text-accent">0{i + 1}</span>
              <h3 className="mt-1 font-semibold">{t}</h3>
              <p className="mt-1 text-sm text-muted">{d}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="contact" className="mt-28 rounded-2xl bg-foreground p-8 text-background sm:p-12">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Have a project in mind?</h2>
        <p className="mt-3 max-w-xl opacity-80">
          Tell me what you want to automate or build. I usually reply within a few hours on business days.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          {contacts.map((c) => (
            <a key={c.label} href={c.href} className="rounded-full bg-background px-5 py-2.5 text-sm font-medium text-foreground">
              {c.label}
            </a>
          ))}
        </div>
      </section>

      <footer className="mt-16 text-sm text-muted">© 2026 {profile.name}</footer>
    </main>
  );
}
