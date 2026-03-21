"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Problem } from "@/lib/problems/types";
import { checkAnswer } from "@/lib/problems/generator";
import { calculateXP } from "@/lib/xp";
import GlassCard from "@/components/GlassCard";
import AnswerInput from "@/components/AnswerInput";
import HintPanel from "@/components/HintPanel";
import StepReveal from "@/components/StepReveal";

interface ProblemViewProps {
  problem: Problem;
  problemNumber: number;
  totalProblems: number;
  missionName: string;
  totalXP: number;
  onCorrect: (xpEarned: number, hintsUsed: number) => void;
  onNext: () => void;
}

type FeedbackState = "idle" | "correct" | "incorrect";

export default function ProblemView({
  problem,
  problemNumber,
  totalProblems,
  missionName,
  totalXP,
  onCorrect,
  onNext,
}: ProblemViewProps) {
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState<FeedbackState>("idle");
  const [xpEarned, setXpEarned] = useState(0);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [showSteps, setShowSteps] = useState(false);
  const startTimeRef = useRef(Date.now());

  // Reset state when problem changes
  useEffect(() => {
    setAnswer("");
    setFeedback("idle");
    setXpEarned(0);
    setHintsUsed(0);
    setShowHint(false);
    setShowSteps(false);
    startTimeRef.current = Date.now();
  }, [problem]);

  const handleHint = () => {
    if (!showHint) {
      setHintsUsed((h) => h + 1);
    }
    setShowHint((v) => !v);
  };

  const handleSteps = () => {
    setShowSteps((v) => !v);
  };

  const handleCheck = () => {
    if (feedback === "correct" || !answer.trim()) return;

    const isCorrect = checkAnswer(answer, problem.correctAnswer);

    if (isCorrect) {
      const elapsed = Math.round((Date.now() - startTimeRef.current) / 1000);
      const xp = calculateXP({
        correct: true,
        timeSeconds: elapsed,
        hintsUsed,
      });
      setXpEarned(xp);
      setFeedback("correct");
      onCorrect(xp, hintsUsed);
    } else {
      setFeedback("incorrect");
      // Auto-clear the red feedback after 1.5 s so they can try again
      setTimeout(() => {
        setFeedback((f) => (f === "incorrect" ? "idle" : f));
      }, 1500);
    }
  };

  const isCorrect = feedback === "correct";
  const isIncorrect = feedback === "incorrect";

  return (
    <div className="flex flex-col gap-6">
      {/* Context bar */}
      <div className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-navy-card px-5 py-3">
        <div className="flex items-center gap-2">
          <span className="font-[family-name:var(--font-heading)] text-sm font-semibold text-cyan">
            {missionName}
          </span>
          <span className="text-white/20">·</span>
          <span className="font-[family-name:var(--font-body)] text-sm text-gray-400">
            Problem {problemNumber} / {totalProblems}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="font-[family-name:var(--font-body)] text-sm font-medium text-gold">
            {totalXP} XP
          </span>
        </div>
      </div>

      {/* Mission brief */}
      {problem.missionBrief && (
        <GlassCard className="border-cyan/10">
          <div className="flex gap-3">
            <span className="mt-0.5 text-xl" aria-hidden="true">
              📋
            </span>
            <div>
              <p className="mb-1 font-[family-name:var(--font-heading)] text-xs font-semibold uppercase tracking-widest text-cyan/70">
                Mission Brief
              </p>
              <p className="font-[family-name:var(--font-body)] text-sm leading-relaxed text-gray-300">
                {problem.missionBrief}
              </p>
            </div>
          </div>
        </GlassCard>
      )}

      {/* Equation display */}
      <motion.div
        key={problem.question}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="flex items-center justify-center rounded-2xl border border-white/[0.08] bg-navy-card py-10 px-6"
      >
        <p className="text-center font-[family-name:var(--font-heading)] text-2xl font-semibold text-white sm:text-3xl">
          {problem.question}
        </p>
      </motion.div>

      {/* Answer row */}
      <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
        <AnswerInput
          value={answer}
          onChange={setAnswer}
          disabled={isCorrect}
          onSubmit={handleCheck}
        />

        <AnimatePresence mode="wait">
          {!isCorrect ? (
            <motion.button
              key="check"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              whileTap={{ scale: 0.96 }}
              onClick={handleCheck}
              disabled={!answer.trim()}
              className={`rounded-xl px-7 py-3 font-[family-name:var(--font-heading)] text-base font-semibold transition-all duration-200 ${
                answer.trim()
                  ? "bg-cyan text-navy hover:bg-cyan-light hover:shadow-[0_4px_20px_rgba(0,210,255,0.3)]"
                  : "cursor-not-allowed bg-white/10 text-white/30"
              }`}
            >
              Check Answer
            </motion.button>
          ) : (
            <motion.button
              key="next"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              whileTap={{ scale: 0.96 }}
              onClick={onNext}
              className="rounded-xl bg-gold px-7 py-3 font-[family-name:var(--font-heading)] text-base font-semibold text-navy transition-all duration-200 hover:bg-gold-light hover:shadow-[0_4px_20px_rgba(255,215,0,0.3)]"
            >
              Next Problem
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Feedback banner */}
      <AnimatePresence>
        {isCorrect && (
          <motion.div
            key="correct-banner"
            initial={{ opacity: 0, scale: 0.95, y: -6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -6 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            className="flex items-center justify-between rounded-xl border border-green-500/30 bg-green-500/10 px-5 py-4"
          >
            <div className="flex items-center gap-3">
              <span className="text-xl" aria-hidden="true">
                ✓
              </span>
              <div>
                <p className="font-[family-name:var(--font-heading)] font-semibold text-green-400">
                  Correct!
                </p>
                <p className="font-[family-name:var(--font-body)] text-sm text-gray-400">
                  Great work, agent. Keep going.
                </p>
              </div>
            </div>
            <motion.span
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.15, type: "spring", stiffness: 300 }}
              className="font-[family-name:var(--font-heading)] text-xl font-bold text-gold"
            >
              +{xpEarned} XP
            </motion.span>
          </motion.div>
        )}

        {isIncorrect && (
          <motion.div
            key="incorrect-banner"
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: [0, 1, 1, 1, 0.9], x: [- 6, 0, -4, 4, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="flex items-center gap-3 rounded-xl border border-red-500/30 bg-red-500/10 px-5 py-4"
          >
            <span className="text-xl" aria-hidden="true">
              ✗
            </span>
            <div>
              <p className="font-[family-name:var(--font-heading)] font-semibold text-red-400">
                Not quite — try again!
              </p>
              <p className="font-[family-name:var(--font-body)] text-sm text-gray-400">
                Use a hint or reveal steps if you need help.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hint & Steps panels */}
      <div className="flex flex-col gap-3">
        <HintPanel hint={problem.hint} visible={showHint} />
        <StepReveal steps={problem.steps} visible={showSteps} />
      </div>

      {/* Help bar */}
      <div className="flex items-center justify-center gap-3 border-t border-white/[0.06] pt-4">
        <button
          onClick={handleHint}
          className={`flex items-center gap-2 rounded-xl border px-5 py-2.5 font-[family-name:var(--font-body)] text-sm font-medium transition-all duration-200 ${
            showHint
              ? "border-gold/40 bg-gold/10 text-gold"
              : "border-white/10 text-gray-400 hover:border-gold/30 hover:text-gold"
          }`}
        >
          <span aria-hidden="true">💡</span> Hint
        </button>

        <button
          onClick={handleSteps}
          className={`flex items-center gap-2 rounded-xl border px-5 py-2.5 font-[family-name:var(--font-body)] text-sm font-medium transition-all duration-200 ${
            showSteps
              ? "border-cyan/40 bg-cyan/10 text-cyan"
              : "border-white/10 text-gray-400 hover:border-cyan/30 hover:text-cyan"
          }`}
        >
          <span aria-hidden="true">📖</span> Steps
        </button>

        <button
          disabled
          title="AI Coach — coming soon"
          className="flex cursor-not-allowed items-center gap-2 rounded-xl border border-white/[0.06] px-5 py-2.5 font-[family-name:var(--font-body)] text-sm font-medium text-gray-600"
        >
          <span aria-hidden="true">🤖</span> Ask Coach
        </button>
      </div>
    </div>
  );
}
