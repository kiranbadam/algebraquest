"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { units } from "@/data/curriculum";
import { mathFacts } from "@/data/math-facts";
import Logo from "@/components/Logo";
import GlassCard from "@/components/GlassCard";
import ProgressBar from "@/components/ProgressBar";
import MissionCard from "@/components/MissionCard";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.3 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 100, damping: 14 },
  },
};

const motivationalQuotes = [
  { quote: "The only way to learn mathematics is to do mathematics.", author: "Paul Halmos" },
  { quote: "Pure mathematics is, in its way, the poetry of logical ideas.", author: "Albert Einstein" },
  { quote: "Mathematics is not about numbers, equations, or algorithms: it is about understanding.", author: "William Paul Thurston" },
  { quote: "Do not worry about your difficulties in mathematics. I can assure you mine are still greater.", author: "Albert Einstein" },
];

export default function Home() {
  const todayIndex = Math.floor(
    (new Date().getFullYear() * 366 +
      new Date().getMonth() * 31 +
      new Date().getDate()) %
      mathFacts.length
  );
  const todayFact = mathFacts[todayIndex];

  const [quoteIndex, setQuoteIndex] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setQuoteIndex((prev) => (prev + 1) % motivationalQuotes.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);
  const currentQuote = motivationalQuotes[quoteIndex];

  // Demo state — in production this comes from the DB
  const getMissionStatus = (unitId: number) => {
    if (unitId <= 3) return "complete" as const;
    if (unitId === 4) return "active" as const;
    return "locked" as const;
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-navy">
      {/* Background decorative gradients */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-cyan/5 blur-[120px]" />
        <div className="absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full bg-gold/5 blur-[120px]" />
        <div className="absolute top-1/2 left-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan/3 blur-[160px]" />
      </div>

      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center px-4 pt-24 pb-8 text-center sm:pt-32 sm:pb-12">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.1 }}
          className="relative mb-6"
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="h-28 w-28 rounded-full bg-cyan/20 animate-pulse-glow sm:h-36 sm:w-36" />
          </div>
          <div className="relative z-10 text-7xl sm:text-8xl select-none drop-shadow-[0_0_30px_rgba(0,210,255,0.4)]">
            🕵️
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="font-[family-name:var(--font-heading)] text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
        >
          <span className="text-gradient">Welcome, Agent!</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-4 max-w-2xl text-lg text-gray-400 sm:text-xl"
        >
          Your mission: master 7th grade algebra. Crack codes, solve equations,
          and rise through the ranks of AlgebraQuest.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mt-6 w-full max-w-xs"
        >
          <div className="text-sm text-gray-400 mb-2">12% Complete · Field Agent</div>
          <ProgressBar value={12} />
        </motion.div>
      </section>

      {/* Math Fact of the Day */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="relative mx-auto mb-12 max-w-3xl px-4"
      >
        <GlassCard>
          <div className="mb-3 flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-cyan/15 text-xl">
              🧠
            </span>
            <h2 className="font-[family-name:var(--font-heading)] text-lg font-semibold text-cyan sm:text-xl">
              Math Fact of the Day
            </h2>
          </div>
          <p className="text-base leading-relaxed text-gray-300 sm:text-lg">
            {todayFact}
          </p>
        </GlassCard>
      </motion.section>

      {/* Current Mission */}
      <section className="relative mx-auto max-w-6xl px-4 pb-4">
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1.0 }}
          className="mb-6 font-[family-name:var(--font-heading)] text-2xl font-bold tracking-tight sm:text-3xl"
        >
          <span className="text-gradient">Current Mission</span>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
          className="mb-12"
        >
          <div className="max-w-xl">
            <MissionCard unit={units[3]} status="active" progress={60} />
          </div>
        </motion.div>
      </section>

      {/* All Missions Grid */}
      <section className="relative mx-auto max-w-6xl px-4 pb-8">
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1.2 }}
          className="mb-8 font-[family-name:var(--font-heading)] text-2xl font-bold tracking-tight sm:text-3xl"
        >
          <span className="text-gradient">All Missions</span>
        </motion.h2>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {units.map((unit) => (
            <motion.div key={unit.id} variants={itemVariants}>
              <MissionCard
                unit={unit}
                status={getMissionStatus(unit.id)}
                progress={unit.id === 4 ? 60 : undefined}
              />
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Motivational Quote */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.4 }}
        className="relative mx-auto max-w-3xl px-4 py-12 sm:py-16"
      >
        <div className="text-center">
          <div className="mb-4 flex justify-center">
            <div className="h-px w-16 bg-gradient-to-r from-transparent via-cyan/50 to-transparent" />
          </div>
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={quoteIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <span className="absolute -top-6 -left-2 text-5xl font-serif text-cyan/15 select-none sm:-left-4 sm:-top-8 sm:text-7xl">
                &ldquo;
              </span>
              <p className="text-lg italic leading-relaxed text-gray-300 sm:text-xl">
                {currentQuote.quote}
              </p>
              <footer className="mt-3 text-sm font-medium text-gold sm:text-base">
                — {currentQuote.author}
              </footer>
            </motion.blockquote>
          </AnimatePresence>
          <div className="mt-4 flex justify-center">
            <div className="h-px w-16 bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
          </div>
          <div className="mt-4 flex justify-center gap-1.5">
            {motivationalQuotes.map((_, i) => (
              <button
                key={i}
                onClick={() => setQuoteIndex(i)}
                aria-label={`Go to quote ${i + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === quoteIndex
                    ? "w-6 bg-cyan"
                    : "w-1.5 bg-white/20 hover:bg-white/40"
                }`}
              />
            ))}
          </div>
        </div>
      </motion.section>

      {/* Footer */}
      <footer className="relative pb-8 text-center">
        <p className="text-sm text-gray-500">
          Made with 🧠 for future math agents
        </p>
      </footer>
    </div>
  );
}
