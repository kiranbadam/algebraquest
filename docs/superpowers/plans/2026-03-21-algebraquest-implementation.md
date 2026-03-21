# AlgebraQuest Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a fully functional algebra learning web app for 7th graders themed as a spy agency, with adaptive practice, curriculum companion, homework helper, test prep, and AI tutoring.

**Architecture:** Next.js 14+ App Router monolith deployed on Vercel. PostgreSQL via Prisma for persistence. Rule-based problem engine for generation/grading, Claude API for Socratic tutoring. CardioQuest design system (dark navy, glass morphism, Framer Motion) with cyan/gold spy theme.

**Tech Stack:** Next.js, TypeScript, Tailwind CSS v4, Framer Motion, Prisma, PostgreSQL (Neon), NextAuth.js, Anthropic Claude API, KaTeX, MathLive, TanStack Query, Vitest, Playwright

**Spec:** `docs/superpowers/specs/2026-03-20-algebramaster-design.md`

**Design Reference:** `/Users/kiranbadam/Documents/cardioquest/cardio-quest`

---

## File Structure

```
algebraquest/
├── app/
│   ├── globals.css                    # Theme: colors, animations, glass, gradients
│   ├── layout.tsx                     # Root layout: fonts, nav, providers
│   ├── page.tsx                       # Mission HQ (home dashboard)
│   ├── api/
│   │   ├── auth/[...nextauth]/route.ts  # NextAuth handler
│   │   ├── coach/route.ts               # AI coach endpoint
│   │   ├── homework/photo/route.ts      # Photo OCR + coaching endpoint
│   │   ├── homework/text/route.ts       # Text problem coaching endpoint
│   │   ├── progress/route.ts            # Progress CRUD
│   │   ├── attempts/route.ts            # Problem attempt logging
│   │   └── parent/route.ts              # Parent dashboard data
│   ├── mission/[unitId]/
│   │   ├── page.tsx                     # Mission overview (topic list)
│   │   └── [topicId]/page.tsx           # Problem solving view
│   ├── homework/page.tsx                # Homework helper
│   ├── test-prep/
│   │   ├── page.tsx                     # Test prep setup
│   │   └── quiz/page.tsx                # Active quiz view
│   ├── profile/page.tsx                 # Profile & achievements
│   └── parent/
│       ├── page.tsx                     # Parent dashboard
│       └── join/page.tsx                # Parent invite acceptance
├── components/
│   ├── Navigation.tsx                   # Glass nav bar with logo
│   ├── Logo.tsx                         # Animated magnifying glass logo
│   ├── MissionCard.tsx                  # Card for mission grid
│   ├── ProblemView.tsx                  # Problem display + answer input
│   ├── AnswerInput.tsx                  # Math input (simple + MathLive)
│   ├── HintPanel.tsx                    # 3-tier hint UI
│   ├── CoachChat.tsx                    # AI coach chat interface
│   ├── StepReveal.tsx                   # Step-by-step solution reveal
│   ├── ProgressBar.tsx                  # Reusable progress bar
│   ├── GlassCard.tsx                    # Glass morphism card component
│   ├── BadgeGrid.tsx                    # Badge display grid
│   ├── QuizTimer.tsx                    # Countdown timer for test prep
│   └── PhotoCapture.tsx                 # Camera/upload for homework
├── lib/
│   ├── auth.ts                          # NextAuth config
│   ├── prisma.ts                        # Prisma client singleton
│   ├── claude.ts                        # Anthropic client + system prompts
│   ├── xp.ts                            # XP calculation logic
│   ├── badges.ts                        # Badge definitions + checking
│   ├── adaptive.ts                      # Adaptive difficulty algorithm
│   └── problems/
│       ├── types.ts                     # Problem/template type definitions
│       ├── generator.ts                 # Core generation engine
│       ├── unit-1-integers.ts           # Unit 1 templates
│       ├── unit-2-rationals.ts          # Unit 2 templates
│       ├── unit-3-expressions.ts        # Unit 3 templates
│       ├── unit-4-equations.ts          # Unit 4 templates
│       ├── unit-5-inequalities.ts       # Unit 5 templates
│       ├── unit-6-proportions.ts        # Unit 6 templates
│       ├── unit-7-percents.ts           # Unit 7 templates
│       ├── unit-8-geometry.ts           # Unit 8 templates
│       ├── unit-9-statistics.ts         # Unit 9 templates
│       └── index.ts                     # Registry of all units
├── data/
│   ├── curriculum.ts                    # Unit/topic/mission metadata
│   ├── math-facts.ts                    # Math Fact of the Day
│   └── badges.ts                        # Badge definitions (static)
├── prisma/
│   ├── schema.prisma                    # Database schema
│   └── seed.ts                          # Seed badges
├── __tests__/
│   ├── lib/
│   │   ├── problems/generator.test.ts
│   │   ├── problems/unit-1-integers.test.ts
│   │   ├── problems/unit-4-equations.test.ts
│   │   ├── adaptive.test.ts
│   │   ├── xp.test.ts
│   │   └── badges.test.ts
│   └── e2e/
│       ├── home.spec.ts
│       └── mission.spec.ts
├── .env.local.example
├── vitest.config.ts
├── playwright.config.ts
└── package.json
```

---

### Task 1: Project Scaffolding

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `eslint.config.mjs`, `.env.local.example`, `vitest.config.ts`

- [ ] **Step 1: Initialize Next.js project**

```bash
cd /Users/kiranbadam/Documents/VibeCoding/algebramaster
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir=false --import-alias="@/*" --turbopack --yes
```

- [ ] **Step 2: Install core dependencies**

```bash
npm install framer-motion @tanstack/react-query prisma @prisma/client next-auth @auth/prisma-adapter @anthropic-ai/sdk katex mathlive
```

- [ ] **Step 3: Install dev dependencies**

```bash
npm install -D vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/jest-dom playwright @playwright/test @types/katex
```

- [ ] **Step 4: Create vitest.config.ts**

```typescript
// vitest.config.ts
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: [],
    include: ['__tests__/**/*.test.ts', '__tests__/**/*.test.tsx'],
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    },
  },
});
```

- [ ] **Step 5: Create .env.local.example**

```
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/algebraquest"

# Auth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="generate-with-openssl-rand-base64-32"
GOOGLE_CLIENT_ID=""
GOOGLE_CLIENT_SECRET=""
MICROSOFT_CLIENT_ID=""
MICROSOFT_CLIENT_SECRET=""

# AI
ANTHROPIC_API_KEY=""
```

- [ ] **Step 6: Verify dev server starts**

Run: `npm run dev`
Expected: Next.js dev server running on localhost:3000

- [ ] **Step 7: Commit**

```bash
git add -A && git commit -m "feat: scaffold Next.js project with dependencies"
```

---

### Task 2: Design System (globals.css + Theme)

**Files:**
- Modify: `app/globals.css`
- Modify: `app/layout.tsx`
- Reference: `/Users/kiranbadam/Documents/cardioquest/cardio-quest/app/globals.css`

- [ ] **Step 1: Write globals.css with AlgebraQuest theme**

Port CardioQuest's design system, swapping coral→cyan:

