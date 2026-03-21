"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import GlassCard from "@/components/GlassCard";

type State = "idle" | "loading" | "success" | "error";

export default function ParentJoinPage() {
  const [code, setCode] = useState("");
  const [state, setState] = useState<State>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const isValid = code.trim().length >= 6;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!isValid) return;

    setState("loading");
    setErrorMsg("");

    // TODO: Replace with real API call once auth is in place:
    //   const res = await fetch("/api/parent/accept-invite", {
    //     method: "POST",
    //     headers: { "Content-Type": "application/json" },
    //     body: JSON.stringify({ inviteCode: code.trim().toUpperCase() }),
    //   });
    //   if (!res.ok) { setState("error"); setErrorMsg("Invalid or expired code."); return; }
    //   setState("success");

    // Demo delay to simulate network request
    await new Promise((r) => setTimeout(r, 1200));

    // For now: any 6+ character code is accepted (UI-only demo)
    if (code.trim().toUpperCase() === "INVALID") {
      setState("error");
      setErrorMsg("That invite code wasn't found. Please double-check with your student.");
    } else {
      setState("success");
    }
  }

  function handleReset() {
    setCode("");
    setState("idle");
    setErrorMsg("");
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-navy">
      {/* Background glows */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-cyan/5 blur-[120px]" />
        <div className="absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full bg-gold/5 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-lg px-4 py-12 sm:py-20">
        {/* Back link */}
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Link
            href="/parent"
            className="group inline-flex items-center gap-2 text-sm text-gray-400 transition-colors duration-200 hover:text-cyan"
          >
            <span className="transition-transform duration-200 group-hover:-translate-x-1">&#8592;</span>
            Parent Dashboard
          </Link>
        </motion.div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-8 mb-8 text-center"
        >
          <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan/10 text-4xl">
            🔗
          </div>
          <h1
            className="text-3xl font-bold tracking-tight sm:text-4xl text-gradient"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Link Your Account
          </h1>
          <p className="mt-3 text-base leading-relaxed text-gray-400">
            Enter the invite code your student shared with you to connect your parent account.
          </p>
        </motion.div>

        {/* Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <GlassCard>
            <AnimatePresence mode="wait">
              {/* ── Success state ── */}
              {state === "success" ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="flex flex-col items-center gap-4 py-4 text-center"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-500/15 text-4xl">
                    ✅
                  </div>
                  <div>
                    <h2
                      className="text-xl font-bold text-foreground"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      Account linked!
                    </h2>
                    <p className="mt-2 text-sm text-gray-400">
                      You can now view your student&apos;s progress from the Parent Dashboard.
                    </p>
                  </div>
                  <Link
                    href="/parent"
                    className="mt-2 inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-bold tracking-wide transition-all duration-150 hover:brightness-110"
                    style={{
                      background: "var(--color-cyan)",
                      color: "var(--color-navy)",
                      fontFamily: "var(--font-heading)",
                    }}
                  >
                    View Dashboard &#8594;
                  </Link>
                  <button
                    onClick={handleReset}
                    className="text-xs text-gray-500 hover:text-gray-300 transition-colors duration-150"
                  >
                    Link another student
                  </button>
                </motion.div>
              ) : (
                /* ── Form state ── */
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col gap-5"
                >
                  <div>
                    <label
                      htmlFor="invite-code"
                      className="block text-xs font-bold uppercase tracking-widest mb-2"
                      style={{
                        fontFamily: "var(--font-heading)",
                        color: "var(--color-cyan)",
                        letterSpacing: "0.1em",
                      }}
                    >
                      Invite Code
                    </label>
                    <input
                      id="invite-code"
                      type="text"
                      value={code}
                      onChange={(e) => {
                        setCode(e.target.value.toUpperCase());
                        if (state === "error") setState("idle");
                      }}
                      placeholder="e.g. AQ-X7K3M2"
                      maxLength={20}
                      autoComplete="off"
                      className="w-full rounded-xl px-4 py-3 text-base font-mono tracking-widest outline-none transition-all duration-150"
                      style={{
                        background: "rgba(255,255,255,0.04)",
                        border: `1px solid ${state === "error" ? "rgba(239,68,68,0.6)" : "rgba(0,210,255,0.2)"}`,
                        color: "var(--color-foreground)",
                      }}
                      onFocus={(e) => {
                        if (state !== "error") e.currentTarget.style.borderColor = "rgba(0,210,255,0.5)";
                      }}
                      onBlur={(e) => {
                        if (state !== "error") e.currentTarget.style.borderColor = "rgba(0,210,255,0.2)";
                      }}
                    />
                    {/* Error message */}
                    <AnimatePresence>
                      {state === "error" && errorMsg && (
                        <motion.p
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          className="mt-2 text-xs text-red-400"
                        >
                          {errorMsg}
                        </motion.p>
                      )}
                    </AnimatePresence>
                    {/* Validation hint */}
                    {!isValid && code.length > 0 && state !== "error" && (
                      <p className="mt-2 text-xs text-gray-500">
                        Code must be at least 6 characters.
                      </p>
                    )}
                  </div>

                  {/* How to get a code */}
                  <div
                    className="rounded-xl border px-4 py-3 text-xs text-gray-400 leading-relaxed"
                    style={{
                      background: "rgba(0,210,255,0.04)",
                      borderColor: "rgba(0,210,255,0.12)",
                    }}
                  >
                    <span className="font-semibold text-cyan">How to get a code: </span>
                    Ask your student to open AlgebraQuest, go to their Profile page, and tap{" "}
                    <span className="font-semibold text-foreground">&ldquo;Share with Parent&rdquo;</span>.
                  </div>

                  <button
                    type="submit"
                    disabled={!isValid || state === "loading"}
                    className="w-full rounded-xl py-3 text-sm font-bold tracking-wide transition-all duration-150 disabled:opacity-40 disabled:cursor-not-allowed hover:brightness-110 flex items-center justify-center gap-2"
                    style={{
                      background: "var(--color-cyan)",
                      color: "var(--color-navy)",
                      fontFamily: "var(--font-heading)",
                      letterSpacing: "0.08em",
                    }}
                  >
                    {state === "loading" ? (
                      <>
                        <span className="inline-block h-4 w-4 rounded-full border-2 border-navy/30 border-t-navy animate-spin" />
                        Linking...
                      </>
                    ) : (
                      "Link Account"
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </GlassCard>
        </motion.div>

        {/* Footer note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-6 text-center text-xs text-gray-600"
        >
          Parent access is read-only. You can view progress but cannot modify your student&apos;s work.
        </motion.p>
      </div>
    </div>
  );
}
