import { registerTemplate } from './generator';
import type { Problem } from './types';

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

// ---------------------------------------------------------------------------
// 5-1: Writing Inequalities
// ---------------------------------------------------------------------------

const inequalityScenarios = [
  {
    build: (level: number) => {
      const n = randInt(5, level * 10 + 10);
      return {
        question: `A spy must carry at least ${n} gadgets on a mission. Write an inequality for g, the number of gadgets.`,
        correctAnswer: `g >= ${n}`,
        steps: [
          { explanation: '"At least" means greater than or equal to.', expression: `g ≥ ${n}` },
        ],
        hint: '"At least" → ≥. "At most" → ≤. "More than" → >. "Less than" → <.',
        missionBrief: `Minimum gear requirement is ${n} gadgets. Write the inequality for g.`,
      };
    },
  },
  {
    build: (level: number) => {
      const n = randInt(5, level * 10 + 10);
      return {
        question: `An agent can spend at most $${n} on supplies. Write an inequality for s, the spending amount.`,
        correctAnswer: `s <= ${n}`,
        steps: [
          { explanation: '"At most" means less than or equal to.', expression: `s ≤ ${n}` },
        ],
        hint: '"At most" → ≤. The spending must be $' + n + ' or less.',
        missionBrief: `Budget cap is $${n}. Write the spending inequality for s.`,
      };
    },
  },
  {
    build: (level: number) => {
      const n = randInt(1, level * 5 + 5);
      return {
        question: `A secure vault requires more than ${n} security codes to unlock. Write an inequality for c, the number of codes.`,
        correctAnswer: `c > ${n}`,
        steps: [
          { explanation: '"More than" means strictly greater than.', expression: `c > ${n}` },
        ],
        hint: '"More than" → >. The number of codes must exceed ' + n + '.',
        missionBrief: `Vault needs more than ${n} codes. Write the inequality for c.`,
      };
    },
  },
  {
    build: (level: number) => {
      const n = randInt(2, level * 4 + 4);
      return {
        question: `A spy can be identified in fewer than ${n} minutes. Write an inequality for t, the time in minutes.`,
        correctAnswer: `t < ${n}`,
        steps: [
          { explanation: '"Fewer than" means strictly less than.', expression: `t < ${n}` },
        ],
        hint: '"Fewer than" → <. The time must be strictly less than ' + n + ' minutes.',
        missionBrief: `Identification window: fewer than ${n} minutes. Write the time inequality for t.`,
      };
    },
  },
];

registerTemplate({
  topicId: '5-1',
  generate(level: number): Problem {
    const scenario = pick(inequalityScenarios).build(level);
    return {
      question: scenario.question,
      correctAnswer: scenario.correctAnswer,
      steps: scenario.steps,
      hint: scenario.hint,
      missionBrief: scenario.missionBrief,
      distractors: [
        scenario.correctAnswer.replace('>=', '>').replace('<=', '<').replace('>', '>=').replace('<', '<='),
        scenario.correctAnswer.replace('>=', '<=').replace('>', '<').replace('<=', '>=').replace('<', '>'),
        scenario.correctAnswer.replace(/\d+/, (m) => String(Number(m) + 1)),
      ],
    };
  },
});

// ---------------------------------------------------------------------------
// 5-2: One-Step Inequalities
// ---------------------------------------------------------------------------

