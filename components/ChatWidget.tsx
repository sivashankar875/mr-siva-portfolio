"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  MessageSquareText,
  X,
  Send,
  Sparkles,
  Loader2,
  Volume2,
  VolumeX,
  Square,
  Mic,
  MicOff,
  Compass,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";

interface Message {
  role: "user" | "assistant";
  content: string;
}

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  0: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionInstanceLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

interface OpenChatDetail {
  projectId?: string;
  projectTitle?: string;
}

const INITIAL_MESSAGE: Message = {
  role: "assistant",
  content:
    "Hi! I'm Siva's AI Twin. Ask me anything in first person—or say things like \"go to projects\", \"show skills\", or \"download resume\" to navigate!",
};

// Animated audio-waveform bars shown when the AI Twin is speaking
function AudioWaveform({ active }: { active: boolean }) {
  const heights = [40, 85, 60, 100, 55];
  return (
    <div
      className="flex h-4 items-end gap-0.5"
      aria-hidden="true"
      title={active ? "Speaking..." : "Idle"}
    >
      {heights.map((h, i) => (
        <motion.span
          key={i}
          animate={
            active
              ? { height: ["25%", `${h}%`, "30%"] }
              : { height: "25%" }
          }
          transition={
            active
              ? {
                  duration: 0.55,
                  repeat: Infinity,
                  repeatType: "reverse",
                  delay: i * 0.1,
                }
              : { duration: 0.2 }
          }
          className={`w-0.5 rounded-full ${
            active ? "bg-cyan-300" : "bg-slate-600"
          }`}
        />
      ))}
    </div>
  );
}

// Detect voice/text navigation commands and execute smooth page navigation
function tryExecuteVoiceNavigation(rawText: string): string | null {
  const text = rawText.toLowerCase().trim();

  const scrollToSection = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else {
      window.location.hash = selector;
    }
  };

  if (/\b(go to|show|open|scroll to|jump to)\b.*\bprojects?\b/.test(text)) {
    scrollToSection("#projects");
    return "Sure! Taking you to my Projects section where you can inspect NEXUS, CyberTech AI, BhoomiQ, and my live GitHub repos.";
  }
  if (/\b(go to|show|open|scroll to|jump to)\b.*\bskills?\b/.test(text)) {
    scrollToSection("#skills");
    return "Scrolling to my Interactive Skills Matrix now.";
  }
  if (/\b(go to|show|open|scroll to|jump to)\b.*\bcontact\b/.test(text)) {
    scrollToSection("#contact");
    return "Opening my Contact section so you can message me or copy my email.";
  }
  if (/\b(go to|show|open|scroll to|jump to)\b.*\babout\b/.test(text)) {
    scrollToSection("#about");
    return "Scrolling to my About section and live GitHub contribution graph.";
  }
  if (/\b(go to|show|open|scroll to|jump to)\b.*\b(education|milestones?)\b/.test(text)) {
    scrollToSection("#education");
    return "Here is my Education and Milestones section.";
  }
  if (/\b(download|open|get)\b.*\bresume\b/.test(text)) {
    const link = document.createElement("a");
    link.href = portfolioData.brand.resumeUrl;
    link.download = "Resumemain.pdf";
    link.click();
    return "Downloading my resume (Resumemain.pdf) right now.";
  }

  return null;
}

