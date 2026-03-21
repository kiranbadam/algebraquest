"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { badges } from "@/data/badges";

interface BadgeGridProps {
  earnedBadgeIds: string[];
}

interface TooltipProps {
  name: string;
  description: string;
}

function Tooltip({ name, description }: TooltipProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 6, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 6, scale: 0.95 }}
      transition={{ duration: 0.15 }}
      className="pointer-events-none absolute bottom-full left-1/2 z-50 mb-2 w-44 -translate-x-1/2 rounded-xl border border-white/10 bg-navy-card/95 px-3 py-2 text-center backdrop-blur-sm"
    >
      <p className="text-xs font-semibold text-white">{name}</p>
      <p className="mt-0.5 text-[11px] leading-snug text-gray-400">{description}</p>
      {/* arrow */}
      <span className="absolute left-1/2 top-full -translate-x-1/2 border-4 border-transparent border-t-white/10" />
    </motion.div>
  );
}

export default function BadgeGrid({ earnedBadgeIds }: BadgeGridProps) {
  const earnedSet = new Set(earnedBadgeIds);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <div className="grid grid-cols-3 gap-4 sm:grid-cols-4 md:grid-cols-5">
      {badges.map((badge) => {
        const earned = earnedSet.has(badge.id);
        const isHovered = hoveredId === badge.id;

        return (
          <div key={badge.id} className="relative flex flex-col items-center">
            <motion.div
              onMouseEnter={() => setHoveredId(badge.id)}
              onMouseLeave={() => setHoveredId(null)}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 340, damping: 22 }}
              className={[
                "relative flex h-16 w-16 cursor-default items-center justify-center rounded-2xl border text-3xl transition-shadow duration-300",
                earned
                  ? "border-cyan/30 bg-navy-card shadow-[0_0_18px_rgba(0,210,255,0.25)]"
                  : "border-white/[0.06] bg-navy-card/50 grayscale opacity-50",
              ].join(" ")}
            >
              {/* badge icon */}
              <span role="img" aria-label={badge.name}>
                {badge.icon}
              </span>

              {/* lock overlay for unearned badges */}
              {!earned && (
                <span
                  aria-hidden="true"
                  className="absolute bottom-1 right-1 text-[10px] leading-none text-gray-500"
                >
                  🔒
                </span>
              )}

              {/* earned glow ring */}
              {earned && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-cyan/20"
                />
              )}
            </motion.div>

            {/* badge name label */}
            <p
              className={[
                "mt-2 text-center text-[10px] leading-tight",
                earned ? "font-medium text-gray-300" : "text-gray-600",
              ].join(" ")}
            >
              {badge.name}
            </p>

            {/* hover tooltip */}
            <AnimatePresence>
              {isHovered && (
                <Tooltip name={badge.name} description={badge.description} />
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
