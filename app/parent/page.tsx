"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import GlassCard from "@/components/GlassCard";
import ProgressBar from "@/components/ProgressBar";

// ---------------------------------------------------------------------------
// Demo data — in production this would be fetched from /api/parent?parentUserId=
// ---------------------------------------------------------------------------
const STUDENT_NAME = "Alex";
const PERCENT_COMPLETE = 33;
const CURRENT_MISSION = "Case File: The Missing X";
const CURRENT_UNIT = "Equations";
const STREAK_DAYS = 7;
const TIME_THIS_WEEK = "2h 15m";

interface Activity {
  id: string;
  date: string;
  topic: string;
  result: "correct" | "wrong";
  timeSeconds: number;
}

const RECENT_ACTIVITY: Activity[] = [
  { id: "1",  date: "Mar 21",  topic: "One-Step Equations",    result: "correct", timeSeconds: 42  },
  { id: "2",  date: "Mar 21",  topic: "One-Step Equations",    result: "correct", timeSeconds: 38  },
  { id: "3",  date: "Mar 21",  topic: "One-Step Equations",    result: "wrong",   timeSeconds: 91  },
  { id: "4",  date: "Mar 20",  topic: "Two-Step Equations",    result: "correct", timeSeconds: 67  },
  { id: "5",  date: "Mar 20",  topic: "Two-Step Equations",    result: "correct", timeSeconds: 55  },
  { id: "6",  date: "Mar 19",  topic: "Combining Like Terms",  result: "wrong",   timeSeconds: 110 },
  { id: "7",  date: "Mar 19",  topic: "Combining Like Terms",  result: "correct", timeSeconds: 48  },
  { id: "8",  date: "Mar 18",  topic: "Distributive Property", result: "correct", timeSeconds: 73  },
  { id: "9",  date: "Mar 17",  topic: "Integer Operations",    result: "correct", timeSeconds: 31  },
  { id: "10", date: "Mar 16",  topic: "Order of Operations",   result: "correct", timeSeconds: 44  },
];

function formatTime(seconds: number): string {
  if (seconds < 60) return `${seconds}s`;
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return s === 0 ? `${m}m` : `${m}m ${s}s`;
}

// ---------------------------------------------------------------------------
// Stat card — small info tile
// ---------------------------------------------------------------------------
function StatCard({
  icon,
  label,
  value,
  accent = false,
}: {
  icon: string;
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <div
      className="flex flex-col gap-1 rounded-2xl border p-5"
      style={{
        background: "rgba(17,24,39,0.8)",
        borderColor: accent ? "rgba(255,215,0,0.2)" : "rgba(0,210,255,0.15)",
        backdropFilter: "blur(10px)",
      }}
    >
      <span className="text-2xl select-none" aria-hidden>{icon}</span>
      <span className="mt-1 text-xs font-semibold uppercase tracking-widest text-gray-500"
        style={{ fontFamily: "var(--font-heading)" }}>
        {label}
      </span>
      <span
        className="text-2xl font-bold tracking-tight"
        style={{
          fontFamily: "var(--font-heading)",
          color: accent ? "var(--color-gold)" : "var(--color-cyan)",
        }}
      >
        {value}
      </span>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------
const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 100, damping: 14 } },
};

