"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Message {
  role: "user" | "assistant";
  content: string;
}

interface CoachChatProps {
  problemContext: string;
  onClose: () => void;
}

export default function CoachChat({ problemContext, onClose }: CoachChatProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Welcome, Agent! I'm here to help you crack this mission. What part of the problem would you like to tackle first?",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Scroll to the latest message whenever messages change
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  // Focus input on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  async function sendMessage() {
    const trimmed = input.trim();
    if (!trimmed || isLoading) return;

    const userMessage: Message = { role: "user", content: trimmed };
    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInput("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/coach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: updatedMessages,
          problemContext,
        }),
      });

      const data = await res.json();
      const assistantMessage: Message = {
        role: "assistant",
        content:
          data.response ??
          "HQ is offline right now. Keep working through it, Agent — you've got this!",
      };
      setMessages((prev) => [...prev, assistantMessage]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Signal lost, Agent! Check your connection and try again.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  }

  const messageVariants = {
    hidden: { opacity: 0, y: 12 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.2, ease: "easeOut" as const } },
  };

  return (
    <div
      className="flex flex-col"
      style={{
        background: "var(--color-navy)",
        height: "100%",
        minHeight: 0,
      }}
    >
      {/* Header */}
      <div
        className="flex items-center justify-between px-5 py-4 border-b"
        style={{ borderColor: "rgba(0,210,255,0.15)" }}
      >
        <div className="flex items-center gap-3">
          <span
            className="text-xl font-bold tracking-widest"
            style={{
              fontFamily: "var(--font-heading)",
              color: "var(--color-cyan)",
              letterSpacing: "0.12em",
            }}
          >
            AGENT COACH
          </span>
          <span
            className="text-xs px-2 py-0.5 rounded-full"
            style={{
              background: "rgba(0,210,255,0.12)",
              color: "var(--color-cyan)",
              fontFamily: "var(--font-heading)",
              letterSpacing: "0.08em",
            }}
          >
            LIVE
          </span>
        </div>
        <button
          onClick={onClose}
          aria-label="Close coach chat"
          className="text-gray-400 hover:text-white transition-colors duration-150 text-lg font-bold leading-none"
        >
          ×
        </button>
      </div>

      {/* Message list */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3" style={{ minHeight: 0 }}>
        <AnimatePresence initial={false}>
          {messages.map((msg, idx) => (
            <motion.div
              key={idx}
              variants={messageVariants}
              initial="hidden"
              animate="visible"
              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              {msg.role === "assistant" ? (
                // Coach bubble — glass card style
                <div
                  className="glass rounded-2xl rounded-tl-sm px-4 py-3 max-w-[85%]"
                  style={{ border: "1px solid rgba(0,210,255,0.15)" }}
                >
                  <span
                    className="block text-xs font-bold mb-1.5 tracking-widest"
                    style={{
                      fontFamily: "var(--font-heading)",
                      color: "var(--color-cyan)",
                      letterSpacing: "0.1em",
                    }}
                  >
                    COACH
                  </span>
                  <p
                    className="text-sm leading-relaxed"
                    style={{
                      fontFamily: "var(--font-body)",
                      color: "var(--color-foreground)",
                    }}
                  >
                    {msg.content}
                  </p>
                </div>
              ) : (
                // Student bubble — cyan tint, right-aligned
                <div
                  className="rounded-2xl rounded-tr-sm px-4 py-3 max-w-[85%]"
                  style={{
                    background: "rgba(0,210,255,0.12)",
                    border: "1px solid rgba(0,210,255,0.25)",
                  }}
                >
                  <p
                    className="text-sm leading-relaxed"
                    style={{
                      fontFamily: "var(--font-body)",
                      color: "var(--color-foreground)",
                    }}
                  >
                    {msg.content}
                  </p>
                </div>
              )}
            </motion.div>
          ))}

          {/* Loading indicator */}
          {isLoading && (
            <motion.div
              key="loading"
              variants={messageVariants}
              initial="hidden"
              animate="visible"
              className="flex justify-start"
            >
              <div
                className="glass rounded-2xl rounded-tl-sm px-4 py-3"
                style={{ border: "1px solid rgba(0,210,255,0.15)" }}
              >
                <span
                  className="block text-xs font-bold mb-1.5 tracking-widest"
                  style={{
                    fontFamily: "var(--font-heading)",
                    color: "var(--color-cyan)",
                    letterSpacing: "0.1em",
                  }}
                >
                  COACH
                </span>
                <div className="flex gap-1.5 items-center h-4">
                  {[0, 1, 2].map((i) => (
                    <motion.span
                      key={i}
                      className="block w-1.5 h-1.5 rounded-full"
                      style={{ background: "var(--color-cyan)" }}
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{
                        duration: 1,
                        repeat: Infinity,
                        delay: i * 0.2,
                      }}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div ref={bottomRef} />
      </div>

      {/* Input bar */}
      <div
        className="px-4 py-3 border-t flex gap-2"
        style={{ borderColor: "rgba(0,210,255,0.15)" }}
      >
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask your coach…"
          disabled={isLoading}
          className="flex-1 rounded-xl px-4 py-2.5 text-sm outline-none transition-all duration-150"
          style={{
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(0,210,255,0.2)",
            color: "var(--color-foreground)",
            fontFamily: "var(--font-body)",
          }}
          onFocus={(e) => {
            e.currentTarget.style.borderColor = "rgba(0,210,255,0.5)";
          }}
          onBlur={(e) => {
            e.currentTarget.style.borderColor = "rgba(0,210,255,0.2)";
          }}
        />
        <button
          onClick={sendMessage}
          disabled={isLoading || !input.trim()}
          aria-label="Send message"
          className="rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-150 disabled:opacity-40 disabled:cursor-not-allowed"
          style={{
            fontFamily: "var(--font-heading)",
            background: "var(--color-cyan)",
            color: "var(--color-navy)",
            letterSpacing: "0.04em",
          }}
        >
          Send
        </button>
      </div>
    </div>
  );
}
