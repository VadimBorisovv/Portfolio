import Anthropic from "@anthropic-ai/sdk";
import { availableSlots, bookAppointment, business } from "@/lib/salon";

const MODEL = process.env.ASSISTANT_MODEL ?? "claude-opus-5-5";
const MAX_TURNS = 40; // messages per conversation, keeps a public demo cheap
const MAX_INPUT = 800; // characters per user message

const tools: Anthropic.Beta.BetaTool[] = [
  {
    name: "get_available_slots",
    description: "List free appointment start times for a given date at the salon.",
    input_schema: {
      type: "object",
      properties: { date: { type: "string", description: "Date as YYYY-MM-DD" } },
      required: ["date"],
      additionalProperties: false,
    },
    strict: true,
  },
  {
    name: "book_appointment",
    description:
      "Book an appointment. Only call after the customer confirmed service, date, time, name and phone.",
    input_schema: {
      type: "object",
      properties: {
        name: { type: "string" },
        phone: { type: "string" },
        service: { type: "string", enum: business.services.map((s) => s.name) },
        date: { type: "string", description: "YYYY-MM-DD" },
        time: { type: "string", description: "HH:MM, one of the available slots" },
      },
      required: ["name", "phone", "service", "date", "time"],
      additionalProperties: false,
    },
    strict: true,
  },
];

function systemPrompt() {
  const today = new Date().toISOString().slice(0, 10);
  return `You are the friendly front-desk assistant of ${business.name}, a ${business.kind}.
Answer in the customer's language, briefly (2-4 sentences), and only about the salon.
Use only these facts; if something is not listed, say you will pass the question to the team.

Address: ${business.address}
Opening hours: ${business.hours}
Services: ${business.services.map((s) => `${s.name} (${s.minutes} min, €${s.priceEur})`).join("; ")}
Policies: ${business.policies.join(" ")}

To book: find out the service and preferred day, check free times with get_available_slots, offer 2-3 options,
then ask for name and phone and call book_appointment. Confirm the booking id at the end.
Today is ${today}. This is a demo: tell users bookings are not real if they ask.`;
}

function runTool(name: string, input: unknown) {
  const args = input as Record<string, string>;
  if (name === "get_available_slots") return availableSlots(args.date);
  if (name === "book_appointment")
    return bookAppointment(args as Parameters<typeof bookAppointment>[0]);
  return { error: `Unknown tool ${name}` };
}

// Offline fallback so the demo still works on a deploy without an API key.
function scriptedReply(text: string) {
  const t = text.toLowerCase();
  if (/(price|cost|how much|цен|сколько)/.test(t))
    return business.services.map((s) => `${s.name}: €${s.priceEur}`).join(" · ");
  if (/(hour|open|when|часы|работ)/.test(t)) return `We're open ${business.hours}.`;
  if (/(book|appointment|slot|запис)/.test(t))
    return "I can book you in! Which service would you like, and which day suits you? (Demo mode: connect an API key for the full AI booking flow.)";
  return `Hi! I'm the ${business.name} assistant. Ask me about prices, opening hours, or booking an appointment.`;
}

type Body = { messages?: Anthropic.Beta.BetaMessageParam[]; input?: string };

export async function POST(req: Request) {
  const body = (await req.json().catch(() => ({}))) as Body;
  const input = (body.input ?? "").trim().slice(0, MAX_INPUT);
  const history = Array.isArray(body.messages) ? body.messages : [];
  if (!input) return Response.json({ error: "Empty message" }, { status: 400 });
  if (history.length > MAX_TURNS)
    return Response.json({ error: "This demo conversation is over the limit. Refresh to start again." }, { status: 429 });

  if (!process.env.ANTHROPIC_API_KEY) {
    return Response.json({ reply: scriptedReply(input), messages: [], demoMode: true });
  }

  const client = new Anthropic();
  // The full transcript (including thinking blocks) is sent back unchanged each turn.
  const messages: Anthropic.Beta.BetaMessageParam[] = [...history, { role: "user", content: input }];

  try {
    for (let step = 0; step < 6; step++) {
      const response = await client.beta.messages.create({
        model: MODEL,
        max_tokens: 4000,
        system: systemPrompt(),
        tools,
        output_config: { effort: "low" },
        betas: ["server-side-fallback-2026-07-01"],
        fallbacks: "default",
        messages,
      });
      messages.push({ role: "assistant", content: response.content });

      if (response.stop_reason === "refusal") {
        return Response.json({ reply: "Sorry, I can't help with that. Ask me about our services or booking.", messages });
      }
      if (response.stop_reason !== "tool_use") {
        const reply = response.content
          .flatMap((b) => (b.type === "text" ? [b.text] : []))
          .join("\n")
          .trim();
        return Response.json({ reply, messages });
      }

      const results: Anthropic.Beta.BetaToolResultBlockParam[] = response.content
        .filter((b): b is Anthropic.Beta.BetaToolUseBlock => b.type === "tool_use")
        .map((b) => {
          const result = runTool(b.name, b.input);
          return {
            type: "tool_result",
            tool_use_id: b.id,
            content: JSON.stringify(result),
            is_error: typeof result === "object" && result !== null && "error" in result,
          };
        });
      messages.push({ role: "user", content: results });
    }
    return Response.json({ reply: "Sorry, that took too many steps. Could you rephrase?", messages });
  } catch (err) {
    if (err instanceof Anthropic.RateLimitError) {
      return Response.json({ error: "The demo is busy right now, try again in a minute." }, { status: 429 });
    }
    if (err instanceof Anthropic.APIError) {
      console.error("Anthropic API error", err.status, err.message);
      return Response.json({ error: "The assistant is unavailable right now." }, { status: 502 });
    }
    throw err;
  }
}
