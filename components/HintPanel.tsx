"use client";

import { motion, AnimatePresence } from "framer-motion";

interface HintPanelProps {
  hint: string;
  visible: boolean;
}

export default function HintPanel({ hint, visible }: HintPanelProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="hint"
          initial={{ opacity: 0, y: -8, height: 0 }}
          animate={{ opacity: 1, y: 0, height: "auto" }}
          exit={{ opacity: 0, y: -8, height: 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="overflow-hidden"
        >
          <div className="flex gap-3 rounded-xl border border-gold/30 bg-gold/5 px-5 py-4">
            <span className="mt-0.5 text-lg" aria-hidden="true">
              💡
            </span>
            <div>
              <p className="mb-1 font-[family-name:var(--font-heading)] text-sm font-semibold text-gold">
                Hint
              </p>
              <p className="font-[family-name:var(--font-body)] text-sm leading-relaxed text-gray-300">
                {hint}
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