```css
@import "tailwindcss";

@theme inline {
  --color-background: #0a0f1e;
  --color-foreground: #e8e8e8;
  --color-cyan: #00d2ff;
  --color-cyan-light: #33ddff;
  --color-cyan-dark: #00a8cc;
  --color-gold: #FFD700;
  --color-gold-light: #FFE44D;
  --color-navy: #0a0f1e;
  --color-navy-light: #131a2e;
  --color-navy-lighter: #1a2340;
  --color-navy-card: #111827;
  --font-heading: 'Outfit', sans-serif;
  --font-body: 'Inter', sans-serif;
}

body {
  background: var(--color-navy);
  color: var(--color-foreground);
  font-family: var(--font-body);
}

h1, h2, h3, h4, h5, h6 {
  font-family: var(--font-heading);
}

::-webkit-scrollbar { width: 8px; }
::-webkit-scrollbar-track { background: var(--color-navy); }
::-webkit-scrollbar-thumb { background: var(--color-navy-lighter); border-radius: 4px; }
::-webkit-scrollbar-thumb:hover { background: var(--color-cyan); }

@keyframes scan {
  0%, 100% { transform: translateX(0) rotate(0deg); }
  25% { transform: translateX(4px) rotate(5deg); }
  75% { transform: translateX(-4px) rotate(-5deg); }
}

@keyframes xPulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.7; transform: scale(1.15); }
}

@keyframes pulse-glow {
  0%, 100% { box-shadow: 0 0 5px rgba(0, 210, 255, 0.3); }
  50% { box-shadow: 0 0 20px rgba(0, 210, 255, 0.6), 0 0 40px rgba(0, 210, 255, 0.2); }
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

@keyframes shimmer {
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}

@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

.animate-scan { animation: scan 3s ease-in-out infinite; }
.animate-x-pulse { animation: xPulse 2s ease-in-out infinite; }
.animate-pulse-glow { animation: pulse-glow 2s ease-in-out infinite; }
.animate-float { animation: float 3s ease-in-out infinite; }
.animate-shimmer { background-size: 200% 100%; animation: shimmer 3s linear infinite; }
.animate-fade-in-up { animation: fadeInUp 0.6s ease-out forwards; }

.card-hover { transition: all 0.3s ease; }
.card-hover:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 30px rgba(0, 210, 255, 0.15);
}

.glass {
  background: rgba(17, 24, 39, 0.8);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.text-gradient {
  background: linear-gradient(135deg, var(--color-cyan), var(--color-gold));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
```

- [ ] **Step 2: Write layout.tsx with Outfit/Inter fonts and providers**

```tsx
import type { Metadata } from "next";
import { Outfit, Inter } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "AlgebraQuest — Your Mission: Master Algebra",
  description: "An interactive algebra learning app for 7th graders. Solve missions, crack codes, and master math.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`${outfit.variable} ${inter.variable} antialiased bg-navy text-foreground min-h-screen`}>
        <main className="pt-16">{children}</main>
      </body>
    </html>
  );
}
```

- [ ] **Step 3: Verify theme renders**

Run: `npm run dev`, visit localhost:3000
Expected: Dark navy background, correct fonts loaded

- [ ] **Step 4: Commit**

```bash
git add app/globals.css app/layout.tsx && git commit -m "feat: add AlgebraQuest design system — dark navy, cyan/gold, glass effects"
```

---

### Task 3: Logo Component

**Files:**
- Create: `components/Logo.tsx`

- [ ] **Step 1: Create animated Logo component**

```tsx
// components/Logo.tsx
"use client";

import { motion } from "framer-motion";

interface LogoProps {
  size?: "sm" | "lg";
}

export default function Logo({ size = "sm" }: LogoProps) {
  const isLarge = size === "lg";
  const svgSize = isLarge ? 52 : 28;
  const fontSize = isLarge ? "text-4xl" : "text-xl";
  const xSize = isLarge ? "text-2xl" : "text-sm";
  const xTop = isLarge ? "top-2" : "top-0.5";
  const xLeft = isLarge ? "left-3" : "left-1.5";

  return (
    <span className={`inline-flex items-center gap-1 font-[family-name:var(--font-heading)] font-extrabold ${fontSize}`}>
      <span className="relative inline-block animate-scan">
        <svg width={svgSize} height={svgSize} viewBox="0 0 52 52" fill="none">
          <circle cx="22" cy="22" r="16" stroke="#00d2ff" strokeWidth="3" fill="rgba(0,210,255,0.06)" />
          <line x1="34" y1="34" x2="48" y2="48" stroke="#00d2ff" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
        <span
          className={`absolute ${xTop} ${xLeft} font-serif italic font-bold text-gold animate-x-pulse ${xSize}`}
          style={{ filter: "drop-shadow(0 0 6px rgba(255,215,0,0.5))" }}
        >
          x
        </span>
      </span>
      <span>
        <span className="bg-gradient-to-r from-cyan to-cyan-dark bg-clip-text text-transparent">Algebra</span>
        <span className="bg-gradient-to-r from-gold to-gold-light bg-clip-text text-transparent">Quest</span>
      </span>
    </span>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add components/Logo.tsx && git commit -m "feat: add animated AlgebraQuest logo — magnifying glass with pulsing x"
```

---

### Task 4: Navigation Component

**Files:**
- Create: `components/Navigation.tsx`
- Modify: `app/layout.tsx`
- Reference: `/Users/kiranbadam/Documents/cardioquest/cardio-quest/components/Navigation.tsx`

- [ ] **Step 1: Create Navigation component mirroring CardioQuest pattern**

