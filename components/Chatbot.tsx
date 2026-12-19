"use client";

import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, Send, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { api, errorMessage } from "@/lib/api";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";

interface Message {
  role: "user" | "assistant";
  content: string;
  failed?: boolean;
}

const suggestions = ["Who can donate blood?", "How should I prepare?", "What happens during donation?", "What should I do afterwards?"];

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const end = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    end.current?.scrollIntoView({ block: "nearest" });
  }, [messages, busy]);

  useEffect(() => {
    if (open) input.current?.focus();
  }, [open]);

  async function ask(question: string) {
    const content = question.trim();
    if (!content || busy) return;
    const history: Message[] = [...messages, { role: "user", content }];
    setMessages(history);
    setText("");
    setBusy(true);
    try {
      const sent = history.filter((m) => !m.failed).slice(-10).map(({ role, content }) => ({ role, content }));
      const { reply } = await api<{ reply: string }>("/chat", { method: "POST", body: { messages: sent } });
      setMessages([...history, { role: "assistant", content: reply }]);
    } catch (e) {
      setMessages([...history, { role: "assistant", content: errorMessage(e), failed: true }]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="fixed right-4 bottom-4 z-40 print:hidden" onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
      <AnimatePresence>
        {open && (
          <motion.section
            aria-label="Blood donation assistant"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="mb-3 flex h-[min(32rem,70vh)] w-[min(calc(100vw-2rem),23rem)] flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-2xl"
          >
            <header className="bg-ink px-4 py-3 text-white">
              <h2 className="text-lg">Ask about blood donation</h2>
              <p className="text-xs text-white/70">General information only. Ask a healthcare professional about your own health.</p>
            </header>
            <div className="flex-1 space-y-3 overflow-y-auto p-4 text-sm" aria-live="polite">
              {messages.length === 0 && (
                <div className="grid gap-2">
                  {suggestions.map((s) => (
                    <button key={s} type="button" onClick={() => void ask(s)} className="cursor-pointer rounded-xl border border-line px-3 py-2 text-left hover:border-cell">
                      {s}
                    </button>
                  ))}
                </div>
              )}
              {messages.map((m, i) => (
                <p
                  key={i}
                  className={cn(
                    "w-fit max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed whitespace-pre-line",
                    m.role === "user" ? "ml-auto bg-cell text-white" : m.failed ? "bg-cell-wash text-cell-deep" : "bg-saline",
                  )}
                >
                  {m.content}
                </p>
              ))}
              {busy && <p className="text-ink-soft">Thinking…</p>}
              <div ref={end} />
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void ask(text);
              }}
              className="flex gap-2 border-t border-line p-3"
            >
              <input
                ref={input}
                value={text}
                onChange={(e) => setText(e.target.value)}
                maxLength={500}
                aria-label="Your question"
                placeholder="Type your question"
                className="h-10 min-w-0 flex-1 rounded-[10px] border border-line px-3 text-sm"
              />
              <Button type="submit" size="icon" disabled={busy || !text.trim()} aria-label="Send">
                <Send />
              </Button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-label={open ? "Close assistant" : "Open blood donation assistant"}
        className="ml-auto grid size-14 cursor-pointer place-items-center rounded-full bg-ink text-white shadow-xl ring-2 ring-white hover:bg-cell-deep"
      >
        {open ? <X /> : <MessageCircle />}
      </button>
    </div>
  );
}
