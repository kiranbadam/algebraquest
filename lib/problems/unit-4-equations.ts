import { registerTemplate } from './generator';
import type { Problem } from './types';

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/** Return a random integer in [min, max]. */
function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/** Pick a random element from an array. */
function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

/** Format a number for display (no extra + sign for positive). */
function fmt(n: number): string {
  return String(n);
}

/** Compute GCD of two integers (for fraction simplification). */
function gcd(a: number, b: number): number {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b !== 0) {
    [a, b] = [b, a % b];
  }
  return a;
}

/** Return a simplified fraction string "p/q" or integer string. */
function simplifyFraction(num: number, den: number): string {
  if (den === 0) throw new Error('Division by zero');
  const sign = (num < 0) !== (den < 0) ? -1 : 1;
  const absNum = Math.abs(num);
  const absDen = Math.abs(den);
  const g = gcd(absNum, absDen);
  const p = (sign * absNum) / g;
  const q = absDen / g;
  return q === 1 ? String(p) : `${p}/${q}`;
}

/**
 * Build a list of distractor strings that are all different from correctAnswer.
 * Candidates are tried in order; if a candidate equals correctAnswer it is
 * shifted by ±1 until it differs.
 */
function safeDistractors(candidates: number[], correctAnswer: string): string[] {
  return candidates.map((c) => {
    let val = c;
    while (fmt(val) === correctAnswer) {
      val = val >= 0 ? val + 1 : val - 1;
    }
    return fmt(val);
  });
}

// ---------------------------------------------------------------------------
// 4-1: One-Step Equations
// ---------------------------------------------------------------------------

registerTemplate({
  topicId: '4-1',
  generate(level: number): Problem {
    const range = level * 5 + 5; // level 1 → 10, level 5 → 30
    const type = pick(['add', 'sub', 'mul', 'div'] as const);

    switch (type) {
      case 'add': {
        // x + b = c  →  x = c - b
        const b = randInt(1, range);
        const x = randInt(-range, range);
        const c = x + b;
        return {
          question: `Solve for x:  x + ${b} = ${c}`,
          correctAnswer: fmt(x),
          steps: [
            {
              explanation: `Subtract ${b} from both sides to isolate x.`,
              expression: `x + ${b} - ${b} = ${c} - ${b}`,
            },
            { explanation: 'Simplify.', expression: `x = ${x}` },
          ],
          hint: `Undo the addition by subtracting ${b} from both sides.`,
          missionBrief: `Agent, the access code satisfies x + ${b} = ${c}. Find x before time runs out!`,
          distractors: safeDistractors([x + 1, x - 1, c + b], fmt(x)),
        };
      }
      case 'sub': {
        // x - b = c  →  x = c + b
        const b = randInt(1, range);
        const x = randInt(-range, range);
        const c = x - b;
        return {
          question: `Solve for x:  x - ${b} = ${c}`,
          correctAnswer: fmt(x),
          steps: [
            {
              explanation: `Add ${b} to both sides to isolate x.`,
              expression: `x - ${b} + ${b} = ${c} + ${b}`,
            },
            { explanation: 'Simplify.', expression: `x = ${x}` },
          ],
          hint: `Undo the subtraction by adding ${b} to both sides.`,
          missionBrief: `The vault combination satisfies x - ${b} = ${c}. Crack it, agent!`,
          distractors: safeDistractors([x + 2, x - 2, c - b], fmt(x)),
        };
      }
      case 'mul': {
        // ax = c  →  x = c / a
        const a = randInt(2, level + 3);
        const x = randInt(-range, range);
        const c = a * x;
        return {
          question: `Solve for x:  ${a}x = ${c}`,
          correctAnswer: fmt(x),
          steps: [
            {
              explanation: `Divide both sides by ${a} to isolate x.`,
              expression: `${a}x ÷ ${a} = ${c} ÷ ${a}`,
            },
            { explanation: 'Simplify.', expression: `x = ${x}` },
          ],
          hint: `Undo the multiplication by dividing both sides by ${a}.`,
          missionBrief: `Solve ${a}x = ${c} to unlock the next mission briefing.`,
          distractors: safeDistractors([x + 1, x - 1, x * a], fmt(x)),
        };
      }
      case 'div': {
        // x / a = c  →  x = c * a
        const a = randInt(2, level + 3);
        const c = randInt(-range, range);
        const x = c * a;
        return {
          question: `Solve for x:  x / ${a} = ${c}`,
          correctAnswer: fmt(x),
          steps: [
            {
              explanation: `Multiply both sides by ${a} to isolate x.`,
              expression: `(x / ${a}) × ${a} = ${c} × ${a}`,
            },
            { explanation: 'Simplify.', expression: `x = ${x}` },
          ],
          hint: `Undo the division by multiplying both sides by ${a}.`,
          missionBrief: `The frequency code satisfies x / ${a} = ${c}. Solve it now!`,
          distractors: safeDistractors([x + a, x - a, c - a], fmt(x)),
        };
      }
    }
  },
});

