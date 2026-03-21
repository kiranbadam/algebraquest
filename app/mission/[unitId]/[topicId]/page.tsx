"use client";

import { useState, useEffect, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import "@/lib/problems/index"; // registers all templates
import { generateProblem } from "@/lib/problems/generator";
import { getNextLevel } from "@/lib/adaptive";
import { units } from "@/data/curriculum";
import type { Problem } from "@/lib/problems/types";
import ProblemView from "@/components/ProblemView";

const TOTAL_PROBLEMS = 12;

interface SessionStats {
  solved: number;
  correct: number;
  streak: number;
  totalXP: number;
  recentResults: boolean[];
}

interface CompletionData {
  correct: number;
  totalXP: number;
}

export default function MissionProblemPage() {
  const params = useParams();
  const router = useRouter();
  const unitId = params.unitId as string;
  const topicId = params.topicId as string;

  // Resolve unit & topic metadata
  const unit = units.find((u) => String(u.id) === unitId);
  const topic = unit?.topics.find((t) => t.id === topicId);

  const [level, setLevel] = useState(1);
  const [problem, setProblem] = useState<Problem | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [stats, setStats] = useState<SessionStats>({
    solved: 0,
    correct: 0,
    streak: 0,
    totalXP: 0,
    recentResults: [],
  });
  const [completionData, setCompletionData] = useState<CompletionData | null>(null);

  const loadProblem = useCallback(
    (currentLevel: number) => {
      try {
        const p = generateProblem(topicId, currentLevel);
        setProblem(p);
        setLoadError(null);
      } catch (err) {
        setLoadError(
          err instanceof Error ? err.message : "Could not generate problem."
        );
      }
    },
    [topicId]
  );

  // Load first problem on mount
  useEffect(() => {
    loadProblem(level);
  }, [loadProblem, level]);

  const handleCorrect = (xpEarned: number) => {
    setStats((prev) => {
      const newResults = [...prev.recentResults, true];
      return {
        solved: prev.solved + 1,
        correct: prev.correct + 1,
        streak: prev.streak + 1,
        totalXP: prev.totalXP + xpEarned,
        recentResults: newResults,
      };
    });
  };

  const handleNext = () => {
    const nextSolved = stats.solved + 1; // after clicking Next, we've consumed this problem

    if (nextSolved >= TOTAL_PROBLEMS) {
      // Session complete
      setCompletionData({ correct: stats.correct + (stats.recentResults.at(-1) === true ? 0 : 0), totalXP: stats.totalXP });
      return;
    }

    // Adapt difficulty
    const nextLevel = getNextLevel(level, stats.recentResults);
    setLevel(nextLevel);
    loadProblem(nextLevel);
  };

  const handleNextFromView = () => {
    // Check if session is done BEFORE incrementing
    const nextCount = stats.solved; // handleCorrect already incremented solved
    if (nextCount >= TOTAL_PROBLEMS) {
      setCompletionData({ correct: stats.correct, totalXP: stats.totalXP });
      return;
    }
    const nextLevel = getNextLevel(level, stats.recentResults);
    setLevel(nextLevel);
    loadProblem(nextLevel);
  };

  const handleCorrectAndTrack = (xpEarned: number, hintsUsed: number) => {
    void hintsUsed; // tracked locally inside ProblemView for XP calc
    setStats((prev) => {
      const newResults = [...prev.recentResults, true];
      return {
        solved: prev.solved + 1,
        correct: prev.correct + 1,
        streak: prev.streak + 1,
        totalXP: prev.totalXP + xpEarned,
        recentResults: newResults,
      };
    });
  };

  // Completion screen
  if (completionData) {
    const accuracy = stats.solved > 0 ? Math.round((stats.correct / stats.solved) * 100) : 0;

    return (
      <div className="mx-auto max-w-lg px-4 py-16">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="rounded-2xl border border-gold/30 bg-navy-card p-10 text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="mb-6 text-6xl"
          >
            🎖️
          </motion.div>
          <h1 className="mb-2 font-[family-name:var(--font-heading)] text-3xl font-bold text-white">
            Mission Complete!
          </h1>
          <p className="mb-8 font-[family-name:var(--font-body)] text-gray-400">
            {topic?.name ?? "Topic"} — Session Summary
          </p>

          <div className="mb-8 grid grid-cols-3 gap-4">
            <div className="rounded-xl border border-white/[0.06] bg-navy p-4">
              <p className="font-[family-name:var(--font-heading)] text-2xl font-bold text-white">
                {stats.correct}
              </p>
              <p className="font-[family-name:var(--font-body)] text-xs text-gray-500">Correct</p>
            </div>
            <div className="rounded-xl border border-white/[0.06] bg-navy p-4">
              <p className="font-[family-name:var(--font-heading)] text-2xl font-bold text-gold">
                {stats.totalXP}
              </p>
              <p className="font-[family-name:var(--font-body)] text-xs text-gray-500">XP Earned</p>
            </div>
            <div className="rounded-xl border border-white/[0.06] bg-navy p-4">
              <p className="font-[family-name:var(--font-heading)] text-2xl font-bold text-cyan">
                {accuracy}%
              </p>
              <p className="font-[family-name:var(--font-body)] text-xs text-gray-500">Accuracy</p>
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
            <button
              onClick={() => {
                setStats({ solved: 0, correct: 0, streak: 0, totalXP: 0, recentResults: [] });
                setLevel(1);
                setCompletionData(null);
                loadProblem(1);
              }}
              className="rounded-xl bg-cyan px-6 py-3 font-[family-name:var(--font-heading)] font-semibold text-navy transition-all duration-200 hover:bg-cyan-light"
            >
              Play Again
            </button>
            <button
              onClick={() => router.push(`/mission/${unitId}`)}
              className="rounded-xl border border-white/10 px-6 py-3 font-[family-name:var(--font-heading)] font-semibold text-gray-300 transition-all duration-200 hover:border-white/20 hover:text-white"
            >
              Back to Mission
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  // Error state
  if (loadError) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center">
        <p className="mb-2 font-[family-name:var(--font-heading)] text-xl text-red-400">
          Problem Load Error
        </p>
        <p className="font-[family-name:var(--font-body)] text-sm text-gray-500">{loadError}</p>
        <button
          onClick={() => router.push(`/mission/${unitId}`)}
          className="mt-6 rounded-xl border border-white/10 px-5 py-2.5 text-sm text-gray-400 hover:text-white"
        >
          Back to Mission
        </button>
      </div>
    );
  }

  // Loading state
  if (!problem) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-cyan border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      {/* Header breadcrumb */}
      <div className="mb-6 flex items-center gap-2 text-sm text-gray-500">
        <button
          onClick={() => router.push(`/mission/${unitId}`)}
          className="transition-colors hover:text-cyan"
        >
          {unit?.missionName ?? "Mission"}
        </button>
        <span>/</span>
        <span className="text-gray-300">{topic?.name ?? topicId}</span>
      </div>

      {/* Progress bar */}
      <div className="mb-8">
        <div className="mb-1.5 flex items-center justify-between">
          <span className="font-[family-name:var(--font-body)] text-xs text-gray-500">
            Progress
          </span>
          <span className="font-[family-name:var(--font-body)] text-xs text-gray-500">
            {stats.solved} / {TOTAL_PROBLEMS}
          </span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
          <motion.div
            className="h-full rounded-full bg-cyan"
            initial={{ width: 0 }}
            animate={{ width: `${(stats.solved / TOTAL_PROBLEMS) * 100}%` }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          />
        </div>
        {stats.streak >= 3 && (
          <p className="mt-1.5 font-[family-name:var(--font-body)] text-xs text-gold">
            {stats.streak} in a row!
          </p>
        )}
      </div>

      {/* Problem view — re-mounts cleanly when problem changes */}
      <AnimatePresence mode="wait">
        <motion.div
          key={problem.question}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.25 }}
        >
          <ProblemView
            problem={problem}
            problemNumber={stats.solved + 1}
            totalProblems={TOTAL_PROBLEMS}
            missionName={unit?.missionName ?? "Mission"}
            totalXP={stats.totalXP}
            onCorrect={handleCorrectAndTrack}
            onNext={handleNextFromView}
          />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
