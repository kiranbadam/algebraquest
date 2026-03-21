"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { Unit } from "@/data/curriculum";

interface MissionCardProps {
  unit: Unit;
  status: "complete" | "active" | "locked";
  progress?: number;
}

export default function MissionCard({ unit, status, progress }: MissionCardProps) {
  const isLocked = status === "locked";

  const card = (
    <motion.div
      whileHover={isLocked ? {} : { y: -6, scale: 1.02 }}
      whileTap={isLocked ? {} : { scale: 0.98 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={`relative h-full overflow-hidden rounded-2xl border bg-navy-card p-6 transition-shadow duration-300 ${
        isLocked
          ? "opacity-40 border-white/[0.04]"
          : status === "active"
          ? "border-cyan/20 group-hover:shadow-[0_8px_40px_rgba(0,210,255,0.12)] group-hover:border-cyan/30"
          : "border-white/[0.06] group-hover:shadow-[0_8px_40px_rgba(0,210,255,0.12)] group-hover:border-cyan/20"
      }`}
    >
      <motion.span
        className="mb-4 block text-4xl"
        whileHover={isLocked ? {} : { rotate: [0, -10, 10, -5, 0], scale: 1.15 }}
        transition={{ duration: 0.5 }}
      >
        {unit.emoji}
      </motion.span>
      <h3 className="mb-1.5 font-[family-name:var(--font-heading)] text-lg font-semibold text-white group-hover:text-cyan transition-colors duration-200">
        {unit.missionName}
      </h3>
      <p className="text-sm leading-relaxed text-gray-400 group-hover:text-gray-300 transition-colors duration-200">
        {unit.description}
      </p>
      <div className="mt-4 text-sm font-medium">
        {status === "complete" && <span className="text-green-400">✓ Complete</span>}
        {status === "active" && <span className="text-cyan">{progress ?? 0}% · In Progress</span>}
        {status === "locked" && <span className="text-gray-500">🔒 Locked</span>}
      </div>
      {!isLocked && (
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.03] to-transparent opacity-0 group-hover:opacity-100 group-hover:animate-shimmer transition-opacity duration-300" />
      )}
    </motion.div>
  );

  if (isLocked) return <div className="group block h-full">{card}</div>;

  return (
    <Link href={`/mission/${unit.id}`} className="group block h-full">
      {card}
    </Link>
  );
}