// ---------------------------------------------------------------------------
// 4-2: Two-Step Equations  (ax + b = c)
// ---------------------------------------------------------------------------

registerTemplate({
  topicId: '4-2',
  generate(level: number): Problem {
    const range = level * 5 + 5;
    const a = randInt(2, level + 3);
    const x = randInt(-range, range);
    const b = randInt(-range, range);
    const c = a * x + b;

    return {
      question: `Solve for x:  ${a}x + (${b}) = ${c}`,
      correctAnswer: fmt(x),
      steps: [
        {
          explanation: `Step 1 — Subtract ${b} from both sides to move the constant.`,
          expression: `${a}x + (${b}) - (${b}) = ${c} - (${b})`,
        },
        {
          explanation: 'Simplify.',
          expression: `${a}x = ${a * x}`,
        },
        {
          explanation: `Step 2 — Divide both sides by ${a}.`,
          expression: `x = ${a * x} ÷ ${a}`,
        },
        {
          explanation: 'Solution.',
          expression: `x = ${x}`,
        },
      ],
      hint: 'Two steps: (1) move the constant to the right by subtracting/adding, then (2) divide by the coefficient.',
      missionBrief: `Intercept message decoded as ${a}x + (${b}) = ${c}. Find x, agent!`,
      distractors: safeDistractors([x + 1, x - 1, x + a], fmt(x)),
    };
  },
});

// ---------------------------------------------------------------------------
// 4-3: Equations from Word Problems (spy-themed)
// ---------------------------------------------------------------------------

const spyScenarios = [
  {
    build: (level: number) => {
      const perAgent = randInt(2, level + 4);
      const extra = randInt(1, level * 3);
      // Guarantee at least 1 agent and at most (level + 2) agents
      const agents = randInt(1, level + 2);
      const adjustedTotal = agents * perAgent + extra;
      return {
        question: `Each spy carries ${perAgent} gadgets. The team also shares ${extra} extra gadgets among everyone. In total there are ${adjustedTotal} gadgets. Write and solve an equation for the number of spies (x).`,
        x: agents,
        equation: `${perAgent}x + ${extra} = ${adjustedTotal}`,
        steps: [
          { explanation: 'Set up the equation.', expression: `${perAgent}x + ${extra} = ${adjustedTotal}` },
          { explanation: `Subtract ${extra} from both sides.`, expression: `${perAgent}x = ${adjustedTotal - extra}` },
          { explanation: `Divide by ${perAgent}.`, expression: `x = ${agents}` },
        ],
        hint: `Let x = number of spies. Each carries ${perAgent} gadgets, plus ${extra} shared: ${perAgent}x + ${extra} = ${adjustedTotal}.`,
        missionBrief: `Intel report, agent: a team of spies is carrying gadgets. Figure out how many spies are on the mission!`,
      };
    },
  },
  {
    build: (level: number) => {
      const speed = randInt(2, level + 3);
      const head = randInt(1, level * 2 + 2);
      // Guarantee at least 1 minute of travel after head start
      const t = randInt(1, level + 3);
      const adjustedDistance = speed * t + head;
      return {
        question: `A spy car travels ${speed} km per minute. It got a ${head} km head start. The total distance covered is ${adjustedDistance} km. How many minutes (x) did the car travel after the head start?`,
        x: t,
        equation: `${speed}x + ${head} = ${adjustedDistance}`,
        steps: [
          { explanation: 'Set up the equation.', expression: `${speed}x + ${head} = ${adjustedDistance}` },
          { explanation: `Subtract ${head} from both sides.`, expression: `${speed}x = ${adjustedDistance - head}` },
          { explanation: `Divide by ${speed}.`, expression: `x = ${t}` },
        ],
        hint: `Distance = speed × time + head start. Write ${speed}x + ${head} = ${adjustedDistance} and solve.`,
        missionBrief: `The getaway car has a head start, agent. Calculate how long it has been traveling!`,
      };
    },
  },
];

registerTemplate({
  topicId: '4-3',
  generate(level: number): Problem {
    const scenario = pick(spyScenarios).build(level);
    return {
      question: scenario.question,
      correctAnswer: fmt(scenario.x),
      steps: scenario.steps,
      hint: scenario.hint,
      missionBrief: scenario.missionBrief,
      distractors: safeDistractors([scenario.x + 1, scenario.x - 1, scenario.x * 2], fmt(scenario.x)),
    };
  },
});

