"use client";

import { useRef, useState } from "react";

type Line = { from: "user" | "bot"; text: string };

const suggestions = ["How much is a haircut?", "Are you open on Saturday?", "Book me a manicure next Friday"];

export default function ChatWidget({ businessName }: { businessName: string }) {
  const [lines, setLines] = useState<Line[]>([
    { from: "bot", text: `Hi! I'm the ${businessName} assistant. I can answer questions and book an appointment for you.` },
  ]);
  const [transcript, setTranscript] = useState<unknown[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [demoMode, setDemoMode] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  async function send(text: string) {
    const msg = text.trim();
    if (!msg || busy) return;
    setInput("");
    setLines((l) => [...l, { from: "user", text: msg }]);
    setBusy(true);
    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ input: msg, messages: transcript }),
      });
      const data = await res.json();
      if (data.demoMode) setDemoMode(true);
      if (Array.isArray(data.messages) && data.messages.length) setTranscript(data.messages);
      setLines((l) => [...l, { from: "bot", text: data.reply ?? data.error ?? "Something went wrong." }]);
    } catch {
      setLines((l) => [...l, { from: "bot", text: "Network error, please try again." }]);
    } finally {
      setBusy(false);
      setTimeout(() => endRef.current?.scrollIntoView({ behavior: "smooth" }), 50);
    }
  }

  return (
    <div className="flex h-[560px] flex-col overflow-hidden rounded-2xl border border-line bg-card shadow-sm">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div>
          <p className="font-semibold">{businessName}</p>
          <p className="text-xs text-muted">{busy ? "typing…" : "online"}</p>
        </div>
        {demoMode && (
          <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs text-amber-800">offline demo mode</span>
        )}
      </div>
      <div className="flex-1 space-y-3 overflow-y-auto px-5 py-4">
        {lines.map((l, i) => (
          <div key={i} className={l.from === "user" ? "flex justify-end" : "flex"}>
            <p
              className={`max-w-[80%] whitespace-pre-wrap rounded-2xl px-4 py-2 text-sm ${
                l.from === "user" ? "bg-foreground text-background" : "bg-background"
              }`}
            >
              {l.text}
            </p>
          </div>
        ))}
        <div ref={endRef} />
      </div>
      <div className="flex flex-wrap gap-2 px-5 pb-2">
        {suggestions.map((s) => (
          <button key={s} onClick={() => send(s)} disabled={busy} className="rounded-full border border-line px-3 py-1 text-xs hover:bg-background disabled:opacity-50">
            {s}
          </button>
        ))}
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
        className="flex gap-2 border-t border-line p-3"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message…"
          maxLength={800}
          className="flex-1 rounded-full border border-line bg-background px-4 py-2 text-sm outline-none focus:border-accent"
        />
        <button disabled={busy || !input.trim()} className="rounded-full bg-accent px-4 py-2 text-sm font-medium text-white disabled:opacity-50">
          Send
        </button>
      </form>
    </div>
  );
}
