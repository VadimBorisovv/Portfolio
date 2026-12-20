// Все личные данные портфолио живут здесь.
// All personal data for the portfolio lives in this file.

export const profile = {
  name: "Vadim Borisov",
  role: "Full-Stack Software Engineer · AI automation & SaaS",
  location: "Remote · available for freelance projects",
  tagline:
    "I build AI assistants and web apps that save small businesses hours every week — and SaaS products that take payments from day one.",
  email: "vadimborisov358@gmail.com",
  telegram: "https://t.me/vlad_yu56",
  linkedin: "https://www.linkedin.com/in/%D0%B2%D0%B0%D0%B4%D0%B8%D0%BC-%D0%B1%D0%BE%D1%80%D0%B8%D1%81%D0%BE%D0%B2-8b9b31338",
  github: "", // e.g. "https://github.com/yourhandle"
  upwork: "", // your Upwork profile URL once it is live
  calendly: "", // optional booking link
  stack: [
    "TypeScript",
    "React / Next.js",
    "Node.js",
    "PostgreSQL",
    "Stripe",
    "Claude / LLM APIs",
    "Tailwind CSS",
    "Vercel",
  ],
};

export type Project = {
  title: string;
  summary: string;
  problem: string;
  result: string;
  tags: string[];
  demoHref?: string;
  codeHref?: string;
  isDemo?: boolean;
};

export const projects: Project[] = [
  {
    title: "AI front-desk assistant for a local business",
    summary:
      "A chat assistant that answers customer questions 24/7 and books appointments into a calendar, built on Claude with tool use.",
    problem:
      "Small salons, clinics and studios lose bookings when nobody answers messages after hours.",
    result:
      "Answers FAQs from the business's own info, checks free slots and confirms a booking in under a minute.",
    tags: ["Next.js", "Claude API", "Tool use", "TypeScript"],
    demoHref: "/demos/ai-assistant",
    isDemo: true,
  },
  {
    title: "SaaS starter with Stripe subscriptions",
    summary:
      "A production-ready starting point for a subscription product: landing page, pricing, Stripe Checkout and webhooks.",
    problem:
      "Founders spend weeks wiring payments before they can test whether anyone will pay.",
    result:
      "From idea to a live page that takes real payments in days, not weeks.",
    tags: ["Next.js", "Stripe", "Webhooks", "TypeScript"],
    demoHref: "/demos/saas",
    isDemo: true,
  },
  // TODO: add 1-3 real past projects here (client work or your own),
  // with honest problem → result. Remove isDemo for real projects.
];

export const services = [
  {
    title: "AI assistants & automation",
    text: "Chatbots for websites and messengers, lead qualification, booking, document and email automation with LLMs.",
  },
  {
    title: "SaaS MVPs",
    text: "Next.js apps with auth, payments (Stripe), dashboards and an admin — shipped fast and easy to extend.",
  },
  {
    title: "Web apps & integrations",
    text: "Custom internal tools, API integrations (CRMs, Google Sheets, payment providers), fixes and features on existing code.",
  },
];