registerTemplate({
  topicId: '5-2',
  generate(level: number): Problem {
    const range = level * 5 + 5;
    const type = pick(['add', 'sub', 'mul', 'div'] as const);
    const inequality = pick(['>', '<', '>=', '<='] as const);
    const inequalitySymbol = inequality === '>=' ? '≥' : inequality === '<=' ? '≤' : inequality;

    if (type === 'add') {
      const b = randInt(1, range);
      const c = randInt(-range, range);
      // x + b > c  →  x > c - b
      const boundary = c - b;
      const answer = `x ${inequalitySymbol} ${boundary}`;

      return {
        question: `Solve: x + ${b} ${inequalitySymbol} ${c}`,
        correctAnswer: answer,
        steps: [
          {
            explanation: `Subtract ${b} from both sides.`,
            expression: `x + ${b} - ${b} ${inequalitySymbol} ${c} - ${b}`,
          },
          {
            explanation: 'Simplify.',
            expression: answer,
          },
        ],
        hint: `Subtract ${b} from both sides. The inequality sign stays the same.`,
        missionBrief: `Constraint detected: x + ${b} ${inequalitySymbol} ${c}. Solve for the valid range of x!`,
        distractors: [
          `x ${inequalitySymbol} ${boundary + 1}`,
          `x ${inequalitySymbol} ${c + b}`,
          `x ${inequalitySymbol} ${boundary - 1}`,
        ],
      };
    } else if (type === 'sub') {
      const b = randInt(1, range);
      const c = randInt(-range, range);
      const boundary = c + b;
      const answer = `x ${inequalitySymbol} ${boundary}`;

      return {
        question: `Solve: x - ${b} ${inequalitySymbol} ${c}`,
        correctAnswer: answer,
        steps: [
          {
            explanation: `Add ${b} to both sides.`,
            expression: `x - ${b} + ${b} ${inequalitySymbol} ${c} + ${b}`,
          },
          {
            explanation: 'Simplify.',
            expression: answer,
          },
        ],
        hint: `Add ${b} to both sides to isolate x.`,
        missionBrief: `Field constraint: x - ${b} ${inequalitySymbol} ${c}. What range does x satisfy?`,
        distractors: [
          `x ${inequalitySymbol} ${boundary + 2}`,
          `x ${inequalitySymbol} ${c - b}`,
          `x ${inequalitySymbol} ${boundary - 2}`,
        ],
      };
    } else if (type === 'mul') {
      const a = randInt(2, level + 3);
      const c = randInt(-range, range);
      const boundary = Math.floor(c / a);
      // When dividing by negative, flip; but a is always positive here
      const answer = `x ${inequalitySymbol} ${boundary}`;

      return {
        question: `Solve: ${a}x ${inequalitySymbol} ${a * boundary}`,
        correctAnswer: answer,
        steps: [
          {
            explanation: `Divide both sides by ${a}. Since ${a} > 0, the inequality sign stays.`,
            expression: `${a}x ÷ ${a} ${inequalitySymbol} ${a * boundary} ÷ ${a}`,
          },
          {
            explanation: 'Simplify.',
            expression: answer,
          },
        ],
        hint: `Divide both sides by ${a}. The direction stays the same (positive divisor).`,
        missionBrief: `Security threshold: ${a}x ${inequalitySymbol} ${a * boundary}. Find x's allowed range!`,
        distractors: [
          `x ${inequalitySymbol} ${boundary + 1}`,
          `x ${inequalitySymbol} ${boundary - 1}`,
          `x ${inequalitySymbol} ${a * boundary}`,
        ],
      };
    } else {
      // Division by negative: multiply both sides, flip sign
      const a = randInt(2, level + 3);
      const c = randInt(1, range);
      // -x / a < c  →  x > -ac
      const negA = -a;
      const boundary = -a * c;
      // flip inequality
      const flipped =
        inequality === '>' ? '<' :
        inequality === '<' ? '>' :
        inequality === '>=' ? '<=' : '>=';
      const flippedSymbol = flipped === '>=' ? '≥' : flipped === '<=' ? '≤' : flipped;
      const answer = `x ${flippedSymbol} ${boundary}`;

      return {
        question: `Solve: x ÷ (${negA}) ${inequalitySymbol} ${c}`,
        correctAnswer: answer,
        steps: [
          {
            explanation: `Multiply both sides by ${negA}. Since ${negA} < 0, FLIP the inequality sign!`,
            expression: `x ${flippedSymbol} ${c} × (${negA})`,
          },
          {
            explanation: 'Simplify.',
            expression: answer,
          },
        ],
        hint: `When multiplying or dividing by a NEGATIVE number, flip the inequality sign!`,
        missionBrief: `Alert! Negative divisor in x ÷ (${negA}) ${inequalitySymbol} ${c}. Remember to flip the sign!`,
        distractors: [
          `x ${inequalitySymbol} ${boundary}`,
          `x ${flippedSymbol} ${boundary + a}`,
          `x ${flippedSymbol} ${-boundary}`,
        ],
      };
    }
  },
});

