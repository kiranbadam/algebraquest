"use client";

import { motion, AnimatePresence } from "framer-motion";
import type { SolutionStep } from "@/lib/problems/types";

interface StepRevealProps {
  steps: SolutionStep[];
  visible: boolean;
}

export default function StepReveal({ steps, visible }: StepRevealProps) {
  const [revealedCount, setRevealedCount] = React.useState(0);

  // Reset when visibility is toggled off
  React.useEffect(() => {
    if (!visible) setRevealedCount(0);
  }, [visible]);

  const showNextStep = () => {
    setRevealedCount((c) => Math.min(c + 1, steps.length));
  };

  const allRevealed = revealedCount >= steps.length;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="steps"
          initial={{ opacity: 0, y: -8, height: 0 }}
          animate={{ opacity: 1, y: 0, height: "auto" }}
          exit={{ opacity: 0, y: -8, height: 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="overflow-hidden"
        >
          <div className="rounded-xl border border-cyan/20 bg-navy-lighter/60 px-5 py-4">
            <p className="mb-3 font-[family-name:var(--font-heading)] text-sm font-semibold text-cyan">
              Solution Steps
            </p>

            <div className="space-y-3">
              {steps.slice(0, revealedCount).map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2, delay: 0.05 }}
                  className="flex gap-3"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cyan/20 font-[family-name:var(--font-heading)] text-xs font-bold text-cyan">
                    {index + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm text-gray-400">{step.explanation}</p>
                    <p className="mt-1 font-mono text-sm font-medium text-white">
                      {step.expression}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {revealedCount === 0 && (
              <p className="text-sm text-gray-500">
                Click the button below to reveal the first step.
              </p>
            )}

            {!allRevealed && (
              <button
                onClick={showNextStep}
                className="mt-4 rounded-lg border border-cyan/30 px-4 py-2 font-[family-name:var(--font-body)] text-sm font-medium text-cyan transition-all duration-200 hover:border-cyan/60 hover:bg-cyan/10"
              >
                Show Step {revealedCount + 1}
              </button>
            )}

            {allRevealed && (
              <p className="mt-3 text-xs text-gray-500">All steps revealed.</p>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// Ensure React is in scope for hooks
import React from "react";
