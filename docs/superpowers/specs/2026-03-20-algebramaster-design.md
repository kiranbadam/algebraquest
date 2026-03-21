# AlgebraQuest — Design Spec

A fun, interactive, and intelligent algebra learning app for 7th graders in the Lake Washington School District. Built as a Next.js web app deployed on Vercel, themed as a spy/tech agency adventure where solving algebra problems advances missions.

## 1. Product Overview

### Purpose
Comprehensive algebra learning platform with four modes: adaptive practice, curriculum companion, homework helper, and test prep. Aligned to LWSD 7th grade math (Glencoe Math Course 2, WA Common Core).

### Target User
- Primary: 7th grader in LWSD
- Secondary: Parent (read-only dashboard)

### Theme
**AlgebraQuest** — a secret math-powered spy agency. Each curriculum unit is a mission. The student is a junior agent. The AI tutor is an encouraging "Agent Coach."

### Design Reference
Mirrors the CardioQuest app's design system (source: `/Users/kiranbadam/Documents/cardioquest/cardio-quest`):
- Dark navy background (#0a0f1e)
- Outfit (headings) + Inter (body) fonts
- Glass morphism nav (backdrop blur, subtle border)
- Card grid with hover lift + glow shadow
- Background decorative blur orbs
- Gradient text (accent → gold)
- Framer Motion animations (spring entry, stagger, hover scale)
- Emoji-driven iconography
- Accent color adapted: coral (#FF4D6D) → cyan (#00d2ff) for spy theme

### Logo: "The Search for X"
- Magnifying glass SVG with a glowing italic "x" variable inside the lens
- "Algebra" in cyan gradient (#00d2ff → #00a8cc), "Quest" in gold gradient (#FFD700 → #FFE44D)
- Outfit font, weight 800
- **Animation:** Magnifying glass gently scans side-to-side (3s ease-in-out infinite), "x" pulses with golden glow (2s ease-in-out infinite)
- Used in: nav bar (smaller, inline), hero section (larger, animated), favicon (static magnifying glass with x)

## 2. Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14+ (App Router, Server Components) |
| Language | TypeScript |
| Styling | Tailwind CSS + Framer Motion |
| Database | PostgreSQL (Vercel Postgres or Neon) |
| ORM | Prisma |
| Auth | NextAuth.js (Google + Microsoft OAuth) |
| AI | Anthropic Claude API (Sonnet for tutoring, Haiku for quick hints) |
| OCR | Claude Vision (photo → problem extraction) |
| State | React Context + TanStack Query |
| Math Rendering | KaTeX |
| Math Input | MathLive |
| Testing | Vitest + Playwright |
| Deployment | Vercel |

## 3. Curriculum Structure

Nine units aligned to LWSD 7th grade scope and sequence:

| # | Unit | Mission Name | Emoji |
|---|---|---|---|
| 1 | Integers & Operations | Operation Negative | 🔢 |
| 2 | Rational Numbers | Rational Files | 🔣 |
| 3 | Expressions | Decode Express | 🧩 |
| 4 | Equations | Case File: The Missing X | 🔍 |
| 5 | Inequalities | Inequality Protocol | ⚖️ |
| 6 | Proportional Relationships | The Proportion Conspiracy | 📐 |
| 7 | Percents | Percent Heist | 💰 |
| 8 | Geometry | Surveillance Grid | 📡 |
| 9 | Statistics & Probability | Probability Intel | 🎲 |

### Topics per Unit

**Unit 1: Integers & Operations (Operation Negative)**
- Adding & subtracting integers
- Multiplying & dividing integers
- Order of operations with integers
- Absolute value

**Unit 2: Rational Numbers (Rational Files)**
- Fractions: add, subtract, multiply, divide
- Decimals: operations
- Converting between fractions, decimals, percents
- Ordering rational numbers

**Unit 3: Expressions (Decode Express)**
- Writing algebraic expressions
- Evaluating expressions (substitution)
- Simplifying expressions (combining like terms)
- Distributive property

**Unit 4: Equations (Case File: The Missing X)**
- One-step equations
- Two-step equations
- Writing equations from word problems
- Equations with rational numbers

**Unit 5: Inequalities (Inequality Protocol)**
- Writing inequalities
- Solving one-step inequalities
- Solving two-step inequalities
- Graphing inequalities on a number line

**Unit 6: Proportional Relationships (The Proportion Conspiracy)**
- Ratios and rates
- Unit rates
- Proportions (solving)
- Scale drawings
- Similar figures

**Unit 7: Percents (Percent Heist)**
- Percent of a number
- Percent increase & decrease
- Tax, tips, markups, discounts
- Simple interest
- Percent error

**Unit 8: Geometry (Surveillance Grid)**
- Angle relationships
- Area (triangles, parallelograms, composite)
- Circumference & area of circles
- Surface area & volume (prisms, pyramids)
- Cross-sections of 3D figures

**Unit 9: Statistics & Probability (Probability Intel)**
- Mean, median, mode, range
- Data displays (histograms, box plots)
- Probability (simple & compound)
- Experimental vs theoretical probability
- Sampling & predictions

### Difficulty Levels (per topic)

Each topic has 5 levels of increasing difficulty:
1. **Intro** — concept explanation + guided examples
2. **Practice** — straightforward problems
3. **Apply** — word problems and real-world context
4. **Challenge** — multi-step and combined concepts
5. **Master** — problems that stretch toward 8th grade readiness

## 4. Problem Generation Engine

### Template System

Problem templates are defined as static TypeScript modules (one file per unit, e.g., `lib/problems/unit-4-equations.ts`). Templates are code, not database records — they ship with the app and generate problems at runtime on the client.

Each template defines:
- The problem structure (e.g., `ax + b = c`)
- Parameter ranges per difficulty level
- The algorithm to compute the correct answer
- Step-by-step solution breakdown
- Hint text (per step)
- Common mistake distractors (for multiple-choice mode)

Example template (Two-step equations):
```
Template: ax + b = c
Level 1: a ∈ {2,3,4,5}, b ∈ {1..10}, x ∈ {1..10}, c = a*x + b
Level 2: a ∈ {2..9}, b ∈ {-10..10}, x ∈ {-5..15}
Level 3: a ∈ {-9..9}, includes fractions, x ∈ {-20..20}
Level 4: Multi-step with distribution: a(bx + c) = d
Level 5: Variables on both sides: ax + b = cx + d
```

### Adaptive Difficulty

- 3 correct in a row at current level → level up
- 2 wrong at current level → offer easier variant or drop to previous level
- Track per-topic, not global (student may be strong in integers but weak in fractions)

### Hint System (3 Tiers)

1. **Hint** (rule-based, free) — one-line nudge (e.g., "What operation undoes addition?")
2. **Show Steps** (rule-based, free) — full worked solution revealed one step at a time
3. **Ask Coach** (AI-powered) — conversational Socratic tutoring via Claude API

## 5. AI Integration

### When Claude Is Called

| Trigger | Model | Input | Behavior |
|---|---|---|---|
| Ask Coach | Sonnet | Problem, student answer, level, history | Socratic guided help, never gives answer directly |
| Homework Help (photo) | Sonnet (vision) | Photo of problem | Extract problem, confirm with student, then guide |
| Homework Help (typed) | Sonnet | Typed problem text | Parse problem, guide step-by-step |
| Explain differently | Haiku | Concept, student's confusion | Rephrase concept with analogies |

### System Prompt Guidelines

The AI Coach system prompt enforces:
- Encouraging coach tone ("Nice work, Agent!")
- Socratic method — guide with questions, do not give answers
- Step-by-step scaffolding
- Acknowledge correct reasoning before correcting errors
- Use spy/agent vocabulary naturally ("Let's crack this code")
- If student says "just show me" after 2+ coaching exchanges, reveal the solution

### Guardrails

- Rate limit: max 20 AI coach interactions per day
- All AI responses logged (CoachConversation table)
- Fallback if API unavailable: show rule-based steps instead
- Input validation: reject non-math or inappropriate content

## 6. Core Screens

### 6.1 Mission HQ (Home Dashboard)

CardioQuest-style layout:
- Glass nav bar: logo (🕵️ AlgebraQuest), nav links (Missions, Homework, Test Prep, Profile), mobile hamburger
- Hero section: animated spy emoji, gradient welcome message, progress bar
- Math Fact of the Day (glass card)
- Current Mission (highlighted card with progress bar and Continue CTA)
- All Missions grid (CardioQuest card style: emoji, title, description, status)
- Footer

### 6.2 Problem Solving View

- Minimal context bar (mission name, problem count, XP reward)
- Mission brief in glass card (narrative context for the problem)
- Equation displayed large and centered (KaTeX rendered)
- Answer input (MathLive for complex input, simple text for basic answers)
- Check Answer button (primary CTA)
- Help bar at bottom: Hint | Steps | Ask Coach

### 6.3 AI Coach Chat

- Back navigation to problem
- Chat-style conversation: Coach bubbles (glass card style) and student bubbles (accent tint)
- Text input at bottom with send button
- Problem context always visible or easily referenced

### 6.4 Homework Helper

- Two entry paths: Type (MathLive input) or Photo (camera/upload)
- Photo flow: capture → Claude extracts → confirm problem → guided coaching
- Type flow: enter problem → guided coaching
- Same coaching UI as the AI Coach chat

### 6.5 Test Prep

- Topic selector (multi-select from all unlocked topics)
- Options: question count (10/20), timed/untimed
- Quiz view: same problem UI, timer bar at top (if timed)
- Results screen: score, time, per-topic breakdown, "Review Mistakes" button

### 6.6 Profile & Achievements

- Agent rank and XP bar
- Streak counter
- Badge grid (earned badges highlighted, unearned grayed with criteria)
- Parent link: generate invite code

### 6.7 Parent Dashboard

- Accessed via invite link, Google/Microsoft OAuth
- Read-only view: overall progress %, current mission, time spent this week, streak, recent activity

## 7. Data Model

### Tables

**User**
- id (uuid, PK)
- email (unique)
- name
- avatar_url
- provider (google | microsoft)
- role (student | parent, default student)
- xp (integer, default 0)
- level (integer, default 1)
- streak_count (integer, default 0)
- streak_last_date (date)
- created_at (timestamp)
- last_active_at (timestamp)

**ParentLink**
- id (uuid, PK)
- parent_email
- student_user_id (FK → User)
- invite_code (unique)
- accepted (boolean, default false)
- created_at (timestamp)

**Progress**
- id (uuid, PK)
- user_id (FK → User)
- unit_id (integer, 1-9)
- topic_id (string)
- current_level (integer, 1-5)
- problems_attempted (integer)
- problems_correct (integer)
- best_streak (integer)
- avg_time_seconds (float)
- status (locked | active | complete)
- unlocked_at (timestamp)
- completed_at (timestamp)

**ProblemAttempt**
- id (uuid, PK)
- user_id (FK → User)
- unit_id (integer)
- topic_id (string)
- level (integer)
- problem_json (jsonb — the generated problem, answer, steps)
- student_answer (string)
- correct_answer (string)
- is_correct (boolean)
- hints_used (integer)
- steps_viewed (boolean)
- coach_used (boolean)
- time_spent_seconds (integer)
- created_at (timestamp)

**Badge**
- id (string, PK)
- name
- description
- icon (emoji)
- criteria_json (jsonb)

**UserBadge**
- user_id (FK → User)
- badge_id (FK → Badge)
- earned_at (timestamp)

**CoachConversation**
- id (uuid, PK)
- user_id (FK → User)
- problem_attempt_id (FK → ProblemAttempt, nullable)
- context (homework | mission | explain)
- messages_json (jsonb — array of {role, content})
- created_at (timestamp)

## 8. Gamification System

### XP Rewards
- Correct answer: +10 XP base + speed bonus (under 30s: +5) + no-hints bonus (+5)
- Complete a topic level: +50 XP
- Complete a mission (unit): +200 XP
- Daily login: +5 XP

### Agent Ranks
| XP Range | Rank |
|---|---|
| 0–500 | Junior Agent |
| 500–1,500 | Field Agent |
| 1,500–3,000 | Senior Agent |
| 3,000–5,000 | Special Agent |
| 5,000+ | Director |

### Streaks
Consecutive days with 5+ problems solved. Displayed in nav bar. Streak freeze not included (YAGNI).

### Badges (Initial Set)
- First Mission Complete — finish any mission
- 7-Day Streak — practice 7 days in a row
- Speed Demon — solve 10 problems in under 30 seconds each
- Perfect Score — complete a topic level with 100% accuracy
- Night Owl — practice after 8 PM
- Help Squad — use AI coach 10 times
- Photo Analyst — use homework photo helper 5 times
- Test Ready — complete 3 test prep quizzes
- AlgebraQuest Complete — complete all 9 missions

### No Leaderboards
To avoid discouraging struggling students. All competition is against yourself.

## 9. Authentication & Authorization

### Student Auth
- Google OAuth (primary — LWSD uses Google Workspace for Education)
- Microsoft OAuth (fallback)
- NextAuth.js handles session management
- JWT stored in HTTP-only cookie

### Parent Auth
- Same OAuth providers
- Access gated by invite code from student
- Role: parent (read-only access to linked student's data)

### Route Protection
- `/` (home), `/mission/*`, `/homework`, `/test-prep`, `/profile` — require student auth
- `/parent/*` — require parent auth + valid ParentLink
- `/api/*` — require valid session

## 10. Responsive Design

Fully responsive across:
- Desktop (1024px+): full nav, card grid 3-4 columns
- Tablet (768-1023px): full nav, card grid 2 columns
- Mobile (< 768px): hamburger menu, card grid 1 column, adjusted problem view

Touch-friendly: large tap targets, swipe support on mobile for problem navigation.

## 11. Error Handling

- AI API unavailable: fall back to rule-based hints/steps, show "Coach is resting"
- Photo parsing fails: "Couldn't read the problem, try typing it instead"
- Network offline: cache current problem set locally, sync when reconnected
- Auth failure: redirect to sign-in with clear message

## 12. Performance Targets

- First Contentful Paint: < 1.5s
- Problem generation: < 50ms (all client-side math)
- AI Coach response: < 3s
- Page navigation: instant (Next.js client-side routing)

## 13. Out of Scope (v1)

- Teacher/classroom view
- Multiple student profiles per account
- Streak freeze
- Custom problem sets
- Multiplayer/competitive modes
- Native mobile app
- Offline mode (beyond basic caching)
- Internationalization
