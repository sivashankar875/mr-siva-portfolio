"use client";

import { useState, useRef, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  MessageSquareText,
  X,
  Send,
  Sparkles,
  Loader2,
  Bot,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const INITIAL_MESSAGE: Message = {
  role: "assistant",
  content:
    "Hi! I'm Siva's portfolio AI assistant. Ask me about NEXUS's RAG pipeline, Siva's tech stack, CyberTech AI, BhoomiQ, or why Siva is a strong GenAI Engineer candidate.",
};

// Floating "Ask about Siva" chatbot widget backed by /api/chat (Groq llama-3.1-8b-instant)
export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Scroll to newest message whenever chat updates
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  // Allow CommandPalette to open the chat drawer
  useEffect(() => {
    const onOpenChat = () => setOpen(true);
    window.addEventListener("open-chat-widget", onOpenChat);
    return () => window.removeEventListener("open-chat-widget", onOpenChat);
  }, []);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const nextMessages: Message[] = [
      ...messages,
      { role: "user", content: trimmed },
    ];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextMessages.filter((m) => m !== INITIAL_MESSAGE),
        }),
      });

      const data = (await res.json()) as { reply?: string; error?: string };

      if (!res.ok || !data.reply) {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content:
              data.error ??
              "Sorry, I couldn't reach the AI backend right now. Please try again.",
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: data.reply as string },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Network error while contacting /api/chat. Please check your connection and try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="fixed right-4 bottom-4 z-40 sm:right-6 sm:bottom-6">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="mb-3 flex h-[480px] w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-2xl border border-slate-700/80 bg-[#0b1120] shadow-2xl shadow-black/70"
            role="dialog"
            aria-label={portfolioData.chatbot.title}
          >
            {/* Widget Header */}
            <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900/90 px-4 py-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-500/15 text-sky-400 ring-1 ring-sky-400/30">
                  <Bot className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-white">
                    {portfolioData.chatbot.title}
                  </h3>
                  <p className="text-[10px] text-slate-400">
                    {portfolioData.chatbot.subtitle}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
                aria-label="Close chat widget"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Suggested Question Chips */}
            <div className="border-b border-slate-800/80 bg-slate-950/60 px-3 py-2.5">
              <p className="mb-1.5 font-mono text-[10px] uppercase tracking-wider text-slate-500">
                Suggested Questions
              </p>
              <div className="flex flex-wrap gap-1.5">
                {portfolioData.chatbot.suggestedQuestions.map((question) => (
                  <button
                    key={question}
                    type="button"
                    disabled={loading}
                    onClick={() => sendMessage(question)}
                    className="rounded-lg border border-sky-400/25 bg-sky-500/10 px-2.5 py-1 text-[11px] font-medium text-sky-300 transition-colors hover:bg-sky-500/20 disabled:opacity-50"
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>

            {/* Messages Thread */}
            <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${
                    msg.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-wrap ${
                      msg.role === "user"
                        ? "rounded-br-sm bg-sky-500 font-medium text-slate-950"
                        : "rounded-bl-sm border border-slate-800 bg-slate-900/90 text-slate-200"
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}

              {loading && (
                <div className="flex justify-start">
                  <div className="inline-flex items-center gap-2 rounded-2xl rounded-bl-sm border border-slate-800 bg-slate-900/90 px-3.5 py-2.5 text-xs text-slate-400">
                    <Loader2 className="h-3.5 w-3.5 animate-spin text-sky-400" />
                    Thinking...
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input Form */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-slate-800 bg-slate-950/80 p-3"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about projects, skills, or role..."
                disabled={loading}
                className="flex-1 rounded-xl border border-slate-800 bg-slate-900 px-3 py-2 text-xs text-white placeholder-slate-500 outline-none focus:border-sky-400/60"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Send message"
                className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-sky-500 text-slate-950 transition-colors hover:bg-sky-400 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Launcher Pill */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex items-center gap-2 rounded-full border border-sky-400/40 bg-[#0d162b]/95 px-4 py-3 text-xs font-semibold text-white shadow-xl shadow-sky-950/50 backdrop-blur-md transition-all hover:border-sky-400 hover:bg-slate-900"
        aria-expanded={open}
      >
        {open ? (
          <>
            <X className="h-4 w-4 text-sky-400" />
            <span>Close Assistant</span>
          </>
        ) : (
          <>
            <Sparkles className="h-4 w-4 text-sky-400" />
            <MessageSquareText className="h-4 w-4 text-indigo-300" />
            <span>{portfolioData.chatbot.title}</span>
          </>
        )}
      </button>
    </div>
  );
}
