import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, Send, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface Message {
  role: "user" | "assistant";
  content: string;
  /** Shown to the visitor but never sent back as conversation. */
  failed?: boolean;
}

const SUGGESTIONS = [
  "What does Manjunath do at L&T?",
  "What projects has he built with AI?",
  "What are his main skills?",
  "How can I contact him?",
];

const LINK_PATTERN = /(https?:\/\/[^\s<>()]*[^\s<>().,;:!?]|[\w.+-]+@[\w-]+(?:\.[\w-]+)+)/g;

function MessageText({ text }: { text: string }) {
  return (
    <>
      {text.split(LINK_PATTERN).map((part, i) =>
        i % 2 === 0 ? (
          part
        ) : (
          <a
            key={i}
            href={part.startsWith("http") ? part : `mailto:${part}`}
            target={part.startsWith("http") ? "_blank" : undefined}
            rel="noopener noreferrer"
            className="text-portfolio-primary underline underline-offset-2 break-all"
          >
            {part}
          </a>
        ),
      )}
    </>
  );
}

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, isLoading]);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  const close = () => {
    setIsOpen(false);
    toggleRef.current?.focus();
  };

  const ask = async (question: string) => {
    const content = question.trim();
    if (!content || isLoading) return;

    const history: Message[] = [...messages, { role: "user", content }];
    setMessages(history);
    setInput("");
    setIsLoading(true);
    inputRef.current?.focus();

    let answer: Message;
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: history
            .filter((m) => !m.failed)
            .slice(-7)
            .map(({ role, content }) => ({ role, content })),
        }),
      });
      const data = (await response.json()) as { reply?: string; message?: string };
      answer =
        response.ok && data.reply
          ? { role: "assistant", content: data.reply }
          : {
              role: "assistant",
              content: data.message || "Something went wrong. Please try again.",
              failed: true,
            };
    } catch {
      answer = {
        role: "assistant",
        content: "I couldn't reach the server. Please try again in a moment.",
        failed: true,
      };
    }
    setMessages([...history, answer]);
    setIsLoading(false);
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="chat-panel"
            role="dialog"
            aria-label="Chat about Manjunath"
            className="fixed bottom-24 right-4 left-4 sm:left-auto sm:right-6 z-50 flex h-[32rem] max-h-[calc(100dvh-8rem)] flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-2xl sm:w-96"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.2 }}
            onKeyDown={(e) => e.key === "Escape" && close()}
          >
            <div className="flex items-center gap-3 border-b border-border px-4 py-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-portfolio-primary/20">
                <Bot className="h-5 w-5 text-portfolio-primary" aria-hidden />
              </div>
              <div>
                <h2 className="text-sm font-semibold text-foreground">Ask about Manjunath</h2>
                <p className="text-xs text-muted-foreground">
                  AI assistant. Please don&apos;t share private details.
                </p>
              </div>
            </div>

            <div
              ref={listRef}
              className="flex-1 space-y-3 overflow-y-auto overscroll-contain p-4 text-sm"
              aria-live="polite"
            >
              <p className="text-muted-foreground">
                Hi! Ask me anything about Manjunath&apos;s experience, projects or skills.
              </p>
              {messages.length === 0 && (
                <div className="flex flex-col items-start gap-2 pt-1">
                  {SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => ask(s)}
                      className="rounded-xl border border-border px-3 py-2 text-left text-foreground transition-colors hover:border-portfolio-primary"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={cn(
                    "w-fit max-w-[85%] whitespace-pre-wrap break-words rounded-2xl px-3 py-2 leading-relaxed",
                    m.role === "user"
                      ? "ml-auto bg-primary text-primary-foreground"
                      : "bg-muted text-foreground",
                    m.failed && "border border-amber-400/50",
                  )}
                >
                  {m.role === "user" ? m.content : <MessageText text={m.content} />}
                </div>
              ))}
              {isLoading && (
                <p className="animate-pulse text-muted-foreground" role="status">
                  Thinking…
                </p>
              )}
            </div>

            <form
              className="flex gap-2 border-t border-border p-3"
              onSubmit={(e) => {
                e.preventDefault();
                ask(input);
              }}
            >
              <Input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your question"
                aria-label="Your question"
                maxLength={500}
              />
              <Button
                type="submit"
                size="icon"
                className="shrink-0"
                aria-label="Send"
                disabled={isLoading || !input.trim()}
              >
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        ref={toggleRef}
        type="button"
        onClick={() => (isOpen ? close() : setIsOpen(true))}
        aria-expanded={isOpen}
        aria-controls="chat-panel"
        aria-label={isOpen ? "Close chat" : "Ask about Manjunath"}
        className="fixed bottom-6 right-4 sm:right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-2xl transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        {isOpen ? <X className="h-6 w-6" /> : <Bot className="h-6 w-6" />}
      </button>
    </>
  );
}
