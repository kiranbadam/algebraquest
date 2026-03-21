"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { getRank, RANK_THRESHOLDS } from "@/lib/xp";
import GlassCard from "@/components/GlassCard";
import ProgressBar from "@/components/ProgressBar";
import BadgeGrid from "@/components/BadgeGrid";

// ── Demo data (replace with real auth/DB values later) ───────────────────────
const DEMO_XP = 1820;
const DEMO_STREAK = 9;
const DEMO_PROBLEMS_SOLVED = 147;
const DEMO_ACCURACY = 88;
const DEMO_EARNED_BADGES = [
  "first-mission",
  "streak-7",
  "speed-demon",
  "perfect-score",
  "night-owl",
];
const DEMO_INVITE_CODE = "AGENT-K7X2-MQ9P";
// ─────────────────────────────────────────────────────────────────────────────

/** Returns the next rank threshold above the current XP, or null if max rank. */
function getNextThreshold(xp: number): { label: string; min: number } | null {
  for (const threshold of RANK_THRESHOLDS) {
    if (xp < threshold.min) return threshold;
  }
  return null;
}

/** XP progress percentage toward the next rank (0–100). */
function xpProgress(xp: number): number {
  const currentRankMin =
    [...RANK_THRESHOLDS]
      .reverse()
      .find((t) => xp >= t.min)?.min ?? 0;
  const next = getNextThreshold(xp);
  if (!next) return 100;
  const range = next.min - currentRankMin;
  const earned = xp - currentRankMin;
  return Math.round((earned / range) * 100);
}

/** Icon per rank label. */
function rankIcon(label: string): string {
  const icons: Record<string, string> = {
    "Junior Agent": "🔍",
    "Field Agent": "🕵️",
    "Senior Agent": "🎯",
    "Special Agent": "🛡️",
    Director: "👑",
  };
  return icons[label] ?? "🕵️";
}

// ── Animation variants ───────────────────────────────────────────────────────
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 110, damping: 15 },
  },
};

// ── Stat chip ────────────────────────────────────────────────────────────────
interface StatChipProps {
  label: string;
  value: string | number;
  icon: string;
  accent?: "cyan" | "gold" | "green" | "orange";
}

function StatChip({ label, value, icon, accent = "cyan" }: StatChipProps) {
  const accentClasses: Record<string, string> = {
    cyan: "text-cyan border-cyan/20 bg-cyan/5",
    gold: "text-gold border-gold/20 bg-gold/5",
    green: "text-emerald-400 border-emerald-400/20 bg-emerald-400/5",
    orange: "text-orange-400 border-orange-400/20 bg-orange-400/5",
  };

  return (
    <div
      className={`flex flex-col items-center gap-1 rounded-2xl border px-4 py-4 text-center ${accentClasses[accent]}`}
    >
      <span className="text-2xl" role="img" aria-hidden="true">
        {icon}
      </span>
      <span className="text-xl font-bold leading-none">{value}</span>
      <span className="text-xs font-medium tracking-wide text-gray-400 uppercase">
        {label}
      </span>
    </div>
  );
}

