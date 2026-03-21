"use client";

import { useState, useEffect, useCallback, useRef, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import "@/lib/problems/index"; // registers all templates
import { generateProblem, checkAnswer } from "@/lib/problems/generator";
import { units } from "@/data/curriculum";
import type { Problem } from "@/lib/problems/types";
import GlassCard from "@/components/GlassCard";
import QuizTimer from "@/components/QuizTimer";
import StepReveal from "@/components/StepReveal";

// ── Types ────────────────────────────────────────────────────────────────────

interface QuizQuestion {
  problem: Problem;
  topicId: string;
  topicName: string;
}

interface AttemptRecord {
  question: QuizQuestion;
  studentAnswer: string;
  correct: boolean;
  skipped: boolean; // time ran out
}

type QuizPhase = "active" | "results";

// ── Helpers ──────────────────────────────────────────────────────────────────

function getTopicName(topicId: string): string {
  for (const unit of units) {
    const topic = unit.topics.find((t) => t.id === topicId);
    if (topic) return topic.name;
  }
  return topicId;
}

/** Build a shuffled list of topicIds distributed evenly across N slots. */
function buildTopicSequence(topicIds: string[], count: number): string[] {
  if (topicIds.length === 0) return [];
  const sequence: string[] = [];
  for (let i = 0; i < count; i++) {
    sequence.push(topicIds[i % topicIds.length]);
  }
  // Fisher-Yates shuffle
  for (let i = sequence.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [sequence[i], sequence[j]] = [sequence[j], sequence[i]];
  }
  return sequence;
}

/** Generate all quiz questions up-front. */
function buildQuiz(topicIds: string[], count: number): QuizQuestion[] {
  const sequence = buildTopicSequence(topicIds, count);
  return sequence.map((topicId) => ({
    problem: generateProblem(topicId, 2), // mid-level (2) for test prep
    topicId,
    topicName: getTopicName(topicId),
  }));
}

// ── Results screen ───────────────────────────────────────────────────────────

interface ResultsProps {
  attempts: AttemptRecord[];
  timeTakenSeconds: number;
  onTryAgain: () => void;
  onBackToSetup: () => void;
}

function ResultsScreen({ attempts, timeTakenSeconds, onTryAgain, onBackToSetup }: ResultsProps) {
  const [reviewMode, setReviewMode] = useState(false);
  const [revealStepsFor, setRevealStepsFor] = useState<number | null>(null);

  const total = attempts.length;
  const correct = attempts.filter((a) => a.correct).length;
  const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
  const minutes = Math.floor(timeTakenSeconds / 60);
  const secs = timeTakenSeconds % 60;
  const timeStr = minutes > 0 ? `${minutes}m ${secs}s` : `${secs}s`;

  // Per-topic breakdown
  const topicMap = new Map<string, { name: string; correct: number; total: number }>();
  for (const attempt of attempts) {
    const key = attempt.question.topicId;
    const existing = topicMap.get(key) ?? { name: attempt.question.topicName, correct: 0, total: 0 };
    topicMap.set(key, {
      name: existing.name,
      correct: existing.correct + (attempt.correct ? 1 : 0),
      total: existing.total + 1,
    });
  }

  const wrongAttempts = attempts.filter((a) => !a.correct);

  const emoji = pct >= 90 ? "🎖️" : pct >= 70 ? "🌟" : pct >= 50 ? "💪" : "📚";

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        {/* Score card */}
        <GlassCard className="mb-6 text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.15, type: "spring", stiffness: 200 }}
            className="mb-4 text-5xl"
          >
            {emoji}
          </motion.div>
          <h1 className="mb-1 font-[family-name:var(--font-heading)] text-3xl font-bold text-white">
            Quiz Complete!
          </h1>
          <p className="mb-6 font-[family-name:var(--font-body)] text-gray-400">
            Here&apos;s how you did
          </p>

          <div className="mb-6 grid grid-cols-3 gap-3">
            <div className="rounded-xl border border-white/[0.06] bg-navy p-4">
              <p className="font-[family-name:var(--font-heading)] text-2xl font-bold text-white">
                {correct}/{total}
              </p>
              <p className="font-[family-name:var(--font-body)] text-xs text-gray-500">Score</p>
            </div>
            <div className="rounded-xl border border-cyan/20 bg-cyan/5 p-4">
              <p className="font-[family-name:var(--font-heading)] text-2xl font-bold text-cyan">
                {pct}%
              </p>
              <p className="font-[family-name:var(--font-body)] text-xs text-gray-500">Accuracy</p>
            </div>
            <div className="rounded-xl border border-white/[0.06] bg-navy p-4">
              <p className="font-[family-name:var(--font-heading)] text-2xl font-bold text-gold">
                {timeStr}
              </p>
              <p className="font-[family-name:var(--font-body)] text-xs text-gray-500">Time</p>
            </div>
          </div>

          {/* Per-topic breakdown */}
          <div className="mb-6 space-y-2 text-left">
            <p className="font-[family-name:var(--font-heading)] text-sm font-semibold text-gray-400">
              Topic Breakdown
            </p>
            {Array.from(topicMap.entries()).map(([id, data]) => {
              const topicPct = Math.round((data.correct / data.total) * 100);
              return (
                <div key={id} className="flex items-center justify-between gap-3">
                  <span className="font-[family-name:var(--font-body)] text-sm text-gray-300 truncate">
                    {data.name}
                  </span>
                  <div className="flex items-center gap-2 shrink-0">
                    <div className="h-1.5 w-24 overflow-hidden rounded-full bg-white/[0.06]">
                      <div
                        className={`h-full rounded-full transition-all ${
                          topicPct >= 70 ? "bg-cyan" : "bg-gold"
                        }`}
                        style={{ width: `${topicPct}%` }}
                      />
                    </div>
                    <span className="font-[family-name:var(--font-body)] text-xs text-gray-400 w-12 text-right">
                      {data.correct}/{data.total}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Action buttons */}
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
            {wrongAttempts.length > 0 && (
              <button
                onClick={() => setReviewMode(true)}
                className="rounded-xl border border-gold/30 bg-gold/10 px-6 py-3 font-[family-name:var(--font-heading)] text-sm font-semibold text-gold transition-all duration-200 hover:bg-gold/20"
              >
                Review {wrongAttempts.length} Mistake{wrongAttempts.length !== 1 ? "s" : ""}
              </button>
            )}
            <button
              onClick={onTryAgain}
              className="rounded-xl bg-cyan px-6 py-3 font-[family-name:var(--font-heading)] text-sm font-semibold text-navy transition-all duration-200 hover:bg-cyan-light"
            >
              Try Again
            </button>
            <button
              onClick={onBackToSetup}
              className="rounded-xl border border-white/10 px-6 py-3 font-[family-name:var(--font-heading)] text-sm font-semibold text-gray-300 transition-all duration-200 hover:border-white/20 hover:text-white"
            >
              Back to Setup
            </button>
          </div>
        </GlassCard>

        {/* Review mistakes */}
        <AnimatePresence>
          {reviewMode && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
            >
              <h2 className="mb-4 font-[family-name:var(--font-heading)] text-xl font-bold text-white">
                Mistakes Review
              </h2>
              <div className="space-y-4">
                {wrongAttempts.map((attempt, idx) => (
                  <GlassCard key={idx} className="!p-5">
                    <div className="mb-1 flex items-center justify-between gap-2">
                      <span className="font-[family-name:var(--font-body)] text-xs text-gray-500">
                        {attempt.question.topicName}
                      </span>
                      <span className="rounded-full border border-red-500/30 bg-red-500/10 px-2 py-0.5 font-[family-name:var(--font-body)] text-xs text-red-400">
                        {attempt.skipped ? "Timed out" : "Incorrect"}
                      </span>
                    </div>

                    <p className="mb-3 font-[family-name:var(--font-heading)] text-base font-semibold text-white">
                      {attempt.question.problem.question}
                    </p>

                    <div className="mb-3 flex flex-wrap gap-4 text-sm">
                      {!attempt.skipped && attempt.studentAnswer && (
                        <span className="text-red-400">
                          Your answer: <span className="font-mono font-semibold">{attempt.studentAnswer}</span>
                        </span>
                      )}
                      <span className="text-green-400">
                        Correct: <span className="font-mono font-semibold">{attempt.question.problem.correctAnswer}</span>
                      </span>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() =>
                          setRevealStepsFor(revealStepsFor === idx ? null : idx)
                        }
                        className="font-[family-name:var(--font-body)] text-xs font-medium text-cyan hover:text-cyan-light transition-colors"
                      >
                        {revealStepsFor === idx ? "Hide Steps" : "Show Steps"}
                      </button>
                    </div>

                    <div className="mt-2">
                      <StepReveal
                        steps={attempt.question.problem.steps}
                        visible={revealStepsFor === idx}
                      />
                    </div>
                  </GlassCard>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

// ── Main quiz component (reads URL params) ────────────────────────────────────

function QuizContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const topicsParam = searchParams.get("topics") ?? "";
  const countParam = searchParams.get("count") ?? "10";
  const timedParam = searchParams.get("timed") ?? "1";

  const topicIds = topicsParam.split(",").filter(Boolean);
  const questionCount = Math.min(Math.max(parseInt(countParam, 10) || 10, 1), 20);
  const isTimed = timedParam === "1";
  const SECONDS_PER_QUESTION = 60;

  // Build the quiz once on mount
  const [questions] = useState<QuizQuestion[]>(() => {
    if (topicIds.length === 0) return [];
    return buildQuiz(topicIds, questionCount);
  });

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState<"idle" | "correct" | "incorrect">("idle");
  const [attempts, setAttempts] = useState<AttemptRecord[]>([]);
  const [phase, setPhase] = useState<QuizPhase>("active");
  const [timerKey, setTimerKey] = useState(0); // bump to reset timer
  const [timerRunning, setTimerRunning] = useState(isTimed);
  const startTimeRef = useRef(Date.now());

  const currentQuestion = questions[currentIndex] ?? null;

  // Redirect if no valid topics
  useEffect(() => {
    if (questions.length === 0) {
      router.replace("/test-prep");
    }
  }, [questions, router]);

  const finishQuiz = useCallback(
    (finalAttempts: AttemptRecord[]) => {
      setAttempts(finalAttempts);
      setPhase("results");
    },
    []
  );

  const advanceOrFinish = useCallback(
    (record: AttemptRecord, currentAttempts: AttemptRecord[]) => {
      const allAttempts = [...currentAttempts, record];
      if (allAttempts.length >= questions.length) {
        finishQuiz(allAttempts);
      } else {
        setCurrentIndex((i) => i + 1);
        setAnswer("");
        setFeedback("idle");
        setTimerKey((k) => k + 1);
        setTimerRunning(isTimed);
      }
    },
    [questions.length, finishQuiz, isTimed]
  );

  const handleCheck = useCallback(() => {
    if (!currentQuestion || feedback === "correct" || !answer.trim()) return;

    const isCorrect = checkAnswer(answer, currentQuestion.problem.correctAnswer);

    if (isCorrect) {
      setTimerRunning(false);
      setFeedback("correct");
    } else {
      setFeedback("incorrect");
      // Auto-clear red after 1.5s
      setTimeout(() => {
        setFeedback((f) => (f === "incorrect" ? "idle" : f));
      }, 1500);
    }
  }, [currentQuestion, feedback, answer]);

  const handleNext = useCallback(() => {
    if (!currentQuestion || feedback !== "correct") return;
    const record: AttemptRecord = {
      question: currentQuestion,
      studentAnswer: answer,
      correct: true,
      skipped: false,
    };
    advanceOrFinish(record, attempts);
  }, [currentQuestion, feedback, answer, attempts, advanceOrFinish]);

  const handleTimeUp = useCallback(() => {
    if (!currentQuestion) return;
    setTimerRunning(false);
    // Mark as skipped and auto-advance
    const record: AttemptRecord = {
      question: currentQuestion,
      studentAnswer: answer,
      correct: false,
      skipped: true,
    };
    // Brief pause so user sees the timer hit 0
    setTimeout(() => {
      advanceOrFinish(record, attempts);
    }, 600);
  }, [currentQuestion, answer, attempts, advanceOrFinish]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      if (feedback === "correct") {
        handleNext();
      } else {
        handleCheck();
      }
    }
  };

  // ── Results phase ──────────────────────────────────────────────────────────

  if (phase === "results") {
    const elapsed = Math.round((Date.now() - startTimeRef.current) / 1000);
    return (
      <ResultsScreen
        attempts={attempts}
        timeTakenSeconds={elapsed}
        onTryAgain={() => router.replace(window.location.href)}
        onBackToSetup={() => router.push("/test-prep")}
      />
    );
  }

  if (!currentQuestion) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-cyan border-t-transparent" />
      </div>
    );
  }

  const progress = currentIndex / questions.length;

  // ── Active quiz ──────────────────────────────────────────────────────────

  return (
    <div className="relative min-h-screen bg-navy">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 left-1/2 h-[400px] w-[400px] -translate-x-1/2 rounded-full bg-cyan/4 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-2xl px-4 py-10">
        {/* Top bar: timer (if timed) + progress */}
        <div className="mb-6 space-y-3">
          {isTimed && (
            <QuizTimer
              key={timerKey}
              seconds={SECONDS_PER_QUESTION}
              onTimeUp={handleTimeUp}
              running={timerRunning}
            />
          )}

          {/* Progress */}
          <div className="flex items-center justify-between text-xs">
            <span className="font-[family-name:var(--font-body)] text-gray-500">
              Question {currentIndex + 1} of {questions.length}
            </span>
            <span className="font-[family-name:var(--font-body)] text-gray-500">
              {currentQuestion.topicName}
            </span>
          </div>
          <div className="h-1 w-full overflow-hidden rounded-full bg-white/[0.06]">
            <motion.div
              className="h-full rounded-full bg-cyan/40"
              animate={{ width: `${progress * 100}%` }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            />
          </div>
        </div>

        {/* Question card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.25 }}
          >
            <GlassCard className="mb-6">
              <div className="mb-6 flex items-center justify-center rounded-xl border border-white/[0.06] bg-navy px-6 py-10">
                <p className="text-center font-[family-name:var(--font-heading)] text-2xl font-semibold text-white sm:text-3xl">
                  {currentQuestion.problem.question}
                </p>
              </div>

              {/* Answer input */}
              <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
                <div className="flex items-center gap-3">
                  <span className="font-[family-name:var(--font-heading)] text-xl font-semibold text-cyan select-none">
                    Answer:
                  </span>
                  <input
                    type="text"
                    value={answer}
                    onChange={(e) => setAnswer(e.target.value)}
                    onKeyDown={handleKeyDown}
                    disabled={feedback === "correct" || !timerRunning && isTimed}
                    placeholder="your answer"
                    aria-label="Your answer"
                    autoFocus
                    className={`w-40 rounded-xl border bg-navy px-4 py-3 font-[family-name:var(--font-body)] text-lg text-white placeholder-gray-600 outline-none transition-all duration-200 ${
                      feedback === "correct" || (!timerRunning && isTimed)
                        ? "cursor-not-allowed border-white/10 opacity-60"
                        : feedback === "incorrect"
                        ? "border-red-500/60 focus:border-red-500 focus:shadow-[0_0_0_2px_rgba(239,68,68,0.15)]"
                        : "border-white/20 focus:border-cyan focus:shadow-[0_0_0_2px_rgba(0,210,255,0.15)]"
                    }`}
                  />
                </div>

                <AnimatePresence mode="wait">
                  {feedback !== "correct" ? (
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
                          ? "bg-cyan text-navy hover:bg-cyan-light"
                          : "cursor-not-allowed bg-white/10 text-white/30"
                      }`}
                    >
                      Check
                    </motion.button>
                  ) : (
                    <motion.button
                      key="next"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={handleNext}
                      className="rounded-xl bg-gold px-7 py-3 font-[family-name:var(--font-heading)] text-base font-semibold text-navy transition-all duration-200 hover:bg-gold-light"
                    >
                      {currentIndex + 1 < questions.length ? "Next" : "Finish"}
                    </motion.button>
                  )}
                </AnimatePresence>
              </div>

              {/* Feedback banners */}
              <AnimatePresence>
                {feedback === "correct" && (
                  <motion.div
                    key="correct"
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-4 flex items-center gap-3 rounded-xl border border-green-500/30 bg-green-500/10 px-5 py-3"
                  >
                    <span className="text-lg">✓</span>
                    <p className="font-[family-name:var(--font-heading)] font-semibold text-green-400">
                      Correct!
                    </p>
                  </motion.div>
                )}

                {feedback === "incorrect" && (
                  <motion.div
                    key="incorrect"
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: [0, 1, 1, 0.9], x: [-6, 0, -4, 0] }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="mt-4 flex items-center gap-3 rounded-xl border border-red-500/30 bg-red-500/10 px-5 py-3"
                  >
                    <span className="text-lg">✗</span>
                    <p className="font-[family-name:var(--font-heading)] font-semibold text-red-400">
                      Not quite — try again!
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </GlassCard>
          </motion.div>
        </AnimatePresence>

        {/* Bottom nav */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => router.push("/test-prep")}
            className="font-[family-name:var(--font-body)] text-sm text-gray-500 hover:text-gray-300 transition-colors"
          >
            ← Exit Quiz
          </button>
          <span className="font-[family-name:var(--font-body)] text-xs text-gray-600">
            {attempts.filter((a) => a.correct).length} correct so far
          </span>
        </div>
      </div>
    </div>
  );
}

// ── Page export wrapped in Suspense (required for useSearchParams) ─────────

export default function QuizPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[60vh] items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-cyan border-t-transparent" />
        </div>
      }
    >
      <QuizContent />
    </Suspense>
  );
}