export default function ParentDashboard() {
  const correctCount = RECENT_ACTIVITY.filter((a) => a.result === "correct").length;
  const accuracy = Math.round((correctCount / RECENT_ACTIVITY.length) * 100);

  return (
    <div className="relative min-h-screen overflow-hidden bg-navy">
      {/* Background glows */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-cyan/5 blur-[120px]" />
        <div className="absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full bg-gold/5 blur-[120px]" />
        <div className="absolute top-1/2 left-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan/3 blur-[160px]" />
      </div>

      <div className="relative mx-auto max-w-4xl px-4 py-10 sm:py-16">
        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <p
            className="mb-1 text-xs font-semibold uppercase tracking-widest"
            style={{ color: "rgba(0,210,255,0.7)", fontFamily: "var(--font-heading)" }}
          >
            Read-Only View
          </p>
          <h1
            className="text-3xl font-bold tracking-tight sm:text-4xl text-gradient"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Parent Dashboard
          </h1>
          <p className="mt-2 text-base text-gray-400">
            Tracking progress for{" "}
            <span className="font-semibold text-foreground">{STUDENT_NAME}</span>
          </p>

          <div className="mt-4 flex items-center gap-3">
            <Link
              href="/parent/join"
              className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors duration-150 hover:border-cyan/50 hover:text-cyan"
              style={{
                borderColor: "rgba(0,210,255,0.2)",
                color: "var(--color-foreground)",
                fontFamily: "var(--font-heading)",
              }}
            >
              + Link Another Student
            </Link>
          </div>

          <div className="mt-6 h-px w-full" style={{
            background: "linear-gradient(to right, rgba(0,210,255,0.3), rgba(255,255,255,0.08), transparent)"
          }} />
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col gap-6"
        >
          {/* ── Overall Progress ── */}
          <motion.div variants={itemVariants}>
            <GlassCard>
              <div className="mb-4 flex items-center gap-3">
                <span className="text-2xl select-none" aria-hidden>📊</span>
                <h2
                  className="text-lg font-bold tracking-tight"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Overall Progress
                </h2>
              </div>
              <div className="flex items-end justify-between mb-2">
                <span className="text-gray-400 text-sm">Curriculum complete</span>
                <span
                  className="text-2xl font-bold"
                  style={{ fontFamily: "var(--font-heading)", color: "var(--color-cyan)" }}
                >
                  {PERCENT_COMPLETE}%
                </span>
              </div>
              <ProgressBar value={PERCENT_COMPLETE} className="h-2.5" />
              <p className="mt-3 text-xs text-gray-500">
                {STUDENT_NAME} has completed {PERCENT_COMPLETE}% of the 7th grade algebra curriculum.
              </p>
            </GlassCard>
          </motion.div>

          {/* ── Stat tiles ── */}
          <motion.div variants={itemVariants} className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <StatCard icon="🎯" label="Current Mission" value={CURRENT_UNIT} />
            <StatCard icon="⏱️" label="Time This Week" value={TIME_THIS_WEEK} />
            <StatCard icon="🔥" label="Streak" value={`${STREAK_DAYS} days`} accent />
            <StatCard icon="✅" label="Recent Accuracy" value={`${accuracy}%`} />
          </motion.div>

          {/* ── Current Mission detail ── */}
          <motion.div variants={itemVariants}>
            <GlassCard>
              <div className="mb-2 flex items-center gap-3">
                <span className="text-2xl select-none" aria-hidden>🕵️</span>
                <h2
                  className="text-lg font-bold tracking-tight"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Current Mission
                </h2>
              </div>
              <p
                className="text-xl font-bold mt-1"
                style={{ fontFamily: "var(--font-heading)", color: "var(--color-gold)" }}
              >
                {CURRENT_MISSION}
              </p>
              <p className="mt-1 text-sm text-gray-400">Unit: {CURRENT_UNIT}</p>
              <p className="mt-3 text-xs text-gray-500 leading-relaxed">
                {STUDENT_NAME} is actively working through this mission. Missions unlock as previous topics are mastered.
              </p>
            </GlassCard>
          </motion.div>

          {/* ── Recent Activity ── */}
          <motion.div variants={itemVariants}>
            <GlassCard className="overflow-hidden">
              <div className="mb-5 flex items-center gap-3">
                <span className="text-2xl select-none" aria-hidden>📋</span>
                <h2
                  className="text-lg font-bold tracking-tight"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Recent Activity
                </h2>
                <span className="ml-auto text-xs text-gray-500">Last 10 attempts</span>
              </div>

              {/* Table — desktop */}
              <div className="hidden sm:block overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr
                      className="text-left text-xs uppercase tracking-widest border-b"
                      style={{
                        color: "rgba(0,210,255,0.6)",
                        borderColor: "rgba(255,255,255,0.07)",
                        fontFamily: "var(--font-heading)",
                      }}
                    >
                      <th className="pb-3 pr-6 font-semibold">Date</th>
                      <th className="pb-3 pr-6 font-semibold">Topic</th>
                      <th className="pb-3 pr-6 font-semibold">Result</th>
                      <th className="pb-3 font-semibold">Time</th>
                    </tr>
                  </thead>
                  <tbody>
                    {RECENT_ACTIVITY.map((activity, i) => (
                      <tr
                        key={activity.id}
                        className="border-b last:border-0 transition-colors duration-150 hover:bg-white/[0.02]"
                        style={{ borderColor: "rgba(255,255,255,0.05)" }}
                      >
                        <td className="py-3 pr-6 text-gray-500 tabular-nums">{activity.date}</td>
                        <td className="py-3 pr-6 text-foreground">{activity.topic}</td>
                        <td className="py-3 pr-6">
                          <span
                            className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold"
                            style={{
                              background: activity.result === "correct"
                                ? "rgba(34,197,94,0.12)"
                                : "rgba(239,68,68,0.12)",
                              color: activity.result === "correct"
                                ? "rgb(74,222,128)"
                                : "rgb(248,113,113)",
                            }}
                          >
                            {activity.result === "correct" ? "✓ Correct" : "✗ Wrong"}
                          </span>
                        </td>
                        <td className="py-3 text-gray-400 tabular-nums">
                          {formatTime(activity.timeSeconds)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* List — mobile */}
              <div className="flex flex-col gap-2 sm:hidden">
                {RECENT_ACTIVITY.map((activity) => (
                  <div
                    key={activity.id}
                    className="flex items-center justify-between rounded-xl border px-4 py-3"
                    style={{
                      borderColor: "rgba(255,255,255,0.06)",
                      background: "rgba(255,255,255,0.02)",
                    }}
                  >
                    <div className="flex flex-col gap-0.5">
                      <span className="text-sm text-foreground">{activity.topic}</span>
                      <span className="text-xs text-gray-500">{activity.date} · {formatTime(activity.timeSeconds)}</span>
                    </div>
                    <span
                      className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold flex-shrink-0"
                      style={{
                        background: activity.result === "correct"
                          ? "rgba(34,197,94,0.12)"
                          : "rgba(239,68,68,0.12)",
                        color: activity.result === "correct"
                          ? "rgb(74,222,128)"
                          : "rgb(248,113,113)",
                      }}
                    >
                      {activity.result === "correct" ? "✓" : "✗"}
                    </span>
                  </div>
                ))}
              </div>
            </GlassCard>
          </motion.div>

          {/* ── Read-only notice ── */}
          <motion.div variants={itemVariants}>
            <div
              className="rounded-2xl border px-5 py-4 flex items-start gap-3"
              style={{
                background: "rgba(0,210,255,0.04)",
                borderColor: "rgba(0,210,255,0.12)",
              }}
            >
              <span className="text-lg select-none mt-0.5" aria-hidden>ℹ️</span>
              <div className="text-xs text-gray-400 leading-relaxed">
                <span className="font-semibold text-cyan">Parent view is read-only.</span>{" "}
                You can monitor {STUDENT_NAME}&apos;s progress but cannot modify assignments, answers, or settings.
                Encourage your student to keep up their streak!
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
