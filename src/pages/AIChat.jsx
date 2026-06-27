import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SendHorizonal, Sparkles, User } from "lucide-react";
import { Logo } from "@/components/shared/Logo";
import { PageHeader } from "@/components/shared/PageHeader";
import { chatSuggestions, chatSeed, site } from "@/data/mockData";
import { cn } from "@/lib/utils";

// Lightweight canned-response engine so the demo feels alive without a backend.
function generateReply(text) {
  const q = text.toLowerCase();
  if (q.includes("contrast") || q.includes("cta") || q.includes("critical")) {
    return "The primary CTA renders at a 2.4:1 contrast ratio, well below the WCAG 2.2 AA threshold of 4.5:1. That makes it the single most important fix: it affects every visitor on the homepage, and disproportionately users with low vision. Switching the button to #2563EB on white reaches 4.9:1 and clears AA. Want me to generate the code?";
  }
  if (q.includes("react") || q.includes("fix") || q.includes("code")) {
    return "I can generate that. Head to the Code Generator and I'll produce HTML, CSS, React, and Tailwind variants for the fix, each copy-paste ready. The React version wires the label to its input with htmlFor/id and keeps a visible focus ring.";
  }
  if (q.includes("wcag") || q.includes("2.5.8") || q.includes("violation")) {
    return "WCAG 2.5.8 (Target Size, Minimum) asks that touch targets be at least 24×24 CSS pixels, with 44×44 recommended for comfort. On product cards your “Add to cart” control is 32px, so it passes the strict minimum but fails the recommended size and causes mis-taps on mobile. Bumping to 44px with 8px spacing resolves it.";
  }
  if (q.includes("homepage") || q.includes("improve")) {
    return "Three homepage wins, in priority order: (1) fix the CTA contrast, (2) give the hero image descriptive alt text, and (3) standardise button radii so the page reads as one system. Together these lift the homepage UX score by an estimated 9 points.";
  }
  return "Good question. Based on this audit, the highest-leverage actions are fixing the homepage CTA contrast and adding real labels to the checkout form. Ask me to “generate a fix” for either and I'll write the code, or ask me to explain any finding in plain English.";
}

function Bubble({ role, content }) {
  const isUser = role === "user";
  return (
    <div className={cn("flex gap-3", isUser && "flex-row-reverse")}>
      <span
        className={cn(
          "grid h-8 w-8 shrink-0 place-items-center rounded-full",
          isUser ? "bg-secondary text-muted-foreground" : "bg-primary text-primary-foreground"
        )}
      >
        {isUser ? <User className="h-4 w-4" /> : <Sparkles className="h-4 w-4" />}
      </span>
      <div
        className={cn(
          "max-w-[78%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed",
          isUser
            ? "rounded-tr-sm bg-primary text-primary-foreground"
            : "rounded-tl-sm border border-border bg-card text-foreground"
        )}
      >
        {content}
      </div>
    </div>
  );
}

export default function AIChat() {
  const [messages, setMessages] = useState(chatSeed);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);

  const send = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setMessages((m) => [...m, { role: "user", content: trimmed }]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      setMessages((m) => [...m, { role: "assistant", content: generateReply(trimmed) }]);
      setTyping(false);
    }, 750);
  };

  return (
    <div className="flex h-[calc(100vh-7.5rem)] flex-col">
      <PageHeader title="AI Chat" description={`Ask anything about the ${site.domain} audit`} />

      <div className="mt-4 flex flex-1 flex-col overflow-hidden rounded-xl border border-border bg-secondary/30">
        {/* Messages */}
        <div ref={scrollRef} className="flex-1 space-y-5 overflow-y-auto p-4 sm:p-6">
          {messages.map((m, i) => (
            <Bubble key={i} role={m.role} content={m.content} />
          ))}

          <AnimatePresence>
            {typing && (
              <motion.div
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex gap-3"
              >
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
                  <Sparkles className="h-4 w-4" />
                </span>
                <div className="flex items-center gap-1 rounded-2xl rounded-tl-sm border border-border bg-card px-4 py-3">
                  {[0, 1, 2].map((d) => (
                    <span
                      key={d}
                      className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground/60"
                      style={{ animationDelay: `${d * 0.15}s` }}
                    />
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Composer */}
        <div className="border-t border-border bg-card p-3 sm:p-4">
          {messages.length <= 2 && (
            <div className="mb-3 flex flex-wrap gap-2">
              {chatSuggestions.map((s) => (
                <button
                  key={s}
                  onClick={() => send(s)}
                  className="rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:bg-accent hover:text-foreground"
                >
                  {s}
                </button>
              ))}
            </div>
          )}
          <div className="flex items-end gap-2">
            <div className="flex flex-1 items-center gap-2 rounded-xl border border-border bg-card px-3 py-1.5 focus-within:border-primary focus-within:ring-2 focus-within:ring-ring/30">
              <Logo showWord={false} size={22} />
              <textarea
                rows={1}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    send(input);
                  }
                }}
                placeholder="Ask about a finding, or say “generate a fix”…"
                className="max-h-32 flex-1 resize-none bg-transparent py-1.5 text-sm text-foreground outline-none placeholder:text-muted-foreground"
              />
            </div>
            <button
              onClick={() => send(input)}
              disabled={!input.trim()}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-40"
              aria-label="Send message"
            >
              <SendHorizonal className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