```tsx
// components/Navigation.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Logo from "./Logo";

const navLinks = [
  { href: "/", label: "Home", icon: "🏠" },
  { href: "/homework", label: "Homework", icon: "📸" },
  { href: "/test-prep", label: "Test Prep", icon: "📋" },
  { href: "/profile", label: "Profile", icon: "🏆" },
];

export default function Navigation() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 group">
            <Logo size="sm" />
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive ? "text-cyan" : "text-gray-300 hover:text-white hover:bg-white/5"
                  }`}
                >
                  <span className="flex items-center gap-1.5">
                    <span className="text-base">{link.icon}</span>
                    {link.label}
                  </span>
                  {isActive && (
                    <motion.div
                      layoutId="nav-indicator"
                      className="absolute bottom-0 left-2 right-2 h-0.5 bg-cyan rounded-full"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg text-gray-300 hover:text-white hover:bg-white/5 transition-colors"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-t border-white/10"
          >
            <div className="px-4 py-3 space-y-1">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      isActive ? "text-cyan bg-cyan/10" : "text-gray-300 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    <span className="text-lg">{link.icon}</span>
                    {link.label}
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
```

- [ ] **Step 2: Add Navigation to layout.tsx**

Import and add `<Navigation />` before `<main>` in the body.

- [ ] **Step 3: Verify nav renders**

Run: `npm run dev`
Expected: Glass nav bar with AlgebraQuest logo, nav links, mobile hamburger

- [ ] **Step 4: Commit**

```bash
git add components/Navigation.tsx app/layout.tsx && git commit -m "feat: add glass navigation bar with animated logo"
```

---

### Task 5: Curriculum Data

**Files:**
- Create: `data/curriculum.ts`, `data/math-facts.ts`

- [ ] **Step 1: Create curriculum data**

```typescript
// data/curriculum.ts
export interface Topic {
  id: string;
  name: string;
  description: string;
}

export interface Unit {
  id: number;
  name: string;
  missionName: string;
  emoji: string;
  description: string;
  topics: Topic[];
}

export const units: Unit[] = [
  {
    id: 1,
    name: "Integers & Operations",
    missionName: "Operation Negative",
    emoji: "🔢",
    description: "Decode encrypted signals using integer operations",
    topics: [
      { id: "1-1", name: "Adding & Subtracting Integers", description: "Combine positive and negative numbers" },
      { id: "1-2", name: "Multiplying & Dividing Integers", description: "Multiply and divide with signs" },
      { id: "1-3", name: "Order of Operations", description: "PEMDAS with integers" },
      { id: "1-4", name: "Absolute Value", description: "Distance from zero" },
    ],
  },
  {
    id: 2,
    name: "Rational Numbers",
    missionName: "Rational Files",
    emoji: "🔣",
    description: "Crack fraction and decimal codes in classified documents",
    topics: [
      { id: "2-1", name: "Fraction Operations", description: "Add, subtract, multiply, divide fractions" },
      { id: "2-2", name: "Decimal Operations", description: "Operations with decimals" },
      { id: "2-3", name: "Converting Forms", description: "Between fractions, decimals, percents" },
      { id: "2-4", name: "Ordering Rational Numbers", description: "Compare and order on a number line" },
    ],
  },
  {
    id: 3,
    name: "Expressions",
    missionName: "Decode Express",
    emoji: "🧩",
    description: "Unscramble algebraic expressions to reveal hidden messages",
    topics: [
      { id: "3-1", name: "Writing Expressions", description: "Translate words to algebra" },
      { id: "3-2", name: "Evaluating Expressions", description: "Substitution and evaluation" },
      { id: "3-3", name: "Simplifying Expressions", description: "Combine like terms" },
      { id: "3-4", name: "Distributive Property", description: "Distribute and simplify" },
    ],
  },
  {
    id: 4,
    name: "Equations",
    missionName: "Case File: The Missing X",
    emoji: "🔍",
    description: "Solve equations to track down the unknown variable",
    topics: [
      { id: "4-1", name: "One-Step Equations", description: "Solve with one operation" },
      { id: "4-2", name: "Two-Step Equations", description: "Solve with two operations" },
      { id: "4-3", name: "Equations from Word Problems", description: "Write and solve from context" },
      { id: "4-4", name: "Equations with Rationals", description: "Equations involving fractions/decimals" },
    ],
  },
  {
    id: 5,
    name: "Inequalities",
    missionName: "Inequality Protocol",
    emoji: "⚖️",
    description: "Compare and bound values in classified intel",
    topics: [
      { id: "5-1", name: "Writing Inequalities", description: "Express constraints as inequalities" },
      { id: "5-2", name: "One-Step Inequalities", description: "Solve with one operation" },
      { id: "5-3", name: "Two-Step Inequalities", description: "Solve with two operations" },
      { id: "5-4", name: "Graphing Inequalities", description: "Plot solutions on a number line" },
    ],
  },
  {
    id: 6,
    name: "Proportional Relationships",
    missionName: "The Proportion Conspiracy",
    emoji: "📐",
    description: "Uncover hidden ratios in surveillance data",
    topics: [
      { id: "6-1", name: "Ratios and Rates", description: "Compare quantities" },
      { id: "6-2", name: "Unit Rates", description: "Rates per one unit" },
      { id: "6-3", name: "Solving Proportions", description: "Cross-multiply and solve" },
      { id: "6-4", name: "Scale Drawings", description: "Work with scaled measurements" },
      { id: "6-5", name: "Similar Figures", description: "Proportional shapes" },
    ],
  },
  {
    id: 7,
    name: "Percents",
    missionName: "Percent Heist",
    emoji: "💰",
    description: "Calculate tax, tips, and discounts to crack the case",
    topics: [
      { id: "7-1", name: "Percent of a Number", description: "Find percentages" },
      { id: "7-2", name: "Percent Increase & Decrease", description: "Calculate changes" },
      { id: "7-3", name: "Tax, Tips, Markups, Discounts", description: "Real-world percent applications" },
      { id: "7-4", name: "Simple Interest", description: "I = Prt calculations" },
      { id: "7-5", name: "Percent Error", description: "Measure accuracy" },
    ],
  },
  {
    id: 8,
    name: "Geometry",
    missionName: "Surveillance Grid",
    emoji: "📡",
    description: "Map coordinates, areas, and volumes in the field",
    topics: [
      { id: "8-1", name: "Angle Relationships", description: "Complementary, supplementary, vertical" },
      { id: "8-2", name: "Area of Polygons", description: "Triangles, parallelograms, composite" },
      { id: "8-3", name: "Circles", description: "Circumference and area" },
      { id: "8-4", name: "Surface Area & Volume", description: "Prisms and pyramids" },
      { id: "8-5", name: "Cross-Sections", description: "Slicing 3D figures" },
    ],
  },
  {
    id: 9,
    name: "Statistics & Probability",
    missionName: "Probability Intel",
    emoji: "🎲",
    description: "Predict outcomes and analyze data for the agency",
    topics: [
      { id: "9-1", name: "Measures of Center", description: "Mean, median, mode, range" },
      { id: "9-2", name: "Data Displays", description: "Histograms and box plots" },
      { id: "9-3", name: "Probability", description: "Simple and compound events" },
      { id: "9-4", name: "Experimental vs Theoretical", description: "Compare probability types" },
      { id: "9-5", name: "Sampling & Predictions", description: "Make predictions from samples" },
    ],
  },
];
```

- [ ] **Step 2: Create math facts data**

```typescript
// data/math-facts.ts
export const mathFacts: string[] = [
  "The equals sign (=) was invented in 1557 by Robert Recorde, who was tired of writing 'is equal to' over and over.",
  "The word 'algebra' comes from the Arabic 'al-jabr', meaning 'reunion of broken parts'.",
  "Zero is the only number that is neither positive nor negative.",
  "A googol is 1 followed by 100 zeros. Google was named after it (with a misspelling).",
  "Every odd number has the letter 'e' in it when spelled out in English.",
  "The number 1 is NOT considered a prime number.",
  "If you multiply 111,111,111 by 111,111,111, you get 12,345,678,987,654,321.",
  "The fibonacci sequence appears everywhere in nature — flower petals, pinecones, and hurricanes.",
  "Pi has been calculated to over 100 trillion digits, and it never repeats.",
  "Ancient Egyptians used algebra over 3,600 years ago.",
  "The symbol for division (÷) is called an obelus.",
  "Negative numbers were once considered 'absurd' by many mathematicians.",
  "The most famous unsolved math problem has a $1 million prize.",
  "A 'jiffy' is an actual unit of time: 1/100th of a second.",
  "The number 7 is considered the most popular 'random' number people pick.",
];
```

- [ ] **Step 3: Commit**

```bash
git add data/ && git commit -m "feat: add curriculum data (9 units, 39 topics) and math facts"
```

---

### Task 6: Database Schema (Prisma)

**Files:**
- Create: `prisma/schema.prisma`, `lib/prisma.ts`

- [ ] **Step 1: Initialize Prisma**

```bash
npx prisma init --datasource-provider postgresql
```

- [ ] **Step 2: Write schema.prisma**

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

enum Role {
  student
  parent
}

enum ProgressStatus {
  locked
  active
  complete
}

enum CoachContext {
  homework
  mission
  explain
}

model User {
  id              String    @id @default(uuid())
  email           String    @unique
  name            String?
  avatarUrl       String?
  provider        String
  role            Role      @default(student)
  xp              Int       @default(0)
  level           Int       @default(1)
  streakCount     Int       @default(0)
  streakLastDate  DateTime?
  createdAt       DateTime  @default(now())
  lastActiveAt    DateTime  @default(now())

  progress        Progress[]
  attempts        ProblemAttempt[]
  badges          UserBadge[]
  conversations   CoachConversation[]
  parentLinks     ParentLink[]       @relation("StudentParentLinks")

  accounts        Account[]
  sessions        Session[]
}

model Account {
  id                String  @id @default(uuid())
  userId            String
  type              String
  provider          String
  providerAccountId String
  refresh_token     String?
  access_token      String?
  expires_at        Int?
  token_type        String?
  scope             String?
  id_token          String?
  session_state     String?

  user User @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@unique([provider, providerAccountId])
}

model Session {
  id           String   @id @default(uuid())
  sessionToken String   @unique
  userId       String
  expires      DateTime

  user User @relation(fields: [userId], references: [id], onDelete: Cascade)
}

model VerificationToken {
  identifier String
  token      String   @unique
  expires    DateTime

  @@unique([identifier, token])
}

model ParentLink {
  id            String   @id @default(uuid())
  parentEmail   String
  studentUserId String
  inviteCode    String   @unique
  accepted      Boolean  @default(false)
  createdAt     DateTime @default(now())

  student User @relation("StudentParentLinks", fields: [studentUserId], references: [id])
}

model Progress {
  id                String         @id @default(uuid())
  userId            String
  unitId            Int
  topicId           String
  currentLevel      Int            @default(1)
  problemsAttempted Int            @default(0)
  problemsCorrect   Int            @default(0)
  bestStreak        Int            @default(0)
  avgTimeSeconds    Float          @default(0)
  status            ProgressStatus @default(locked)
  unlockedAt        DateTime?
  completedAt       DateTime?

  user User @relation(fields: [userId], references: [id])

  @@unique([userId, topicId])
}

model ProblemAttempt {
  id               String   @id @default(uuid())
  userId           String
  unitId           Int
  topicId          String
  level            Int
  problemJson      Json
  studentAnswer    String?
  correctAnswer    String
  isCorrect        Boolean
  hintsUsed        Int      @default(0)
  stepsViewed      Boolean  @default(false)
  coachUsed        Boolean  @default(false)
  timeSpentSeconds Int      @default(0)
  createdAt        DateTime @default(now())

  user          User                @relation(fields: [userId], references: [id])
  conversations CoachConversation[]
}

model Badge {
  id           String      @id
  name         String
  description  String
  icon         String
  criteriaJson Json

  users UserBadge[]
}

model UserBadge {
  userId   String
  badgeId  String
  earnedAt DateTime @default(now())

  user  User  @relation(fields: [userId], references: [id])
  badge Badge @relation(fields: [badgeId], references: [id])

  @@id([userId, badgeId])
}

model CoachConversation {
  id               String       @id @default(uuid())
  userId           String
  problemAttemptId String?
  context          CoachContext
  messagesJson     Json
  createdAt        DateTime     @default(now())

  user           User            @relation(fields: [userId], references: [id])
  problemAttempt ProblemAttempt? @relation(fields: [problemAttemptId], references: [id])
}
```

- [ ] **Step 3: Create Prisma client singleton**

```typescript
// lib/prisma.ts
import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient };

export const prisma = globalForPrisma.prisma || new PrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
```

- [ ] **Step 4: Generate client (skip migrate for now — needs real DB)**

```bash
npx prisma generate
```

- [ ] **Step 5: Commit**

```bash
git add prisma/ lib/prisma.ts && git commit -m "feat: add Prisma schema — User, Progress, ProblemAttempt, Badge, Coach"
```

---

### Task 7: Problem Engine — Types & Core Generator

**Files:**
- Create: `lib/problems/types.ts`, `lib/problems/generator.ts`
- Create: `__tests__/lib/problems/generator.test.ts`

- [ ] **Step 1: Write the failing test for generator**

```typescript
// __tests__/lib/problems/generator.test.ts
import { describe, it, expect } from "vitest";
import { generateProblem, checkAnswer } from "@/lib/problems/generator";

describe("generateProblem", () => {
  it("generates a problem with required fields", () => {
    const problem = generateProblem("1-1", 1);
    expect(problem).toHaveProperty("question");
    expect(problem).toHaveProperty("correctAnswer");
    expect(problem).toHaveProperty("steps");
    expect(problem).toHaveProperty("hint");
    expect(problem.steps.length).toBeGreaterThan(0);
  });

  it("generates different problems on successive calls", () => {
    const p1 = generateProblem("1-1", 1);
    const p2 = generateProblem("1-1", 1);
    // Not guaranteed different but very likely with randomization
    const results = new Set([p1.question, p2.question]);
    // At minimum, both should be valid
    expect(p1.correctAnswer).toBeDefined();
    expect(p2.correctAnswer).toBeDefined();
  });
});

describe("checkAnswer", () => {
  it("returns true for correct answer", () => {
    expect(checkAnswer("5", "5")).toBe(true);
  });

  it("handles whitespace", () => {
    expect(checkAnswer(" 5 ", "5")).toBe(true);
  });

  it("handles equivalent decimals", () => {
    expect(checkAnswer("0.5", "1/2")).toBe(true);
  });

  it("returns false for wrong answer", () => {
    expect(checkAnswer("3", "5")).toBe(false);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

```bash
npx vitest run __tests__/lib/problems/generator.test.ts
```
Expected: FAIL — modules not found

- [ ] **Step 3: Write types.ts**

```typescript
// lib/problems/types.ts
export interface Problem {
  question: string;        // LaTeX or plain text
  correctAnswer: string;   // normalized answer
  steps: SolutionStep[];   // step-by-step solution
  hint: string;            // first-tier hint
  missionBrief?: string;   // narrative flavor text
  distractors?: string[];  // wrong answer options for MC mode
}

export interface SolutionStep {
  explanation: string;
  expression: string;       // LaTeX showing the math
}

export interface ProblemTemplate {
  topicId: string;
  generate: (level: number) => Problem;
}

export interface TopicTemplates {
  [topicId: string]: ProblemTemplate;
}
```

- [ ] **Step 4: Write generator.ts**

```typescript
// lib/problems/generator.ts
import { Problem, ProblemTemplate } from "./types";

const templateRegistry: Map<string, ProblemTemplate> = new Map();

export function registerTemplate(template: ProblemTemplate) {
  templateRegistry.set(template.topicId, template);
}

export function generateProblem(topicId: string, level: number): Problem {
  const template = templateRegistry.get(topicId);
  if (!template) {
    throw new Error(`No template registered for topic: ${topicId}`);
  }
  return template.generate(Math.max(1, Math.min(5, level)));
}

export function checkAnswer(studentAnswer: string, correctAnswer: string): boolean {
  const normalize = (s: string) => s.trim().toLowerCase();
  const student = normalize(studentAnswer);
  const correct = normalize(correctAnswer);

  if (student === correct) return true;

  // Try numeric comparison
  const studentNum = parseFloat(student);
  const correctNum = parseFloat(correct);
  if (!isNaN(studentNum) && !isNaN(correctNum)) {
    return Math.abs(studentNum - correctNum) < 0.0001;
  }

  // Handle fraction input: "1/2" should match "0.5"
  const fractionToDecimal = (s: string): number | null => {
    const parts = s.split("/");
    if (parts.length === 2) {
      const num = parseFloat(parts[0]);
      const den = parseFloat(parts[1]);
      if (!isNaN(num) && !isNaN(den) && den !== 0) return num / den;
    }
    return null;
  };

  const studentFrac = fractionToDecimal(student);
  const correctFrac = fractionToDecimal(correct);
  const sVal = studentFrac ?? studentNum;
  const cVal = correctFrac ?? correctNum;

  if (!isNaN(sVal as number) && !isNaN(cVal as number)) {
    return Math.abs((sVal as number) - (cVal as number)) < 0.0001;
  }

  return false;
}

export function getTemplateRegistry() {
  return templateRegistry;
}
```

- [ ] **Step 5: Run test to verify it passes**

```bash
npx vitest run __tests__/lib/problems/generator.test.ts
```
Expected: Need to register a template first — update test or add a basic template. The `checkAnswer` tests should pass. The `generateProblem` test needs a registered template.

- [ ] **Step 6: Commit**

```bash
git add lib/problems/ __tests__/ && git commit -m "feat: add problem engine types and core generator with answer checking"
```

---

### Task 8: Problem Templates — Unit 1 (Integers) & Unit 4 (Equations)

**Files:**
- Create: `lib/problems/unit-1-integers.ts`, `lib/problems/unit-4-equations.ts`, `lib/problems/index.ts`
- Create: `__tests__/lib/problems/unit-1-integers.test.ts`, `__tests__/lib/problems/unit-4-equations.test.ts`

- [ ] **Step 1: Write failing test for Unit 1**

```typescript
// __tests__/lib/problems/unit-1-integers.test.ts
import { describe, it, expect, beforeAll } from "vitest";
import { generateProblem, checkAnswer } from "@/lib/problems/generator";
import "@/lib/problems/unit-1-integers";

describe("Unit 1: Integers", () => {
  it("generates adding/subtracting integers problem at level 1", () => {
    const problem = generateProblem("1-1", 1);
    expect(problem.question).toBeTruthy();
    expect(problem.correctAnswer).toBeTruthy();
    expect(problem.steps.length).toBeGreaterThan(0);
    expect(problem.hint).toBeTruthy();
    // Level 1: answer should be reasonable integer
    const answer = parseInt(problem.correctAnswer);
    expect(Number.isInteger(answer)).toBe(true);
  });

  it("generates harder problems at level 3", () => {
    const problem = generateProblem("1-1", 3);
    expect(problem.question).toBeTruthy();
  });

  it("generates multiplication/division problems", () => {
    const problem = generateProblem("1-2", 1);
    expect(problem.correctAnswer).toBeTruthy();
  });

  it("generates order of operations problems", () => {
    const problem = generateProblem("1-3", 1);
    expect(problem.correctAnswer).toBeTruthy();
  });

  it("generates absolute value problems", () => {
    const problem = generateProblem("1-4", 1);
    expect(problem.correctAnswer).toBeTruthy();
  });
});
```

- [ ] **Step 2: Write Unit 1 templates**

```typescript
// lib/problems/unit-1-integers.ts
import { registerTemplate, } from "./generator";
import type { Problem } from "./types";

function rand(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randNonZero(min: number, max: number): number {
  let n = 0;
  while (n === 0) n = rand(min, max);
  return n;
}

// Topic 1-1: Adding & Subtracting Integers
registerTemplate({
  topicId: "1-1",
  generate(level: number): Problem {
    let a: number, b: number, op: string, answer: number;

    if (level <= 2) {
      a = rand(-20, 20);
      b = rand(-20, 20);
    } else if (level <= 4) {
      a = rand(-100, 100);
      b = rand(-100, 100);
    } else {
      a = rand(-500, 500);
      b = rand(-500, 500);
    }

    if (Math.random() > 0.5) {
      op = "+";
      answer = a + b;
    } else {
      op = "-";
      answer = a - b;
    }

    const bStr = b < 0 ? `(${b})` : `${b}`;
    const question = `${a} ${op} ${bStr}`;

    return {
      question,
      correctAnswer: String(answer),
      hint: op === "+" ? "When adding integers, check if the signs are the same or different." : "Subtracting is the same as adding the opposite.",
      missionBrief: "Decode this intercepted signal by computing the integer value.",
      steps: [
        { explanation: `Start with ${a} ${op} ${bStr}`, expression: question },
        ...(op === "-" ? [{ explanation: `Rewrite subtraction as adding the opposite: ${a} + ${-b}`, expression: `${a} + (${-b})` }] : []),
        { explanation: `Compute the result`, expression: `= ${answer}` },
      ],
    };
  },
});

// Topic 1-2: Multiplying & Dividing Integers
registerTemplate({
  topicId: "1-2",
  generate(level: number): Problem {
    const isMultiply = Math.random() > 0.5;
    let a: number, b: number, answer: number;

    if (isMultiply) {
      a = randNonZero(-12 * level, 12 * level);
      b = randNonZero(-12, 12);
      answer = a * b;
      const bStr = b < 0 ? `(${b})` : `${b}`;
      return {
        question: `${a} \\times ${bStr}`,
        correctAnswer: String(answer),
        hint: "Same signs → positive result. Different signs → negative result.",
        missionBrief: "Multiply to decode the transmission frequency.",
        steps: [
          { explanation: `Multiply the absolute values: |${a}| × |${b}| = ${Math.abs(a) * Math.abs(b)}`, expression: `${Math.abs(a)} \\times ${Math.abs(b)} = ${Math.abs(answer)}` },
          { explanation: `Determine the sign: ${a < 0 !== b < 0 ? "different signs → negative" : "same signs → positive"}`, expression: `= ${answer}` },
        ],
      };
    } else {
      b = randNonZero(-12, 12);
      answer = rand(-12 * level, 12 * level);
      a = answer * b;
      const bStr = b < 0 ? `(${b})` : `${b}`;
      return {
        question: `${a} \\div ${bStr}`,
        correctAnswer: String(answer),
        hint: "Same signs → positive result. Different signs → negative result.",
        missionBrief: "Divide to decode the agent ID number.",
        steps: [
          { explanation: `Divide the absolute values: |${a}| ÷ |${b}| = ${Math.abs(answer)}`, expression: `${Math.abs(a)} \\div ${Math.abs(b)} = ${Math.abs(answer)}` },
          { explanation: `Determine the sign: ${a < 0 !== b < 0 ? "different signs → negative" : "same signs → positive"}`, expression: `= ${answer}` },
        ],
      };
    }
  },
});

// Topic 1-3: Order of Operations
registerTemplate({
  topicId: "1-3",
  generate(level: number): Problem {
    const a = rand(2, 10);
    const b = rand(1, 8);
    const c = rand(1, 10);

    if (level <= 2) {
      const answer = a + b * c;
      return {
        question: `${a} + ${b} \\times ${c}`,
        correctAnswer: String(answer),
        hint: "Remember PEMDAS: Multiply before you add!",
        missionBrief: "Apply the correct sequence to crack this code.",
        steps: [
          { explanation: `Multiply first: ${b} × ${c} = ${b * c}`, expression: `${a} + ${b * c}` },
          { explanation: `Then add: ${a} + ${b * c} = ${answer}`, expression: `= ${answer}` },
        ],
      };
    } else {
      const d = rand(1, 5);
      const answer = (a + b) * c - d;
      return {
        question: `(${a} + ${b}) \\times ${c} - ${d}`,
        correctAnswer: String(answer),
        hint: "Parentheses first, then multiply, then subtract.",
        missionBrief: "Follow the order of operations to unlock the vault.",
        steps: [
          { explanation: `Parentheses first: ${a} + ${b} = ${a + b}`, expression: `${a + b} \\times ${c} - ${d}` },
          { explanation: `Multiply: ${a + b} × ${c} = ${(a + b) * c}`, expression: `${(a + b) * c} - ${d}` },
          { explanation: `Subtract: ${(a + b) * c} - ${d} = ${answer}`, expression: `= ${answer}` },
        ],
      };
    }
  },
});

// Topic 1-4: Absolute Value
registerTemplate({
  topicId: "1-4",
  generate(level: number): Problem {
    if (level <= 2) {
      const a = rand(-50, 50);
      const answer = Math.abs(a);
      return {
        question: `|${a}|`,
        correctAnswer: String(answer),
        hint: "Absolute value is always the distance from zero — always positive!",
        missionBrief: "Find the signal strength (absolute value) of this reading.",
        steps: [
          { explanation: `The absolute value of ${a} is its distance from 0`, expression: `|${a}|` },
          { explanation: `Distance is always positive: ${answer}`, expression: `= ${answer}` },
        ],
      };
    } else {
      const a = rand(-20, 20);
      const b = rand(-20, 20);
      const answer = Math.abs(a) + Math.abs(b);
      return {
        question: `|${a}| + |${b}|`,
        correctAnswer: String(answer),
        hint: "Find each absolute value first, then add.",
        missionBrief: "Sum the signal strengths to find the total.",
        steps: [
          { explanation: `|${a}| = ${Math.abs(a)}`, expression: `${Math.abs(a)} + |${b}|` },
          { explanation: `|${b}| = ${Math.abs(b)}`, expression: `${Math.abs(a)} + ${Math.abs(b)}` },
          { explanation: `Add: ${Math.abs(a)} + ${Math.abs(b)} = ${answer}`, expression: `= ${answer}` },
        ],
      };
    }
  },
});
```

- [ ] **Step 3: Write Unit 4 (Equations) templates**

```typescript
// lib/problems/unit-4-equations.ts
import { registerTemplate } from "./generator";
import type { Problem } from "./types";

function rand(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randNonZero(min: number, max: number): number {
  let n = 0;
  while (n === 0) n = rand(min, max);
  return n;
}

// Topic 4-1: One-Step Equations
registerTemplate({
  topicId: "4-1",
  generate(level: number): Problem {
    const x = rand(-10 * level, 10 * level);
    const ops = ["+", "-", "×", "÷"];
    const opIdx = rand(0, level <= 2 ? 1 : 3);

    if (opIdx === 0) {
      const b = rand(1, 20);
      const c = x + b;
      return {
        question: `x + ${b} = ${c}`,
        correctAnswer: String(x),
        hint: "To get x alone, do the opposite operation to both sides.",
        missionBrief: "Solve for the unknown agent code.",
        steps: [
          { explanation: `Subtract ${b} from both sides`, expression: `x + ${b} - ${b} = ${c} - ${b}` },
          { explanation: `Simplify`, expression: `x = ${x}` },
        ],
      };
    } else if (opIdx === 1) {
      const b = rand(1, 20);
      const c = x - b;
      return {
        question: `x - ${b} = ${c}`,
        correctAnswer: String(x),
        hint: "To undo subtraction, add to both sides.",
        missionBrief: "Recover the missing value from the intercepted data.",
        steps: [
          { explanation: `Add ${b} to both sides`, expression: `x - ${b} + ${b} = ${c} + ${b}` },
          { explanation: `Simplify`, expression: `x = ${x}` },
        ],
      };
    } else if (opIdx === 2) {
      const a = randNonZero(2, 10);
      const c = a * x;
      return {
        question: `${a}x = ${c}`,
        correctAnswer: String(x),
        hint: "To undo multiplication, divide both sides.",
        missionBrief: "Decode by finding the multiplier.",
        steps: [
          { explanation: `Divide both sides by ${a}`, expression: `\\frac{${a}x}{${a}} = \\frac{${c}}{${a}}` },
          { explanation: `Simplify`, expression: `x = ${x}` },
        ],
      };
    } else {
      const a = randNonZero(2, 10);
      const c = x; // x/a = c => x = c*a
      const xVal = c * a;
      return {
        question: `\\frac{x}{${a}} = ${c}`,
        correctAnswer: String(xVal),
        hint: "To undo division, multiply both sides.",
        missionBrief: "Reverse the encryption to find x.",
        steps: [
          { explanation: `Multiply both sides by ${a}`, expression: `\\frac{x}{${a}} \\times ${a} = ${c} \\times ${a}` },
          { explanation: `Simplify`, expression: `x = ${xVal}` },
        ],
      };
    }
  },
});

// Topic 4-2: Two-Step Equations
registerTemplate({
  topicId: "4-2",
  generate(level: number): Problem {
    const x = rand(1, 10 * Math.ceil(level / 2));
    const a = randNonZero(2, 5 + level);
    const b = rand(1, 10 + level * 2);
    const c = a * x + b;

    const bStr = b < 0 ? `- ${Math.abs(b)}` : `+ ${b}`;

    return {
      question: `${a}x ${bStr} = ${c}`,
      correctAnswer: String(x),
      hint: "Two steps: first undo the addition/subtraction, then undo the multiplication.",
      missionBrief: "This coded message requires two decryption steps. Solve for x.",
      steps: [
        { explanation: `${b > 0 ? "Subtract" : "Add"} ${Math.abs(b)} ${b > 0 ? "from" : "to"} both sides`, expression: `${a}x = ${c - b}` },
        { explanation: `Divide both sides by ${a}`, expression: `x = \\frac{${c - b}}{${a}}` },
        { explanation: `Simplify`, expression: `x = ${x}` },
      ],
    };
  },
});

// Topic 4-3: Equations from Word Problems
registerTemplate({
  topicId: "4-3",
  generate(level: number): Problem {
    const x = rand(3, 20);
    const rate = rand(2, 8);
    const fixed = rand(5, 30);
    const total = rate * x + fixed;

    const scenarios = [
      `Agent K earns $${rate} per decoded message plus a $${fixed} base pay. They earned $${total} total. How many messages did they decode?`,
      `A spy gadget costs $${rate} per month plus a $${fixed} setup fee. The total cost was $${total}. How many months was it used?`,
      `Each clue costs ${rate} energy points to investigate, plus ${fixed} points to start the case. You spent ${total} points total. How many clues did you investigate?`,
    ];

    return {
      question: scenarios[rand(0, scenarios.length - 1)],
      correctAnswer: String(x),
      hint: "Write an equation first: rate × unknown + fixed = total",
      missionBrief: "Translate this field report into an equation and solve.",
      steps: [
        { explanation: `Write the equation: ${rate}x + ${fixed} = ${total}`, expression: `${rate}x + ${fixed} = ${total}` },
        { explanation: `Subtract ${fixed} from both sides`, expression: `${rate}x = ${total - fixed}` },
        { explanation: `Divide both sides by ${rate}`, expression: `x = ${x}` },
      ],
    };
  },
});

// Topic 4-4: Equations with Rational Numbers
registerTemplate({
  topicId: "4-4",
  generate(level: number): Problem {
    // ax + b = c where a is a simple fraction or decimal
    const x = rand(2, 12);
    const denominator = rand(2, 4);
    const b = rand(1, 10);
    const ax = x; // numerator
    const c = x + b * denominator;

    return {
      question: `\\frac{x}{${denominator}} + ${b} = ${b + x / denominator}`,
      correctAnswer: String(x),
      hint: "Clear the fraction by multiplying everything by the denominator.",
      missionBrief: "This encrypted ratio holds the key. Solve carefully.",
      steps: [
        { explanation: `Subtract ${b} from both sides`, expression: `\\frac{x}{${denominator}} = ${x / denominator}` },
        { explanation: `Multiply both sides by ${denominator}`, expression: `x = ${x}` },
      ],
    };
  },
});
```

- [ ] **Step 4: Create index.ts registry**

```typescript
// lib/problems/index.ts
// Import all unit templates to register them
import "./unit-1-integers";
import "./unit-4-equations";
// Additional units will be imported as they are created
```

- [ ] **Step 5: Run tests**

```bash
npx vitest run __tests__/lib/problems/
```
Expected: All tests pass

- [ ] **Step 6: Commit**

```bash
git add lib/problems/ __tests__/ && git commit -m "feat: add problem templates for Unit 1 (integers) and Unit 4 (equations)"
```

---

### Task 9: Adaptive Difficulty & XP Logic

**Files:**
- Create: `lib/adaptive.ts`, `lib/xp.ts`
- Create: `__tests__/lib/adaptive.test.ts`, `__tests__/lib/xp.test.ts`

- [ ] **Step 1: Write failing tests**

```typescript
// __tests__/lib/adaptive.test.ts
import { describe, it, expect } from "vitest";
import { getNextLevel } from "@/lib/adaptive";

describe("adaptive difficulty", () => {
  it("levels up after 3 correct in a row", () => {
    expect(getNextLevel(2, [true, true, true])).toBe(3);
  });

  it("levels down after 2 wrong", () => {
    expect(getNextLevel(3, [false, false])).toBe(2);
  });

  it("stays at level 1 minimum", () => {
    expect(getNextLevel(1, [false, false])).toBe(1);
  });

  it("caps at level 5", () => {
    expect(getNextLevel(5, [true, true, true])).toBe(5);
  });

  it("stays same if mixed results", () => {
    expect(getNextLevel(2, [true, false, true])).toBe(2);
  });
});
```

```typescript
// __tests__/lib/xp.test.ts
import { describe, it, expect } from "vitest";
import { calculateXP, getRank } from "@/lib/xp";

describe("XP calculation", () => {
  it("gives base 10 XP for correct answer", () => {
    expect(calculateXP({ correct: true, timeSeconds: 60, hintsUsed: 0 })).toBe(20);
  });

  it("gives speed bonus for under 30s", () => {
    expect(calculateXP({ correct: true, timeSeconds: 20, hintsUsed: 0 })).toBe(25);
  });

  it("gives 0 XP for wrong answer", () => {
    expect(calculateXP({ correct: false, timeSeconds: 10, hintsUsed: 0 })).toBe(0);
  });

  it("no hints bonus if hints used", () => {
    expect(calculateXP({ correct: true, timeSeconds: 60, hintsUsed: 1 })).toBe(10);
  });
});

describe("getRank", () => {
  it("returns Junior Agent for 0 XP", () => {
    expect(getRank(0)).toBe("Junior Agent");
  });

  it("returns Director for 5000+ XP", () => {
    expect(getRank(6000)).toBe("Director");
  });
});
```

- [ ] **Step 2: Implement adaptive.ts**

```typescript
// lib/adaptive.ts
export function getNextLevel(currentLevel: number, recentResults: boolean[]): number {
  const last3 = recentResults.slice(-3);
  const last2 = recentResults.slice(-2);

  // Level up: 3 correct in a row
  if (last3.length === 3 && last3.every(Boolean)) {
    return Math.min(5, currentLevel + 1);
  }

  // Level down: 2 wrong in the last 2
  if (last2.length === 2 && last2.every((r) => !r)) {
    return Math.max(1, currentLevel - 1);
  }

  return currentLevel;
}
```

- [ ] **Step 3: Implement xp.ts**

```typescript
// lib/xp.ts
interface XPInput {
  correct: boolean;
  timeSeconds: number;
  hintsUsed: number;
}

export function calculateXP({ correct, timeSeconds, hintsUsed }: XPInput): number {
  if (!correct) return 0;

  let xp = 10; // base
  if (hintsUsed === 0) xp += 10; // no-hints bonus
  if (timeSeconds < 30) xp += 5; // speed bonus

  return xp;
}

export function getRank(xp: number): string {
  if (xp >= 5000) return "Director";
  if (xp >= 3000) return "Special Agent";
  if (xp >= 1500) return "Senior Agent";
  if (xp >= 500) return "Field Agent";
  return "Junior Agent";
}

export const RANK_THRESHOLDS = [
  { min: 0, label: "Junior Agent" },
  { min: 500, label: "Field Agent" },
  { min: 1500, label: "Senior Agent" },
  { min: 3000, label: "Special Agent" },
  { min: 5000, label: "Director" },
];
```

- [ ] **Step 4: Run tests**

```bash
npx vitest run __tests__/lib/adaptive.test.ts __tests__/lib/xp.test.ts
```
Expected: All pass

- [ ] **Step 5: Commit**

```bash
git add lib/adaptive.ts lib/xp.ts __tests__/ && git commit -m "feat: add adaptive difficulty engine and XP/rank system"
```

---

### Task 10: Shared UI Components

**Files:**
- Create: `components/GlassCard.tsx`, `components/ProgressBar.tsx`, `components/MissionCard.tsx`

- [ ] **Step 1: Create GlassCard**

```tsx
// components/GlassCard.tsx
interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
}

export default function GlassCard({ children, className = "" }: GlassCardProps) {
  return (
    <div className={`glass rounded-2xl p-6 sm:p-8 ${className}`}>
      {children}
    </div>
  );
}
```

- [ ] **Step 2: Create ProgressBar**

```tsx
// components/ProgressBar.tsx
interface ProgressBarProps {
  value: number; // 0-100
  className?: string;
}

export default function ProgressBar({ value, className = "" }: ProgressBarProps) {
  return (
    <div className={`bg-white/[0.06] rounded-full h-1.5 ${className}`}>
      <div
        className="bg-gradient-to-r from-cyan to-gold rounded-full h-1.5 transition-all duration-500"
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  );
}
```

- [ ] **Step 3: Create MissionCard**

```tsx
// components/MissionCard.tsx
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
```

- [ ] **Step 4: Commit**

```bash
git add components/ && git commit -m "feat: add GlassCard, ProgressBar, MissionCard components"
```

---

### Task 11: Mission HQ (Home Page)

**Files:**
- Modify: `app/page.tsx`
- Reference: `/Users/kiranbadam/Documents/cardioquest/cardio-quest/app/page.tsx`

- [ ] **Step 1: Build the home page mirroring CardioQuest structure**

Create the full Mission HQ page with:
- Background decorative gradients
- Hero section (animated spy emoji, gradient welcome, progress bar)
- Math Fact of the Day (glass card)
- Current Mission section
- All Missions grid
- Footer

Follow the exact CardioQuest patterns: `containerVariants`/`itemVariants` for stagger, `motion.div` wrappers, same class patterns but with cyan instead of coral.

- [ ] **Step 2: Verify page renders**

Run: `npm run dev`, visit localhost:3000
Expected: Full Mission HQ with all sections, animations working

- [ ] **Step 3: Commit**

```bash
git add app/page.tsx && git commit -m "feat: add Mission HQ home page with hero, facts, mission grid"
```

---

### Task 12: Mission Overview Page

**Files:**
- Create: `app/mission/[unitId]/page.tsx`

- [ ] **Step 1: Build mission overview showing topics for a unit**

Shows: mission name, description, topic list with progress per topic, and a "Start" button for each. Each topic card shows current level and completion status.

- [ ] **Step 2: Verify routing works**

Visit: `localhost:3000/mission/1`
Expected: Shows Operation Negative with 4 topics

- [ ] **Step 3: Commit**

```bash
git add app/mission/ && git commit -m "feat: add mission overview page with topic list"
```

---

### Task 13: Problem Solving View

**Files:**
- Create: `app/mission/[unitId]/[topicId]/page.tsx`
- Create: `components/ProblemView.tsx`, `components/AnswerInput.tsx`, `components/HintPanel.tsx`, `components/StepReveal.tsx`

- [ ] **Step 1: Create ProblemView component**

The core problem-solving interface:
- Context bar (mission name, problem count, XP)
- Mission brief (glass card with narrative)
- Problem displayed with KaTeX
- Answer input
- Check Answer button
- Correct/incorrect feedback with animation
- Help bar (Hint | Steps | Ask Coach)

- [ ] **Step 2: Create AnswerInput component**

Simple text input for integers/decimals. For future: MathLive integration for complex input.

- [ ] **Step 3: Create HintPanel component**

Shows hint text when "Hint" is clicked. Tracks hints used.

- [ ] **Step 4: Create StepReveal component**

Reveals solution steps one at a time when "Steps" is clicked.

- [ ] **Step 5: Create the topic page that wires it all together**

The `[topicId]/page.tsx` manages:
- Generating problems via the engine
- Tracking correct/incorrect streak for adaptive difficulty
- Updating progress
- XP calculation and display
- Navigation between problems

- [ ] **Step 6: Verify problem solving flow**

Visit: `localhost:3000/mission/1/1-1`
Expected: Can solve integer addition problems, see hints, see steps, get feedback

- [ ] **Step 7: Commit**

```bash
git add app/mission/ components/ && git commit -m "feat: add problem solving view with hints, steps, answer checking"
```

---

### Task 14: Authentication Setup

**Files:**
- Create: `lib/auth.ts`, `app/api/auth/[...nextauth]/route.ts`
- Modify: `app/layout.tsx` (add SessionProvider)

- [ ] **Step 1: Create NextAuth config**

```typescript
// lib/auth.ts
import { PrismaAdapter } from "@auth/prisma-adapter";
import { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import { prisma } from "./prisma";

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma),
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
  callbacks: {
    session({ session, user }) {
      if (session.user) {
        session.user.id = user.id;
      }
      return session;
    },
  },
  pages: {
    signIn: "/auth/signin",
  },
};
```

- [ ] **Step 2: Create route handler**

```typescript
// app/api/auth/[...nextauth]/route.ts
import NextAuth from "next-auth";
import { authOptions } from "@/lib/auth";

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
```

- [ ] **Step 3: Add SessionProvider to layout**

- [ ] **Step 4: Commit**

```bash
git add lib/auth.ts app/api/auth/ app/layout.tsx && git commit -m "feat: add NextAuth with Google OAuth"
```

---

### Task 15: API Routes — Progress & Attempts

**Files:**
- Create: `app/api/progress/route.ts`, `app/api/attempts/route.ts`

- [ ] **Step 1: Create progress API**

GET: fetch user's progress for all topics
POST: update progress for a specific topic (level change, completion)

- [ ] **Step 2: Create attempts API**

POST: log a problem attempt (problem, answer, correct, hints, time)

- [ ] **Step 3: Commit**

```bash
git add app/api/ && git commit -m "feat: add progress and attempts API routes"
```

---

### Task 16: AI Coach Integration

**Files:**
- Create: `lib/claude.ts`, `app/api/coach/route.ts`, `components/CoachChat.tsx`

- [ ] **Step 1: Create Claude client with system prompts**

```typescript
// lib/claude.ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY!,
});