// ── Page component ────────────────────────────────────────────────────────────
export default function ProfilePage() {
  const xp = DEMO_XP;
  const rank = getRank(xp);
  const nextThreshold = getNextThreshold(xp);
  const progressPct = xpProgress(xp);

  const [copied, setCopied] = useState(false);

  function handleCopy() {
    navigator.clipboard.writeText(DEMO_INVITE_CODE).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-navy">
      {/* Background decorative blobs */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-cyan/5 blur-[120px]" />
        <div className="absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full bg-gold/5 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-3xl px-4 py-10 sm:py-14">
        {/* Page heading */}
        <motion.h1
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8 text-center font-[family-name:var(--font-heading)] text-3xl font-bold tracking-tight sm:text-4xl"
        >
          <span className="text-gradient">Agent Profile</span>
        </motion.h1>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col gap-6"
        >
          {/* ── Rank card ───────────────────────────────────────────────── */}
          <motion.div variants={itemVariants}>
            <GlassCard>
              <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start sm:gap-6">
                {/* Rank icon */}
                <div className="relative flex-shrink-0">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="h-24 w-24 rounded-full bg-cyan/15 animate-pulse-glow" />
                  </div>
                  <div className="relative z-10 flex h-24 w-24 items-center justify-center text-5xl select-none drop-shadow-[0_0_18px_rgba(0,210,255,0.35)]">
                    {rankIcon(rank)}
                  </div>
                </div>

                {/* Rank info + XP bar */}
                <div className="flex-1 w-full text-center sm:text-left">
                  <p className="text-sm font-medium uppercase tracking-widest text-cyan/70">
                    Current Rank
                  </p>
                  <h2 className="mt-0.5 font-[family-name:var(--font-heading)] text-2xl font-bold text-white sm:text-3xl">
                    {rank}
                  </h2>

                  {/* XP bar */}
                  <div className="mt-4">
                    <div className="mb-1.5 flex items-center justify-between text-sm">
                      <span className="font-semibold text-cyan">
                        {xp.toLocaleString()} XP
                      </span>
                      <span className="text-gray-400">
                        {nextThreshold
                          ? `${nextThreshold.min.toLocaleString()} XP — ${nextThreshold.label}`
                          : "Max Rank Achieved"}
                      </span>
                    </div>
                    <div className="relative h-3 w-full overflow-hidden rounded-full bg-white/[0.06]">
                      <motion.div
                        className="h-full rounded-full bg-gradient-to-r from-cyan to-gold"
                        initial={{ width: 0 }}
                        animate={{ width: `${progressPct}%` }}
                        transition={{ duration: 1.1, ease: "easeOut", delay: 0.4 }}
                      />
                    </div>
                    {nextThreshold && (
                      <p className="mt-1.5 text-xs text-gray-500">
                        {progressPct}% progress to{" "}
                        <span className="text-gold">{nextThreshold.label}</span>
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </GlassCard>
          </motion.div>

          {/* ── Stats row ───────────────────────────────────────────────── */}
          <motion.div variants={itemVariants}>
            <GlassCard className="!p-4 sm:!p-6">
              <h3 className="mb-4 font-[family-name:var(--font-heading)] text-lg font-semibold text-white">
                Mission Stats
              </h3>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <StatChip
                  label="Total XP"
                  value={xp.toLocaleString()}
                  icon="⭐"
                  accent="gold"
                />
                <StatChip
                  label="Day Streak"
                  value={`${DEMO_STREAK} 🔥`}
                  icon="📅"
                  accent="orange"
                />
                <StatChip
                  label="Problems Solved"
                  value={DEMO_PROBLEMS_SOLVED}
                  icon="🧮"
                  accent="cyan"
                />
                <StatChip
                  label="Accuracy"
                  value={`${DEMO_ACCURACY}%`}
                  icon="🎯"
                  accent="green"
                />
              </div>
            </GlassCard>
          </motion.div>

          {/* ── Badge section ────────────────────────────────────────────── */}
          <motion.div variants={itemVariants}>
            <GlassCard>
              <div className="mb-5 flex items-center gap-3">
                <span
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-gold/15 text-lg"
                  aria-hidden="true"
                >
                  🏅
                </span>
                <h3 className="font-[family-name:var(--font-heading)] text-lg font-semibold text-white">
                  Badges &amp; Achievements
                </h3>
                <span className="ml-auto rounded-full bg-cyan/10 px-2.5 py-0.5 text-xs font-semibold text-cyan">
                  {DEMO_EARNED_BADGES.length} earned
                </span>
              </div>
              <BadgeGrid earnedBadgeIds={DEMO_EARNED_BADGES} />
            </GlassCard>
          </motion.div>

          {/* ── Parent invite card ───────────────────────────────────────── */}
          <motion.div variants={itemVariants}>
            <GlassCard>
              <div className="mb-4 flex items-center gap-3">
                <span
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-cyan/15 text-lg"
                  aria-hidden="true"
                >
                  👨‍👩‍👧
                </span>
                <div>
                  <h3 className="font-[family-name:var(--font-heading)] text-lg font-semibold text-white">
                    Parent / Guardian Access
                  </h3>
                  <p className="text-xs text-gray-400">
                    Share this code so a parent can view your progress dashboard.
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                {/* Code display */}
                <div className="flex-1 rounded-xl border border-white/10 bg-navy-light px-4 py-3 font-mono text-lg font-bold tracking-widest text-cyan select-all">
                  {DEMO_INVITE_CODE}
                </div>

                {/* Copy button */}
                <motion.button
                  onClick={handleCopy}
                  whileTap={{ scale: 0.95 }}
                  className={[
                    "flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all duration-300",
                    copied
                      ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                      : "bg-cyan/10 text-cyan border border-cyan/20 hover:bg-cyan/20",
                  ].join(" ")}
                >
                  <span aria-hidden="true">{copied ? "✓" : "📋"}</span>
                  {copied ? "Copied!" : "Copy Code"}
                </motion.button>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-gray-500">
                The parent dashboard shows XP trends, session history, badges
                earned, and weekly reports — no login needed, just the code.
              </p>
            </GlassCard>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
