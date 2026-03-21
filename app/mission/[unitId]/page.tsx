"use client";

import { notFound } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { use } from "react";
import { units } from "@/data/curriculum";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.2 },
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

interface PageProps {
  params: Promise<{ unitId: string }>;
}

export default function MissionOverviewPage({ params }: PageProps) {
  const { unitId } = use(params);
  const unit = units.find((u) => u.id === Number(unitId));

  if (!unit) {
    notFound();
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-navy">
      {/* Background decorative gradients */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-cyan/5 blur-[120px]" />
        <div className="absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full bg-gold/5 blur-[120px]" />
        <div className="absolute top-1/2 left-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan/3 blur-[160px]" />
      </div>

      <div className="relative mx-auto max-w-5xl px-4 py-10 sm:py-16">
        {/* Back link */}
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Link
            href="/"
            className="group inline-flex items-center gap-2 text-sm text-gray-400 transition-colors duration-200 hover:text-cyan"
          >
            <span className="transition-transform duration-200 group-hover:-translate-x-1">
              ←
            </span>
            Back to Mission HQ
          </Link>
        </motion.div>

        {/* Mission header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-8 mb-10"
        >
          <div className="flex items-start gap-5">
            <div className="relative flex-shrink-0">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="h-20 w-20 rounded-full bg-cyan/15 animate-pulse-glow" />
              </div>
              <span className="relative z-10 block text-6xl select-none drop-shadow-[0_0_24px_rgba(0,210,255,0.35)]">
                {unit.emoji}
              </span>
            </div>
            <div>
              <p className="mb-1 text-sm font-medium uppercase tracking-widest text-cyan/70">
                Unit {unit.id} &mdash; {unit.name}
              </p>
              <h1 className="font-[family-name:var(--font-heading)] text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                <span className="text-gradient">{unit.missionName}</span>
              </h1>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-gray-400 sm:text-lg">
                {unit.description}
              </p>
            </div>
          </div>

          {/* Divider */}
          <div className="mt-8 h-px w-full bg-gradient-to-r from-cyan/30 via-white/10 to-transparent" />
        </motion.div>

        {/* Topics section heading */}
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mb-6 font-[family-name:var(--font-heading)] text-xl font-semibold tracking-tight text-white/80 sm:text-2xl"
        >
          Mission Objectives
          <span className="ml-2 text-sm font-normal text-gray-500">
            ({unit.topics.length} topics)
          </span>
        </motion.h2>

        {/* Topics grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid gap-4 sm:grid-cols-2"
        >
          {unit.topics.map((topic, index) => (
            <motion.div key={topic.id} variants={itemVariants}>
              <Link
                href={`/mission/${unit.id}/${topic.id}`}
                className="group block h-full"
              >
                <div className="relative h-full overflow-hidden rounded-2xl border border-cyan/15 bg-navy-card p-6 transition-all duration-300 hover:border-cyan/35 hover:shadow-[0_8px_40px_rgba(0,210,255,0.12)] hover:-translate-y-1">
                  {/* Shimmer overlay */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.03] to-transparent opacity-0 group-hover:opacity-100 group-hover:animate-shimmer transition-opacity duration-300" />

                  <div className="flex items-start gap-4">
                    {/* Numbered badge */}
                    <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-cyan/10 border border-cyan/20 font-[family-name:var(--font-heading)] text-base font-bold text-cyan transition-colors duration-200 group-hover:bg-cyan/20">
                      {index + 1}
                    </span>

                    <div className="flex-1 min-w-0">
                      <h3 className="font-[family-name:var(--font-heading)] text-base font-semibold text-white transition-colors duration-200 group-hover:text-cyan sm:text-lg">
                        {topic.name}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-gray-400 group-hover:text-gray-300 transition-colors duration-200">
                        {topic.description}
                      </p>
                    </div>
                  </div>

                  {/* Start CTA */}
                  <div className="mt-5 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan/10 px-3 py-1 text-xs font-medium text-cyan border border-cyan/20 transition-all duration-200 group-hover:bg-cyan group-hover:text-navy group-hover:border-cyan">
                      Start &rarr;
                    </span>
                    <span className="text-xs text-gray-500 group-hover:text-gray-400 transition-colors duration-200">
                      Active
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* Footer note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="mt-10 text-center text-sm text-gray-500"
        >
          Complete all {unit.topics.length} objectives to finish Mission:{" "}
          <span className="text-gray-400">{unit.missionName}</span>
        </motion.p>
      </div>
    </div>
  );
}