// ---------------------------------------------------------------------------
// 4-4: Equations with Rational Numbers (Fractions)
// ---------------------------------------------------------------------------

registerTemplate({
  topicId: '4-4',
  generate(level: number): Problem {
    if (level <= 2) {
      // (1/a)x = b/c  → x = bc/a (often integer when a divides bc)
      const a = randInt(2, level + 3);
      const x = randInt(1, level * 3 + 2);
      const b = x; // so (1/a) * x = x/a, then c = a makes it integer, but let's keep it fractions
      // Simpler: x/a = num/den where we pick x and a, compute right side
      const rightNum = x;
      const rightDen = a;
      const g = gcd(Math.abs(rightNum), Math.abs(rightDen));
      const dispNum = rightNum / g;
      const dispDen = rightDen / g;
      const rhsStr = dispDen === 1 ? String(dispNum) : `${dispNum}/${dispDen}`;

      return {
        question: `Solve for x:  x/${a} = ${rhsStr}`,
        correctAnswer: fmt(x),
        steps: [
          {
            explanation: `Multiply both sides by ${a} to isolate x.`,
            expression: `x = ${rhsStr} × ${a}`,
          },
          {
            explanation: 'Simplify.',
            expression: `x = ${x}`,
          },
        ],
        hint: `Multiply both sides by the denominator ${a} to eliminate the fraction.`,
        missionBrief: `The fraction code x/${a} = ${rhsStr} guards the next level. Crack it!`,
        distractors: [
          simplifyFraction(x + 1, 1),
          simplifyFraction(x - 1, 1),
          simplifyFraction(x, a + 1),
        ],
      };
    } else if (level <= 4) {
      // (p/q)x = r  →  x = rq/p (may be a fraction answer)
      const p = randInt(2, level + 2);
      const q = randInt(2, level + 2);
      // choose x as a multiple of p/gcd so result is integer
      const g = gcd(p, q);
      const xMult = q / g;
      const x = xMult * randInt(1, level + 2);
      const r = (p * x) / q; // should be integer by construction
      const rStr = Number.isInteger(r) ? fmt(r) : simplifyFraction(p * x, q);

      return {
        question: `Solve for x:  (${p}/${q})x = ${rStr}`,
        correctAnswer: fmt(x),
        steps: [
          {
            explanation: `Multiply both sides by the reciprocal ${q}/${p}.`,
            expression: `x = ${rStr} × (${q}/${p})`,
          },
          {
            explanation: 'Simplify.',
            expression: `x = ${x}`,
          },
        ],
        hint: `To isolate x, multiply both sides by the reciprocal of ${p}/${q}, which is ${q}/${p}.`,
        missionBrief: `Decrypt the rational sequence: (${p}/${q})x = ${rStr}. Solve for x, agent!`,
        distractors: [fmt(x + p), fmt(x - p), simplifyFraction(r * p, q)],
      };
    } else {
      // Two-step with fractions: (p/q)x + r = s  →  x = (s - r) * q / p
      const p = randInt(2, 4);
      const q = randInt(2, 5);
      const g = gcd(p, q);
      const xMult = q / g;
      const x = xMult * randInt(1, 4);
      const r = randInt(1, 10);
      const lhsVal = (p * x) / q; // coefficient times x
      const s = lhsVal + r;
      const sStr = Number.isInteger(s) ? fmt(s) : simplifyFraction(p * x + r * q, q);
      const rhs = s - r; // = p*x/q
      const rhsStr = Number.isInteger(rhs) ? fmt(rhs) : simplifyFraction(p * x, q);

      return {
        question: `Solve for x:  (${p}/${q})x + ${r} = ${sStr}`,
        correctAnswer: fmt(x),
        steps: [
          {
            explanation: `Subtract ${r} from both sides.`,
            expression: `(${p}/${q})x = ${sStr} - ${r} = ${rhsStr}`,
          },
          {
            explanation: `Multiply both sides by the reciprocal ${q}/${p}.`,
            expression: `x = ${rhsStr} × (${q}/${p})`,
          },
          {
            explanation: 'Simplify.',
            expression: `x = ${x}`,
          },
        ],
        hint: `First subtract ${r} from both sides, then multiply by the reciprocal ${q}/${p}.`,
        missionBrief: `The encrypted frequency equation is (${p}/${q})x + ${r} = ${sStr}. Solve for x to broadcast!`,
        distractors: [fmt(x + q), fmt(x - q), fmt(x + p)],
      };
    }
  },
});
