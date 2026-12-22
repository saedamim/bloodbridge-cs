"use client";

import { useEffect, useRef, useState } from "react";
import { Bot, MessageCircle, SendHorizontal, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { API_URL } from "@/lib/api";

type Turn = { role: "user" | "assistant"; content: string };

const DISCLAIMER =
  "General information only, not medical advice. Please consult a healthcare professional for your own health questions.";

const SUGGESTIONS = [
  "Who can donate blood?",
  "How often can I donate?",
  "How do I post a blood request?",
];

/** Floating assistant that answers blood donation questions. The AI key stays on the server. */
export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [turns, setTurns] = useState<Turn[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [turns, busy, open]);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  async function send(text: string) {
    const content = text.trim();
    if (!content || busy) return;
    const next: Turn[] = [...turns, { role: "user", content }];
    setTurns(next);
    setInput("");
    setError("");
    setBusy(true);

    // the server accepts up to 20 turns, starting with the user
    let history = next.slice(-19);
    while (history[0]?.role === "assistant") history = history.slice(1);

    try {
      const res = await fetch(`${API_URL}/api/chat`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ messages: history }),
      });
      const body = await res.json().catch(() => null);
      if (!res.ok) throw new Error(body?.message ?? "The assistant could not answer right now.");
      setTurns([...next, { role: "assistant", content: body.reply }]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "The assistant could not answer right now.");
    } finally {
      setBusy(false);
    }
  }

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open the blood donation assistant"
        className="fixed right-4 bottom-4 z-40 grid size-14 place-items-center rounded-full bg-primary text-primary-foreground shadow-lg transition hover:scale-105 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
      >
        <MessageCircle className="size-6" aria-hidden />
      </button>
    );
  }

  return (
    <section
      role="dialog"
      aria-label="Blood donation assistant"
      className="fixed right-4 bottom-4 z-40 flex h-[min(34rem,calc(100dvh-2rem))] w-[min(24rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border bg-card shadow-2xl"
    >
      <header className="flex items-center gap-3 bg-primary px-4 py-3 text-primary-foreground">
        <Bot className="size-5" aria-hidden />
        <div className="flex-1">
          <h2 className="font-heading text-base leading-tight font-semibold">BloodBridge assistant</h2>
          <p className="text-xs opacity-90">Ask about blood donation</p>
        </div>
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close the assistant"
          className="grid size-8 place-items-center rounded-lg hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
        >
          <X className="size-5" aria-hidden />
        </button>
      </header>

      <div className="flex-1 space-y-3 overflow-y-auto p-4 text-sm" aria-live="polite">
        {turns.length === 0 && (
          <div>
            <p className="rounded-xl bg-muted px-3 py-2">
              Hi! I can answer questions about donating blood and about using BloodBridge.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {SUGGESTIONS.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => send(suggestion)}
                  className="rounded-full border px-3 py-1.5 text-left text-xs hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:outline-none"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        )}
        {turns.map((turn, index) => (
          <p
            key={index}
            className={`max-w-[85%] rounded-xl px-3 py-2 whitespace-pre-wrap ${
              turn.role === "user" ? "ml-auto bg-primary text-primary-foreground" : "bg-muted"
            }`}
          >
            {turn.content}
          </p>
        ))}
        {busy && <p className="w-fit rounded-xl bg-muted px-3 py-2 text-muted-foreground">Typing…</p>}
        {error && (
          <p role="alert" className="rounded-lg bg-destructive/10 px-3 py-2 text-destructive">
            {error}
          </p>
        )}
        <div ref={endRef} />
      </div>

      <form
        onSubmit={(event) => {
          event.preventDefault();
          send(input);
        }}
        className="flex gap-2 border-t p-3"
      >
        <input
          ref={inputRef}
          value={input}
          onChange={(event) => setInput(event.target.value)}
          maxLength={1000}
          placeholder="Type your question"
          aria-label="Your question"
          className="h-10 min-w-0 flex-1 rounded-lg border border-input bg-background px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40"
        />
        <Button type="submit" size="icon-lg" className="size-10" disabled={busy || !input.trim()} aria-label="Send">
          <SendHorizontal aria-hidden />
        </Button>
      </form>
      <p className="border-t bg-muted/60 px-4 py-2 text-[11px] leading-snug text-muted-foreground">{DISCLAIMER}</p>
    </section>
  );
}
