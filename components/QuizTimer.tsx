"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

interface QuizTimerProps {
  seconds: number;
  onTimeUp: () => void;
  running: boolean;
}

export default function QuizTimer({ seconds, onTimeUp, running }: QuizTimerProps) {
  const [remaining, setRemaining] = useState(seconds);
  const onTimeUpRef = useRef(onTimeUp);

  // Keep callback ref fresh to avoid stale closure issues
  useEffect(() => {
    onTimeUpRef.current = onTimeUp;
  }, [onTimeUp]);

  // Reset when seconds prop changes (new question)
  useEffect(() => {
    setRemaining(seconds);
  }, [seconds]);

  useEffect(() => {
    if (!running) return;

    if (remaining <= 0) {
      onTimeUpRef.current();
      return;
    }

    const id = setTimeout(() => {
      setRemaining((r) => r - 1);
    }, 1000);

    return () => clearTimeout(id);
  }, [running, remaining]);

  const fraction = remaining / seconds;
  const isUrgent = remaining < 10;

  const barColor = isUrgent ? "bg-gold" : "bg-cyan";
  const glowColor = isUrgent
    ? "shadow-[0_0_12px_rgba(255,215,0,0.5)]"
    : "shadow-[0_0_12px_rgba(0,210,255,0.35)]";

  return (
    <div className="w-full space-y-1.5">
      <div className="flex items-center justify-between">
        <span className="font-[family-name:var(--font-body)] text-xs text-gray-500">
          Time remaining
        </span>
        <span
          className={`font-[family-name:var(--font-heading)] text-sm font-semibold tabular-nums transition-colors duration-300 ${
            isUrgent ? "text-gold" : "text-cyan"
          }`}
        >
          {remaining}s
        </span>
      </div>

      {/* Track */}
      <div className="relative h-2 w-full overflow-hidden rounded-full bg-white/[0.06]">
        <motion.div
          className={`h-full rounded-full ${barColor} ${glowColor} transition-colors duration-300`}
          style={{ transformOrigin: "left" }}
          animate={{ width: `${fraction * 100}%` }}
          transition={{ duration: 0.9, ease: "linear" }}
        />
      </div>
    </div>
  );
}
