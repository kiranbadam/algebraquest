"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { units } from "@/data/curriculum";
import GlassCard from "@/components/GlassCard";

// Only topics with registered templates exist in Unit 1 and Unit 4
const AVAILABLE_TOPIC_IDS = new Set([
  "1-1", "1-2", "1-3", "1-4",
  "4-1", "4-2", "4-3", "4-4",
]);

const availableUnits = units
  .map((unit) => ({
    ...unit,
    topics: unit.topics.filter((t) => AVAILABLE_TOPIC_IDS.has(t.id)),
  }))
  .filter((unit) => unit.topics.length > 0);

export default function TestPrepPage() {
  const router = useRouter();
  const [selectedTopics, setSelectedTopics] = useState<Set<string>>(new Set());
  const [questionCount, setQuestionCount] = useState<10 | 20>(10);
  const [timed, setTimed] = useState(true);

  const toggleTopic = (id: string) => {
    setSelectedTopics((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const selectAll = () => {
    setSelectedTopics(new Set(AVAILABLE_TOPIC_IDS));
  };

  const clearAll = () => {
    setSelectedTopics(new Set());
  };

  const handleStart = () => {
    const topics = Array.from(selectedTopics).join(",");
    const params = new URLSearchParams({
      topics,
      count: String(questionCount),
      timed: timed ? "1" : "0",
    });
    router.push(`/test-prep/quiz?${params.toString()}`);
  };

  const canStart = selectedTopics.size > 0;

  return (
    <div className="relative min-h-screen bg-navy">
      {/* Background decorations */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 -left-32 h-[400px] w-[400px] rounded-full bg-cyan/5 blur-[100px]" />
        <div className="absolute -bottom-32 -right-32 h-[400px] w-[400px] rounded-full bg-gold/5 blur-[100px]" />
      </div>

      <div className="relative mx-auto max-w-3xl px-4 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10 text-center"
        >
          <div className="mb-3 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan/10 text-3xl">
            📋
          </div>
          <h1 className="font-[family-name:var(--font-heading)] text-4xl font-bold tracking-tight sm:text-5xl">
            <span className="text-gradient">Test Prep</span>
          </h1>
          <p className="mt-3 font-[family-name:var(--font-body)] text-gray-400">
            Select topics, set your options, and start a focused quiz session.
          </p>
        </motion.div>

        {/* Topic selection */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="mb-6"
        >
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-[family-name:var(--font-heading)] text-lg font-semibold text-white">
              Choose Topics
            </h2>
            <div className="flex gap-3">
              <button
                onClick={selectAll}
                className="font-[family-name:var(--font-body)] text-xs font-medium text-cyan hover:text-cyan-light transition-colors"
              >
                Select All
              </button>
              <span className="text-white/20">|</span>
              <button
                onClick={clearAll}
                className="font-[family-name:var(--font-body)] text-xs font-medium text-gray-500 hover:text-gray-300 transition-colors"
              >
                Clear
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {availableUnits.map((unit) => (
              <GlassCard key={unit.id} className="!p-5">
                <div className="mb-3 flex items-center gap-2">
                  <span className="text-xl" aria-hidden="true">
                    {unit.emoji}
                  </span>
                  <span className="font-[family-name:var(--font-heading)] text-sm font-semibold text-gray-300">
                    Unit {unit.id}: {unit.name}
                  </span>
                </div>
                <div className="grid gap-2 sm:grid-cols-2">
                  {unit.topics.map((topic) => {
                    const selected = selectedTopics.has(topic.id);
                    return (
                      <button
                        key={topic.id}
                        onClick={() => toggleTopic(topic.id)}
                        className={`flex items-start gap-3 rounded-xl border p-3 text-left transition-all duration-200 ${
                          selected
                            ? "border-cyan/50 bg-cyan/10 shadow-[0_0_0_1px_rgba(0,210,255,0.2)]"
                            : "border-white/[0.06] bg-navy hover:border-white/15 hover:bg-navy-lighter"
                        }`}
                      >
                        <span
                          className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-all duration-200 ${
                            selected
                              ? "border-cyan bg-cyan"
                              : "border-white/20 bg-transparent"
                          }`}
                          aria-hidden="true"
                        >
                          {selected && (
                            <svg
                              className="h-2.5 w-2.5 text-navy"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth={3}
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M5 13l4 4L19 7"
                              />
                            </svg>
                          )}
                        </span>
                        <div className="min-w-0">
                          <p
                            className={`font-[family-name:var(--font-body)] text-sm font-medium transition-colors ${
                              selected ? "text-cyan" : "text-gray-300"
                            }`}
                          >
                            {topic.name}
                          </p>
                          <p className="mt-0.5 font-[family-name:var(--font-body)] text-xs text-gray-500">
                            {topic.description}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </GlassCard>
            ))}
          </div>
        </motion.div>

        {/* Quiz options */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="mb-8"
        >
          <GlassCard className="!p-5">
            <h2 className="mb-4 font-[family-name:var(--font-heading)] text-lg font-semibold text-white">
              Quiz Options
            </h2>

            {/* Question count */}
            <div className="mb-5">
              <p className="mb-2 font-[family-name:var(--font-body)] text-sm text-gray-400">
                Number of Questions
              </p>
              <div className="flex gap-2">
                {([10, 20] as const).map((n) => (
                  <button
                    key={n}
                    onClick={() => setQuestionCount(n)}
                    className={`rounded-xl border px-6 py-2.5 font-[family-name:var(--font-heading)] text-sm font-semibold transition-all duration-200 ${
                      questionCount === n
                        ? "border-cyan bg-cyan/10 text-cyan"
                        : "border-white/10 text-gray-400 hover:border-white/20 hover:text-gray-200"
                    }`}
                  >
                    {n} Questions
                  </button>
                ))}
              </div>
            </div>

            {/* Timed toggle */}
            <div className="flex items-center justify-between">
              <div>
                <p className="font-[family-name:var(--font-body)] text-sm text-gray-300">
                  Timed Mode
                </p>
                <p className="font-[family-name:var(--font-body)] text-xs text-gray-500">
                  60 seconds per question
                </p>
              </div>
              <button
                onClick={() => setTimed((v) => !v)}
                aria-label={timed ? "Disable timed mode" : "Enable timed mode"}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 focus:outline-none ${
                  timed ? "bg-cyan" : "bg-white/10"
                }`}
              >
                <span
                  className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform duration-200 ${
                    timed ? "translate-x-5" : "translate-x-0"
                  }`}
                />
              </button>
            </div>
          </GlassCard>
        </motion.div>

        {/* Start button */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="flex flex-col items-center gap-3"
        >
          {!canStart && (
            <p className="font-[family-name:var(--font-body)] text-sm text-gray-500">
              Select at least one topic to continue.
            </p>
          )}
          <button
            onClick={handleStart}
            disabled={!canStart}
            className={`w-full max-w-xs rounded-xl px-8 py-4 font-[family-name:var(--font-heading)] text-lg font-semibold transition-all duration-200 ${
              canStart
                ? "bg-cyan text-navy hover:bg-cyan-light hover:shadow-[0_4px_24px_rgba(0,210,255,0.4)] active:scale-95"
                : "cursor-not-allowed bg-white/10 text-white/30"
            }`}
          >
            Start Quiz
            {canStart && (
              <span className="ml-2 font-[family-name:var(--font-body)] text-sm font-normal opacity-80">
                ({selectedTopics.size} topic{selectedTopics.size !== 1 ? "s" : ""}, {questionCount} Qs)
              </span>
            )}
          </button>
        </motion.div>
      </div>
    </div>
  );
}
