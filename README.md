# Portfolio + live demos

Personal portfolio site with two working demo projects, built with Next.js 16, TypeScript and Tailwind CSS.

| Route | What it is |
|---|---|
| `/` | Portfolio: intro, work, services, process, contacts |
| `/demos/ai-assistant` | AI front-desk assistant for a small business (Claude + tool use: FAQ and appointment booking) |
| `/demos/saas` | SaaS starter: landing, pricing, Stripe Checkout subscriptions, webhook, post-payment dashboard |

All personal data (name, contacts, projects) lives in [`src/content/profile.ts`](src/content/profile.ts).
The demo business for the assistant is configured in [`src/lib/salon.ts`](src/lib/salon.ts).

## Run locally

```bash
npm install
cp .env.example .env.local   # all keys are optional
npm run dev                  # http://localhost:3000
```

Both demos work without any keys: the chat falls back to an offline scripted mode, and the pricing buttons skip payment.

## Deploy for free (Vercel)

1. Sign in to [vercel.com](https://vercel.com) with GitHub (Hobby plan is free).
2. **Add New → Project →** import this repository. Framework is detected automatically; click **Deploy**.
3. Optional, in **Settings → Environment Variables**:
   - `ANTHROPIC_API_KEY` to turn on the real AI assistant (from [platform.claude.com](https://platform.claude.com); set a monthly spend limit there, the demo is public).
   - Stripe **test mode** keys to turn on real checkout (see below).
4. Redeploy after changing variables.

### Stripe test mode setup

1. In the Stripe dashboard (test mode) create a product with two recurring prices (€9 and €29/month) and copy their Price IDs into `STRIPE_PRICE_STARTER` and `STRIPE_PRICE_PRO`.
2. Copy the secret key (`sk_test_…`) into `STRIPE_SECRET_KEY`.
3. **Developers → Webhooks → Add endpoint:** `https://<your-domain>/api/stripe/webhook`, events `checkout.session.completed`, `customer.subscription.updated`, `customer.subscription.deleted`, `invoice.payment_failed`. Copy the signing secret into `STRIPE_WEBHOOK_SECRET`.
4. Pay with test card `4242 4242 4242 4242`.

Locally you can forward webhooks with the Stripe CLI: `stripe listen --forward-to localhost:3000/api/stripe/webhook`.

## Notes on the AI assistant

- Model defaults to `claude-opus-5-5` (override with `ASSISTANT_MODEL`), effort `low` for fast chat replies, with server-side refusal fallback enabled.
- The full transcript, including tool calls, is kept in the browser and sent back each turn; the server is stateless.
- Limits for a public demo: 800 characters per message, 40 messages per conversation, 6 tool steps per reply.