// Voice-enabled first-person "Siva AI Twin" with waveform avatar, voice selector, and voice navigation
export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [autoSpeak, setAutoSpeak] = useState(true);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [voiceNotice, setVoiceNotice] = useState("");
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceURI, setSelectedVoiceURI] = useState<string>("");

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<SpeechRecognitionInstanceLike | null>(null);

  // Load available browser TTS voices
  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      return;
    }

    const loadVoices = () => {
      const available = window.speechSynthesis
        .getVoices()
        .filter((v) => v.lang.startsWith("en"));
      setVoices(available);
      if (available.length > 0 && !selectedVoiceURI) {
        const preferred =
          available.find((v) =>
            /natural|google|microsoft|daniel|samantha/i.test(v.name)
          ) ?? available[0];
        setSelectedVoiceURI(preferred.voiceURI);
      }
    };

    loadVoices();
    window.speechSynthesis.addEventListener("voiceschanged", loadVoices);
    return () => {
      window.speechSynthesis.removeEventListener("voiceschanged", loadVoices);
    };
  }, [selectedVoiceURI]);

  const stopSpeaking = useCallback(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  }, []);

  const speakText = useCallback(
    (text: string) => {
      if (typeof window === "undefined" || !("speechSynthesis" in window)) {
        return;
      }
      window.speechSynthesis.cancel();
      const cleaned = text.replace(/[*_`#]/g, "");
      const utterance = new SpeechSynthesisUtterance(cleaned);
      const chosenVoice = voices.find((v) => v.voiceURI === selectedVoiceURI);
      if (chosenVoice) {
        utterance.voice = chosenVoice;
      }
      utterance.rate = 1.02;
      utterance.pitch = 1.0;
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      setIsSpeaking(true);
      window.speechSynthesis.speak(utterance);
    },
    [selectedVoiceURI, voices]
  );

  // Scroll to newest message whenever chat updates
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  // Clean up speech & mic on unmount
  useEffect(() => {
    return () => {
      stopSpeaking();
      recognitionRef.current?.stop();
    };
  }, [stopSpeaking]);

  // Allow Hero, CommandPalette, and Project "Hear Siva Explain" buttons to open the AI Twin
  useEffect(() => {
    const onOpenChat = (event: Event) => {
      const customEvent = event as CustomEvent<OpenChatDetail | undefined>;
      const projectId = customEvent.detail?.projectId;
      const projectTitle = customEvent.detail?.projectTitle;

      setOpen(true);

      if (projectId) {
        const walkthrough =
          portfolioData.mindsetAndPersona.projectWalkthroughs[projectId];
        if (walkthrough) {
          const userPrompt = `Walk me through ${projectTitle ?? projectId}`;
          setMessages((prev) => [
            ...prev,
            { role: "user", content: userPrompt },
            { role: "assistant", content: walkthrough.spokenScript },
          ]);
          speakText(walkthrough.spokenScript);
        }
      }
    };

    window.addEventListener("open-chat-widget", onOpenChat);
    return () => window.removeEventListener("open-chat-widget", onOpenChat);
  }, [speakText]);

  const sendMessage = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || loading) return;

      setInput("");
      setVoiceNotice("");

      // Check for voice-controlled portfolio navigation intents first
      const navConfirmation = tryExecuteVoiceNavigation(trimmed);
      if (navConfirmation) {
        setMessages((prev) => [
          ...prev,
          { role: "user", content: trimmed },
          { role: "assistant", content: navConfirmation },
        ]);
        if (autoSpeak) {
          speakText(navConfirmation);
        }
        return;
      }

      const nextMessages: Message[] = [
        ...messages,
        { role: "user", content: trimmed },
      ];
      setMessages(nextMessages);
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

        const replyText =
          res.ok && data.reply
            ? data.reply
            : (data.error ??
              "Sorry, I couldn't reach my AI backend right now. Please try again.");

        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: replyText },
        ]);

        if (autoSpeak && res.ok && data.reply) {
          speakText(replyText);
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
    },
    [autoSpeak, loading, messages, speakText]
  );

  const handleToggleMic = () => {
    if (typeof window === "undefined") return;

    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    const win = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionInstanceLike;
      webkitSpeechRecognition?: new () => SpeechRecognitionInstanceLike;
    };
    const SpeechRecognitionCtor =
      win.SpeechRecognition ?? win.webkitSpeechRecognition;

    if (!SpeechRecognitionCtor) {
      setVoiceNotice(
        "Voice input is not supported in this browser. Try Chrome or Edge, or type below."
      );
      return;
    }

    setVoiceNotice("");
    const recognition = new SpeechRecognitionCtor();
    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript?.trim();
      setIsListening(false);
      if (transcript) {
        setInput(transcript);
        void sendMessage(transcript);
      }
    };

    recognition.onerror = () => {
      setIsListening(false);
      setVoiceNotice("Microphone unavailable or permission denied.");
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognitionRef.current = recognition;
    setIsListening(true);
    recognition.start();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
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
            className="mb-3 flex h-[540px] w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-2xl border border-slate-700/80 bg-[#0b1120] shadow-2xl shadow-black/70"
            role="dialog"
            aria-label={portfolioData.chatbot.title}
          >
            {/* Widget Header with AI Twin Avatar & Live Waveform */}
            <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900/90 px-4 py-3">
              <div className="flex items-center gap-2.5">
                <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full ring-2 ring-sky-400/50">
                  <Image
                    src="/siva-portrait.png"
                    alt="Siva AI Twin"
                    fill
                    sizes="36px"
                    className="object-cover object-top"
                  />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-semibold text-white">
                      {portfolioData.chatbot.title}
                    </h3>
                    <AudioWaveform active={isSpeaking} />
                  </div>
                  <p className="text-[10px] text-slate-400">
                    {portfolioData.chatbot.subtitle}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                {isSpeaking && (
                  <button
                    type="button"
                    onClick={stopSpeaking}
                    className="inline-flex items-center gap-1 rounded-lg border border-cyan-400/40 bg-cyan-500/15 px-2 py-1 text-[10px] font-semibold text-cyan-200 hover:bg-cyan-500/25"
                    title="Stop speaking"
                  >
                    <Square className="h-2.5 w-2.5 fill-current" />
                    Stop
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => {
                    if (autoSpeak) stopSpeaking();
                    setAutoSpeak((prev) => !prev);
                  }}
                  aria-pressed={autoSpeak}
                  title={
                    autoSpeak ? "Auto-Speak Replies: ON" : "Auto-Speak Replies: OFF"
                  }
                  className={`rounded-lg p-1.5 transition-colors ${
                    autoSpeak
                      ? "bg-sky-500/15 text-sky-300"
                      : "text-slate-400 hover:bg-slate-800 hover:text-white"
                  }`}
                >
                  {autoSpeak ? (
                    <Volume2 className="h-4 w-4" />
                  ) : (
                    <VolumeX className="h-4 w-4" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
                  aria-label="Close chat widget"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Voice Selector + Navigation Hint Bar */}
            {voices.length > 0 && (
              <div className="flex items-center justify-between gap-2 border-b border-slate-800/70 bg-slate-950/80 px-3 py-1.5">
                <span className="inline-flex items-center gap-1 font-mono text-[10px] text-slate-400">
                  <Compass className="h-3 w-3 text-sky-400" />
                  Voice Nav Ready
                </span>
                <select
                  aria-label="Select AI Twin voice"
                  value={selectedVoiceURI}
                  onChange={(e) => setSelectedVoiceURI(e.target.value)}
                  className="max-w-[175px] truncate rounded border border-slate-800 bg-slate-900 px-2 py-0.5 font-mono text-[10px] text-slate-300 outline-none"
                >
                  {voices.map((v) => (
                    <option key={v.voiceURI} value={v.voiceURI}>
                      {v.name}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Suggested Question Chips */}
            <div className="border-b border-slate-800/80 bg-slate-950/60 px-3 py-2.5">
              <p className="mb-1.5 font-mono text-[10px] uppercase tracking-wider text-slate-500">
                Recruiter Starters
              </p>
              <div className="flex flex-wrap gap-1.5">
                {portfolioData.chatbot.suggestedQuestions.map((question) => (
                  <button
                    key={question}
                    type="button"
                    disabled={loading}
                    onClick={() => void sendMessage(question)}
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

            {voiceNotice && (
              <p className="border-t border-slate-800/80 bg-slate-950 px-3 py-1.5 text-[11px] text-amber-300">
                {voiceNotice}
              </p>
            )}

            {/* Input Form with Voice Mic */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-slate-800 bg-slate-950/80 p-3"
            >
              <button
                type="button"
                onClick={handleToggleMic}
                disabled={loading}
                aria-label={isListening ? "Stop voice input" : "Start voice input"}
                title={isListening ? "Listening..." : "Speak your question"}
                className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                  isListening
                    ? "animate-pulse border-rose-400/60 bg-rose-500/20 text-rose-300"
                    : "border-slate-800 bg-slate-900 text-slate-300 hover:border-sky-400/50 hover:text-white"
                }`}
              >
                {isListening ? (
                  <MicOff className="h-3.5 w-3.5" />
                ) : (
                  <Mic className="h-3.5 w-3.5" />
                )}
              </button>

              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={
                  isListening
                    ? "Listening... speak now"
                    : 'Ask me anything or say "go to projects"...'
                }
                disabled={loading}
                className="flex-1 rounded-xl border border-slate-800 bg-slate-900 px-3 py-2 text-xs text-white placeholder-slate-500 outline-none focus:border-sky-400/60"
              />

              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Send message"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-sky-500 text-slate-950 transition-colors hover:bg-sky-400 disabled:cursor-not-allowed disabled:opacity-40"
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
            <span>Close AI Twin</span>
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