// ---------------------------------------------------------------------------
// 5-3: Two-Step Inequalities
// ---------------------------------------------------------------------------

registerTemplate({
  topicId: '5-3',
  generate(level: number): Problem {
    const range = level * 5 + 5;
    const a = randInt(2, level + 3);
    const b = randInt(1, range);
    const c = randInt(a + b, range * 2 + a + b); // ensure clean solution
    const inequality = pick(['>', '<', '>=', '<='] as const);
    const symbol = inequality === '>=' ? '≥' : inequality === '<=' ? '≤' : inequality;

    // ax + b > c  →  x > (c - b) / a
    const diff = c - b;
    const boundary = Math.floor(diff / a);
    // Use a multiple of a to ensure integer answer
    const cClean = a * boundary + b;
    const answer = `x ${symbol} ${boundary}`;

    return {
      question: `Solve: ${a}x + ${b} ${symbol} ${cClean}`,
      correctAnswer: answer,
      steps: [
        {
          explanation: `Step 1: Subtract ${b} from both sides.`,
          expression: `${a}x ${symbol} ${cClean} - ${b} = ${a * boundary}`,
        },
        {
          explanation: `Step 2: Divide both sides by ${a}.`,
          expression: `x ${symbol} ${a * boundary} ÷ ${a}`,
        },
        {
          explanation: 'Simplify.',
          expression: answer,
        },
      ],
      hint: `First subtract ${b} from both sides, then divide by ${a}. Watch the sign if dividing by a negative!`,
      missionBrief: `The parameter constraint is ${a}x + ${b} ${symbol} ${cClean}. Solve for the valid range of x!`,
      distractors: [
        `x ${symbol} ${boundary + 1}`,
        `x ${symbol} ${boundary - 1}`,
        `x ${symbol} ${a * boundary}`,
      ],
    };
  },
});

// ---------------------------------------------------------------------------
// 5-4: Graphing Inequalities
// ---------------------------------------------------------------------------

registerTemplate({
  topicId: '5-4',
  generate(level: number): Problem {
    const range = level * 5 + 5;
    const n = randInt(-range, range);
    const inequality = pick(['>', '<', '>=', '<='] as const);
    const symbol = inequality === '>=' ? '≥' : inequality === '<=' ? '≤' : inequality;

    const openClosed = inequality === '>=' || inequality === '<=' ? 'closed' : 'open';
    const direction = inequality === '>' || inequality === '>=' ? 'right' : 'left';
    const circleType = openClosed === 'closed' ? 'closed (filled) circle' : 'open circle';

    return {
      question: `Describe how to graph the inequality x ${symbol} ${n} on a number line.`,
      correctAnswer: `${circleType} at ${n}, shade ${direction}`,
      steps: [
        {
          explanation: `Place a ${circleType} at ${n} on the number line.`,
          expression: `Circle at ${n}: ${openClosed} (${inequality.includes('=') ? 'includes' : 'does not include'} ${n})`,
        },
        {
          explanation: `Shade the number line to the ${direction} of ${n}.`,
          expression: `Arrow pointing ${direction}`,
        },
      ],
      hint: `Use a ${circleType} at ${n}. Shade to the ${direction} because x ${symbol} ${n}.`,
      missionBrief: `Mark the safe zone x ${symbol} ${n} on the grid. Describe the number line graph!`,
      distractors: [
        `${openClosed === 'open' ? 'closed' : 'open'} circle at ${n}, shade ${direction}`,
        `${circleType} at ${n}, shade ${direction === 'right' ? 'left' : 'right'}`,
        `${openClosed === 'open' ? 'closed' : 'open'} circle at ${n}, shade ${direction === 'right' ? 'left' : 'right'}`,
      ],
    };
  },
});