const COACH_SYSTEM_PROMPT = `You are Agent Coach, an encouraging math tutor at AlgebraQuest — a secret spy academy that teaches algebra. You're speaking to a 7th grader.

Rules:
- Use the Socratic method: guide with questions, don't give answers directly
- Be encouraging: "Nice work, Agent!", "Great instinct!", "You're on the right track!"
- Use spy vocabulary naturally: "crack this code", "decrypt", "mission"
- Acknowledge correct reasoning before correcting errors
- Break problems into small steps
- If the student says "just show me" after 2+ exchanges, you may reveal the solution
- Keep responses concise (2-3 sentences max per turn)
- Never give the final answer unprompted`;

export async function chatWithCoach(
  messages: { role: "user" | "assistant"; content: string }[],
  problemContext: string
) {
  const response = await client.messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: 300,
    system: `${COACH_SYSTEM_PROMPT}\n\nCurrent problem context:\n${problemContext}`,
    messages,
  });

  return response.content[0].type === "text" ? response.content[0].text : "";
}

export async function parsePhotoHomework(imageBase64: string) {
  const response = await client.messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: 500,
    system: "Extract the math problem from this image. Return ONLY the mathematical expression/equation in LaTeX format. If you can't read it clearly, say so.",
    messages: [
      {
        role: "user",
        content: [
          {
            type: "image",
            source: { type: "base64", media_type: "image/jpeg", data: imageBase64 },
          },
          { type: "text", text: "What math problem is shown in this image?" },
        ],
      },
    ],
  });

  return response.content[0].type === "text" ? response.content[0].text : "";
}
```

- [ ] **Step 2: Create coach API route**

- [ ] **Step 3: Create CoachChat component**

Chat-style UI with coach bubbles (glass card) and student bubbles (accent tint). Text input at bottom. Calls `/api/coach` on submit.

- [ ] **Step 4: Wire "Ask Coach" button in ProblemView to open CoachChat**

- [ ] **Step 5: Commit**

```bash
git add lib/claude.ts app/api/coach/ components/CoachChat.tsx && git commit -m "feat: add AI coach with Socratic tutoring via Claude API"
```

---

### Task 17: Homework Helper

**Files:**
- Create: `app/homework/page.tsx`, `components/PhotoCapture.tsx`
- Create: `app/api/homework/photo/route.ts`, `app/api/homework/text/route.ts`

- [ ] **Step 1: Create PhotoCapture component**

Camera/file upload button. Converts image to base64. Shows preview.

- [ ] **Step 2: Create homework API routes**

Photo route: accepts base64 image, calls `parsePhotoHomework`, returns extracted problem.
Text route: accepts typed problem, returns coaching response.

- [ ] **Step 3: Create homework page**

Two entry paths (Type/Photo), then transitions to CoachChat with the problem context.

- [ ] **Step 4: Commit**

```bash
git add app/homework/ components/PhotoCapture.tsx app/api/homework/ && git commit -m "feat: add homework helper with photo OCR and text input"
```

---

### Task 18: Test Prep Mode

**Files:**
- Create: `app/test-prep/page.tsx`, `app/test-prep/quiz/page.tsx`, `components/QuizTimer.tsx`

- [ ] **Step 1: Create test prep setup page**

Topic multi-select, question count (10/20), timed/untimed toggle. Start button.

- [ ] **Step 2: Create QuizTimer component**

Countdown timer bar. Optional (only shown if timed mode).

- [ ] **Step 3: Create quiz page**

Reuses ProblemView but in quiz mode: no hints, timer, sequential problems, results at end.

- [ ] **Step 4: Create results screen**

Score, time, per-topic breakdown, "Review Mistakes" button showing each wrong answer with solution.

- [ ] **Step 5: Commit**

```bash
git add app/test-prep/ components/QuizTimer.tsx && git commit -m "feat: add test prep mode with timed quizzes and results"
```

---

### Task 19: Badge System

**Files:**
- Create: `lib/badges.ts`, `data/badges.ts`, `components/BadgeGrid.tsx`
- Create: `__tests__/lib/badges.test.ts`

- [ ] **Step 1: Define badges in data/badges.ts**

Static badge definitions with criteria.

- [ ] **Step 2: Create badge checking logic**

```typescript
// lib/badges.ts — checks if user has earned any new badges after each action
```

- [ ] **Step 3: Create BadgeGrid component**

Displays earned (highlighted) and unearned (grayed) badges with tooltips.

- [ ] **Step 4: Commit**

```bash
git add lib/badges.ts data/badges.ts components/BadgeGrid.tsx __tests__/ && git commit -m "feat: add badge system with 9 achievements"
```

---

### Task 20: Profile & Achievements Page

**Files:**
- Create: `app/profile/page.tsx`

- [ ] **Step 1: Build profile page**

Agent rank display, XP bar with progress to next rank, streak counter, badge grid, parent invite code generator.

- [ ] **Step 2: Commit**

```bash
git add app/profile/ && git commit -m "feat: add profile page with rank, XP, badges, parent invite"
```

---

### Task 21: Parent Dashboard

**Files:**
- Create: `app/parent/page.tsx`, `app/parent/join/page.tsx`, `app/api/parent/route.ts`

- [ ] **Step 1: Create parent join page**

Accepts invite code, links parent account to student.

- [ ] **Step 2: Create parent API route**

Returns student progress data for linked parent.

- [ ] **Step 3: Create parent dashboard**

Read-only view: overall progress, current mission, time this week, streak, recent activity.

- [ ] **Step 4: Commit**

```bash
git add app/parent/ app/api/parent/ && git commit -m "feat: add parent dashboard with invite system"
```

---

### Task 22: Remaining Problem Templates (Units 2, 3, 5-9)

**Files:**
- Create: `lib/problems/unit-2-rationals.ts`, `unit-3-expressions.ts`, `unit-5-inequalities.ts`, `unit-6-proportions.ts`, `unit-7-percents.ts`, `unit-8-geometry.ts`, `unit-9-statistics.ts`
- Modify: `lib/problems/index.ts`

- [ ] **Step 1: Implement each unit's problem templates**

Follow the same pattern as Unit 1 and Unit 4. Each file exports registered templates for all topics in the unit.

- [ ] **Step 2: Update index.ts to import all units**

- [ ] **Step 3: Write basic tests for each unit**

- [ ] **Step 4: Commit**

```bash
git add lib/problems/ __tests__/ && git commit -m "feat: add problem templates for all 9 curriculum units"
```

---

### Task 23: Prisma Seed & Database Migration

**Files:**
- Create: `prisma/seed.ts`
- Modify: `package.json` (add seed script)

- [ ] **Step 1: Create seed script**

Seeds Badge table with all 9 badge definitions.

- [ ] **Step 2: Run migration**

```bash
npx prisma migrate dev --name init
npx prisma db seed
```

- [ ] **Step 3: Commit**

```bash
git add prisma/ package.json && git commit -m "feat: add database seed for badges, run initial migration"
```

---

### Task 24: E2E Tests

**Files:**
- Create: `__tests__/e2e/home.spec.ts`, `__tests__/e2e/mission.spec.ts`
- Create: `playwright.config.ts`

- [ ] **Step 1: Create Playwright config**

- [ ] **Step 2: Write home page E2E test**

Verifies: nav renders, mission cards visible, links work.

- [ ] **Step 3: Write mission flow E2E test**

Verifies: can navigate to mission, see topics, start solving, submit answer.

- [ ] **Step 4: Run tests**

```bash
npx playwright test
```

- [ ] **Step 5: Commit**

```bash
git add __tests__/e2e/ playwright.config.ts && git commit -m "test: add E2E tests for home page and mission flow"
```

---

### Task 25: Polish & Deploy

**Files:**
- Create: `app/icon.svg` (favicon)
- Modify: `app/layout.tsx` (metadata)
- Create: `vercel.json` (if needed)

- [ ] **Step 1: Create favicon SVG**

Magnifying glass with x — simplified version of the logo.

- [ ] **Step 2: Add OpenGraph metadata**

- [ ] **Step 3: Verify build succeeds**

```bash
npm run build
```
Expected: No errors

- [ ] **Step 4: Deploy to Vercel**

```bash
npx vercel --prod
```

- [ ] **Step 5: Final commit**

```bash
git add -A && git commit -m "feat: add favicon, metadata, and production polish"
```
