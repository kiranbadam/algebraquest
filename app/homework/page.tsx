"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import CoachChat from "@/components/CoachChat";
import PhotoCapture from "@/components/PhotoCapture";

type Mode = "select" | "type" | "photo" | "chat";

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 100, damping: 14, delay: i * 0.1 },
  }),
};

const panelVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: "easeOut" as const } },
  exit: { opacity: 0, y: -12, transition: { duration: 0.2 } },
};

export default function HomeworkPage() {
  const [mode, setMode] = useState<Mode>("select");
  const [typedProblem, setTypedProblem] = useState("");
  const [activeProblem, setActiveProblem] = useState("");

  function startChat(problem: string) {
    setActiveProblem(problem);
    setMode("chat");
  }

  function handleReset() {
    setMode("select");
    setTypedProblem("");
    setActiveProblem("");
  }

  return (
    <div className="relative min-h-screen overflow-hidden" style={{ background: "var(--color-navy)" }}>
      {/* Background decorative glows */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-cyan/5 blur-[120px]" />
        <div className="absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full bg-gold/5 blur-[120px]" />
        <div className="absolute top-1/2 left-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan/3 blur-[160px]" />
      </div>

      <div className="relative mx-auto max-w-3xl px-4 py-10 sm:py-16">
        {/* Back link */}
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Link
            href="/"
            className="group inline-flex items-center gap-2 text-sm text-gray-400 transition-colors duration-200 hover:text-cyan"
          >
            <span className="transition-transform duration-200 group-hover:-translate-x-1">&#8592;</span>
            Back to Mission HQ
          </Link>
        </motion.div>

        {/* Page header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="mt-8 mb-10"
        >
          <p
            className="mb-1 text-sm font-medium uppercase tracking-widest"
            style={{ color: "rgba(0,210,255,0.7)", fontFamily: "var(--font-heading)" }}
          >
            Homework Helper
          </p>
          <h1
            className="text-3xl font-bold tracking-tight sm:text-4xl text-gradient"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Get Unstuck, Agent
          </h1>
          <p className="mt-3 text-base leading-relaxed text-gray-400 max-w-xl">
            Share your homework problem and Agent Coach will guide you through it step by step — without giving away the answer.
          </p>
          <div className="mt-6 h-px w-full" style={{ background: "linear-gradient(to right, rgba(0,210,255,0.3), rgba(255,255,255,0.1), transparent)" }} />
        </motion.div>

        {/* State machine panels */}
        <AnimatePresence mode="wait">
          {/* ── Selection screen ── */}
          {mode === "select" && (
            <motion.div
              key="select"
              variants={panelVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="grid gap-5 sm:grid-cols-2"
            >
              {/* Type card */}
              <motion.button
                custom={0}
                variants={cardVariants}
                initial="hidden"
                animate="visible"
                onClick={() => setMode("type")}
                className="group relative overflow-hidden rounded-2xl border p-7 text-left transition-all duration-300 hover:border-cyan/40 hover:-translate-y-1 hover:shadow-[0_8px_40px_rgba(0,210,255,0.12)]"
                style={{
                  background: "rgba(17,24,39,0.8)",
                  borderColor: "rgba(0,210,255,0.18)",
                  backdropFilter: "blur(10px)",
                }}
              >
                {/* shimmer overlay */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.03] to-transparent opacity-0 group-hover:opacity-100 group-hover:animate-shimmer transition-opacity duration-300" />

                <span className="block text-5xl mb-4 select-none" aria-hidden>
                  ⌨️
                </span>
                <h2
                  className="text-lg font-bold tracking-tight mb-2"
                  style={{ fontFamily: "var(--font-heading)", color: "var(--color-foreground)" }}
                >
                  Type a Problem
                </h2>
                <p className="text-sm leading-relaxed text-gray-400 group-hover:text-gray-300 transition-colors duration-200">
                  Type or paste your algebra problem and let Coach guide you through it.
                </p>
                <div className="mt-5 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium border transition-all duration-200 group-hover:bg-cyan group-hover:text-navy group-hover:border-cyan"
                  style={{
                    background: "rgba(0,210,255,0.1)",
                    color: "var(--color-cyan)",
                    borderColor: "rgba(0,210,255,0.25)",
                    fontFamily: "var(--font-heading)",
                    letterSpacing: "0.05em",
                  }}
                >
                  Type &rarr;
                </div>
              </motion.button>

              {/* Photo card */}
              <motion.button
                custom={1}
                variants={cardVariants}
                initial="hidden"
                animate="visible"
                onClick={() => setMode("photo")}
                className="group relative overflow-hidden rounded-2xl border p-7 text-left transition-all duration-300 hover:border-cyan/40 hover:-translate-y-1 hover:shadow-[0_8px_40px_rgba(0,210,255,0.12)]"
                style={{
                  background: "rgba(17,24,39,0.8)",
                  borderColor: "rgba(0,210,255,0.18)",
                  backdropFilter: "blur(10px)",
                }}
              >
                {/* shimmer overlay */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.03] to-transparent opacity-0 group-hover:opacity-100 group-hover:animate-shimmer transition-opacity duration-300" />

                <span className="block text-5xl mb-4 select-none" aria-hidden>
                  📷
                </span>
                <h2
                  className="text-lg font-bold tracking-tight mb-2"
                  style={{ fontFamily: "var(--font-heading)", color: "var(--color-foreground)" }}
                >
                  Snap a Photo
                </h2>
                <p className="text-sm leading-relaxed text-gray-400 group-hover:text-gray-300 transition-colors duration-200">
                  Capture your homework sheet and Coach will extract and solve it with you.
                </p>
                <div className="mt-5 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium border transition-all duration-200 group-hover:bg-cyan group-hover:text-navy group-hover:border-cyan"
                  style={{
                    background: "rgba(0,210,255,0.1)",
                    color: "var(--color-cyan)",
                    borderColor: "rgba(0,210,255,0.25)",
                    fontFamily: "var(--font-heading)",
                    letterSpacing: "0.05em",
                  }}
                >
                  Snap &rarr;
                </div>
              </motion.button>
            </motion.div>
          )}

          {/* ── Type path ── */}
          {mode === "type" && (
            <motion.div
              key="type"
              variants={panelVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="flex flex-col gap-5"
            >
              <button
                onClick={() => setMode("select")}
                className="self-start text-sm text-gray-400 hover:text-cyan transition-colors duration-150 flex items-center gap-1"
              >
                <span>&#8592;</span> Back
              </button>

              <div
                className="rounded-2xl border p-6"
                style={{
                  background: "rgba(17,24,39,0.8)",
                  borderColor: "rgba(0,210,255,0.18)",
                  backdropFilter: "blur(10px)",
                }}
              >
                <label
                  htmlFor="problem-input"
                  className="block text-sm font-semibold mb-3 tracking-widest"
                  style={{
                    fontFamily: "var(--font-heading)",
                    color: "var(--color-cyan)",
                    letterSpacing: "0.1em",
                  }}
                >
                  YOUR PROBLEM
                </label>
                <textarea
                  id="problem-input"
                  value={typedProblem}
                  onChange={(e) => setTypedProblem(e.target.value)}
                  placeholder="e.g. Solve for x: 3x + 7 = 22"
                  rows={4}
                  className="w-full rounded-xl px-4 py-3 text-sm outline-none resize-none transition-all duration-150"
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(0,210,255,0.2)",
                    color: "var(--color-foreground)",
                    fontFamily: "var(--font-body)",
                  }}
                  onFocus={(e) => { e.currentTarget.style.borderColor = "rgba(0,210,255,0.5)"; }}
                  onBlur={(e) => { e.currentTarget.style.borderColor = "rgba(0,210,255,0.2)"; }}
                />

                <button
                  onClick={() => startChat(typedProblem.trim())}
                  disabled={!typedProblem.trim()}
                  className="mt-4 w-full rounded-xl py-3 text-sm font-bold tracking-wide transition-all duration-150 disabled:opacity-40 disabled:cursor-not-allowed hover:brightness-110"
                  style={{
                    background: "var(--color-cyan)",
                    color: "var(--color-navy)",
                    fontFamily: "var(--font-heading)",
                    letterSpacing: "0.08em",
                  }}
                >
                  START COACHING SESSION
                </button>
              </div>
            </motion.div>
          )}

          {/* ── Photo path ── */}
          {mode === "photo" && (
            <motion.div
              key="photo"
              variants={panelVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="flex flex-col gap-5"
            >
              <button
                onClick={() => setMode("select")}
                className="self-start text-sm text-gray-400 hover:text-cyan transition-colors duration-150 flex items-center gap-1"
              >
                <span>&#8592;</span> Back
              </button>

              <div
                className="rounded-2xl border p-6 flex flex-col items-center"
                style={{
                  background: "rgba(17,24,39,0.8)",
                  borderColor: "rgba(0,210,255,0.18)",
                  backdropFilter: "blur(10px)",
                }}
              >
                <p
                  className="block text-sm font-semibold mb-5 tracking-widest self-start"
                  style={{
                    fontFamily: "var(--font-heading)",
                    color: "var(--color-cyan)",
                    letterSpacing: "0.1em",
                  }}
                >
                  SCAN YOUR HOMEWORK
                </p>

                <PhotoCapture
                  onProblemExtracted={(problem) => startChat(problem)}
                />
              </div>
            </motion.div>
          )}

          {/* ── Coaching chat ── */}
          {mode === "chat" && (
            <motion.div
              key="chat"
              variants={panelVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="flex flex-col gap-4"
            >
              {/* Problem context card */}
              <div
                className="rounded-xl border px-4 py-3 flex items-start gap-3"
                style={{
                  background: "rgba(0,210,255,0.05)",
                  borderColor: "rgba(0,210,255,0.2)",
                }}
              >
                <span className="text-xl select-none mt-0.5" aria-hidden>📋</span>
                <div className="flex-1 min-w-0">
                  <p
                    className="text-xs font-bold tracking-widest mb-1"
                    style={{
                      fontFamily: "var(--font-heading)",
                      color: "var(--color-cyan)",
                      letterSpacing: "0.1em",
                    }}
                  >
                    MISSION PROBLEM
                  </p>
                  <p className="text-sm leading-relaxed text-gray-300 break-words whitespace-pre-wrap">
                    {activeProblem}
                  </p>
                </div>
                <button
                  onClick={handleReset}
                  title="Start over"
                  className="text-xs text-gray-500 hover:text-cyan transition-colors duration-150 flex-shrink-0"
                  style={{ fontFamily: "var(--font-heading)", letterSpacing: "0.06em" }}
                >
                  NEW
                </button>
              </div>

              {/* Coach chat panel */}
              <div
                className="rounded-2xl border overflow-hidden"
                style={{
                  borderColor: "rgba(0,210,255,0.18)",
                  height: "520px",
                }}
              >
                <CoachChat
                  problemContext={activeProblem}
                  onClose={handleReset}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
