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
// 3-1: Writing Expressions (Translating Words to Algebra)
// ---------------------------------------------------------------------------

const wordProblemTemplates = [
  {
    build: (level: number) => {
      const n = randInt(2, level * 3 + 3);
      const extra = randInt(1, level * 5 + 5);
      return {
        question: `A spy earns $${n} per hour plus a $${extra} bonus. Write an expression for total earnings after h hours.`,
        correctAnswer: `${n}h + ${extra}`,
        steps: [
          { explanation: 'Identify the variable: h = number of hours.', expression: 'h = hours worked' },
          { explanation: `Hourly earnings: multiply rate by hours.`, expression: `${n} × h = ${n}h` },
          { explanation: 'Add the bonus.', expression: `${n}h + ${extra}` },
        ],
        hint: `Earnings = (rate per hour) × (hours) + bonus = ${n}h + ${extra}.`,
        missionBrief: `Agent is paid $${n}/hour plus a $${extra} signing bonus. Write the earnings expression.`,
      };
    },
  },
  {
    build: (level: number) => {
      const perPerson = randInt(1, level * 2 + 2);
      return {
        question: `Each agent on a team carries ${perPerson} gadgets. Write an expression for the total gadgets for n agents.`,
        correctAnswer: `${perPerson}n`,
        steps: [
          { explanation: 'Identify the variable: n = number of agents.', expression: 'n = agents' },
          { explanation: 'Multiply gadgets per agent by number of agents.', expression: `${perPerson} × n = ${perPerson}n` },
        ],
        hint: `Total = gadgets per agent × number of agents = ${perPerson}n.`,
        missionBrief: `Each operative carries ${perPerson} devices. Write an expression for the total for n operatives.`,
      };
    },
  },
  {
    build: (level: number) => {
      const start = randInt(10, level * 10 + 20);
      const decrease = randInt(1, level * 3 + 2);
      return {
        question: `A spy starts with $${start} and spends $${decrease} per day. Write an expression for the remaining money after d days.`,
        correctAnswer: `${start} - ${decrease}d`,
        steps: [
          { explanation: 'Start amount: $' + start, expression: `${start}` },
          { explanation: `Amount spent: $${decrease} per day times d days.`, expression: `${decrease}d` },
          { explanation: 'Subtract spending from starting amount.', expression: `${start} - ${decrease}d` },
        ],
        hint: `Remaining = start - (rate × days) = ${start} - ${decrease}d.`,
        missionBrief: `Agent starts with $${start} and spends $${decrease} per day on operations. Write the remaining funds expression.`,
      };
    },
  },
];

registerTemplate({
  topicId: '3-1',
  generate(level: number): Problem {
    const template = pick(wordProblemTemplates).build(level);
    return {
      question: template.question,
      correctAnswer: template.correctAnswer,
      steps: template.steps,
      hint: template.hint,
      missionBrief: template.missionBrief,
      distractors: [
        template.correctAnswer.split('').reverse().join(''),
        template.correctAnswer + ' + 1',
        template.correctAnswer.replace('+', '-'),
      ],
    };
  },
});

// ---------------------------------------------------------------------------
// 3-2: Evaluating Expressions (Substitution)
// ---------------------------------------------------------------------------

registerTemplate({
  topicId: '3-2',
  generate(level: number): Problem {
    const range = level * 5 + 5;

    if (level <= 2) {
      // Single variable: ax + b
      const a = randInt(2, 6);
      const b = randInt(1, 10);
      const x = randInt(1, range);
      const result = a * x + b;

      return {
        question: `Evaluate ${a}x + ${b} when x = ${x}.`,
        correctAnswer: String(result),
        steps: [
          {
            explanation: `Substitute x = ${x} into the expression.`,
            expression: `${a}(${x}) + ${b}`,
          },
          {
            explanation: 'Multiply.',
            expression: `${a * x} + ${b}`,
          },
          {
            explanation: 'Add.',
            expression: `= ${result}`,
          },
        ],
        hint: `Replace x with ${x} and follow the order of operations.`,
        missionBrief: `The signal code is ${a}x + ${b}. With x = ${x}, what value unlocks the frequency?`,
        distractors: [String(result + 1), String(result - a), String(a + b + x)],
      };
    } else if (level <= 4) {
      // Two variables: ax + by
      const a = randInt(2, 6);
      const b = randInt(2, 6);
      const x = randInt(1, range);
      const y = randInt(1, range);
      const result = a * x + b * y;

      return {
        question: `Evaluate ${a}x + ${b}y when x = ${x} and y = ${y}.`,
        correctAnswer: String(result),
        steps: [
          {
            explanation: `Substitute x = ${x} and y = ${y}.`,
            expression: `${a}(${x}) + ${b}(${y})`,
          },
          {
            explanation: 'Multiply each term.',
            expression: `${a * x} + ${b * y}`,
          },
          {
            explanation: 'Add.',
            expression: `= ${result}`,
          },
        ],
        hint: `Substitute x = ${x} and y = ${y} into each term, then compute.`,
        missionBrief: `Dual-channel formula: ${a}x + ${b}y with x = ${x}, y = ${y}. Compute the intercept value!`,
        distractors: [String(result + b), String(result - a), String(a * y + b * x)],
      };
    } else {
      // Polynomial: ax² + bx + c
      const a = randInt(1, 4);
      const b = randInt(1, 8);
      const c = randInt(1, 10);
      const x = randInt(1, 6);
      const result = a * x * x + b * x + c;

      return {
        question: `Evaluate ${a}x² + ${b}x + ${c} when x = ${x}.`,
        correctAnswer: String(result),
        steps: [
          {
            explanation: `Substitute x = ${x}.`,
            expression: `${a}(${x})² + ${b}(${x}) + ${c}`,
          },
          {
            explanation: 'Evaluate the exponent.',
            expression: `${a}(${x * x}) + ${b}(${x}) + ${c}`,
          },
          {
            explanation: 'Multiply.',
            expression: `${a * x * x} + ${b * x} + ${c}`,
          },
          {
            explanation: 'Add all terms.',
            expression: `= ${result}`,
          },
        ],
        hint: `Substitute x = ${x}. Evaluate exponents first, then multiply, then add.`,
        missionBrief: `The encryption polynomial is ${a}x² + ${b}x + ${c}. With x = ${x}, what is the key value?`,
        distractors: [String(result + x), String(result - a), String(a * x + b * x + c)],
      };
    }
  },
});

// ---------------------------------------------------------------------------
// 3-3: Simplifying Expressions (Combining Like Terms)
// ---------------------------------------------------------------------------

registerTemplate({
  topicId: '3-3',
  generate(level: number): Problem {
    if (level <= 2) {
      // Combine like terms: ax + bx + c
      const a = randInt(1, 8);
      const b = randInt(1, 8);
      const c = randInt(1, 15);
      const sumCoeff = a + b;

      return {
        question: `Simplify: ${a}x + ${b}x + ${c}`,
        correctAnswer: `${sumCoeff}x + ${c}`,
        steps: [
          {
            explanation: 'Identify like terms. The x-terms are like terms.',
            expression: `(${a}x + ${b}x) + ${c}`,
          },
          {
            explanation: 'Add the coefficients of like terms.',
            expression: `${sumCoeff}x + ${c}`,
          },
        ],
        hint: 'Combine terms with the same variable. Add the coefficients.',
        missionBrief: `The signal reads ${a}x + ${b}x + ${c}. Simplify before transmitting!`,
        distractors: [`${a + b + c}x`, `${sumCoeff + 1}x + ${c}`, `${sumCoeff}x + ${c + 1}`],
      };
    } else if (level <= 4) {
      // Multiple variables: ax + by + cx + dy
      const a = randInt(2, 8);
      const b = randInt(2, 8);
      const c = randInt(1, 6);
      const d = randInt(1, 6);
      const xCoeff = a + c;
      const yCoeff = b + d;

      return {
        question: `Simplify: ${a}x + ${b}y + ${c}x + ${d}y`,
        correctAnswer: `${xCoeff}x + ${yCoeff}y`,
        steps: [
          {
            explanation: 'Group like terms together.',
            expression: `(${a}x + ${c}x) + (${b}y + ${d}y)`,
          },
          {
            explanation: 'Combine like terms.',
            expression: `${xCoeff}x + ${yCoeff}y`,
          },
        ],
        hint: 'Group x-terms together and y-terms together, then add their coefficients.',
        missionBrief: `Intel code: ${a}x + ${b}y + ${c}x + ${d}y. Simplify the expression to reveal the formula!`,
        distractors: [`${xCoeff + yCoeff}xy`, `${a + b}x + ${c + d}y`, `${xCoeff}x + ${yCoeff - 1}y`],
      };
    } else {
      // Harder: ax² + bx + cx² + dx + e
      const a = randInt(2, 5);
      const b = randInt(2, 8);
      const c = randInt(1, 4);
      const d = randInt(1, 6);
      const e = randInt(1, 10);
      const xSqCoeff = a + c;
      const xCoeff = b + d;

      return {
        question: `Simplify: ${a}x² + ${b}x + ${c}x² + ${d}x + ${e}`,
        correctAnswer: `${xSqCoeff}x² + ${xCoeff}x + ${e}`,
        steps: [
          {
            explanation: 'Group like terms by their variable and degree.',
            expression: `(${a}x² + ${c}x²) + (${b}x + ${d}x) + ${e}`,
          },
          {
            explanation: 'Combine each group.',
            expression: `${xSqCoeff}x² + ${xCoeff}x + ${e}`,
          },
        ],
        hint: 'Terms with x² are like terms with each other; terms with x are like terms with each other.',
        missionBrief: `Complex signal: ${a}x² + ${b}x + ${c}x² + ${d}x + ${e}. Simplify to crack the formula!`,
        distractors: [
          `${xSqCoeff + 1}x² + ${xCoeff}x + ${e}`,
          `${xSqCoeff}x² + ${xCoeff + 1}x + ${e}`,
          `${a + b + c + d + e}x²`,
        ],
      };
    }
  },
});

// ---------------------------------------------------------------------------
// 3-4: Distributive Property
// ---------------------------------------------------------------------------

registerTemplate({
  topicId: '3-4',
  generate(level: number): Problem {
    if (level <= 2) {
      // Simple: a(x + b)  →  ax + ab
      const a = randInt(2, 8);
      const b = randInt(1, 10);
      const sign = pick(['+', '-'] as const);
      const bSigned = sign === '+' ? b : -b;
      const ax = a;
      const ab = a * b;

      return {
        question: `Expand using the distributive property: ${a}(x ${sign} ${b})`,
        correctAnswer: sign === '+' ? `${ax}x + ${ab}` : `${ax}x - ${ab}`,
        steps: [
          {
            explanation: `Multiply ${a} by each term inside the parentheses.`,
            expression: `${a} × x ${sign} ${a} × ${b}`,
          },
          {
            explanation: 'Simplify each product.',
            expression: sign === '+' ? `${ax}x + ${ab}` : `${ax}x - ${ab}`,
          },
        ],
        hint: `Multiply the outside factor (${a}) by each term inside the parentheses.`,
        missionBrief: `The code is locked behind ${a}(x ${sign} ${b}). Distribute to unlock it!`,
        distractors: [
          sign === '+' ? `${a + ax}x + ${ab}` : `${a + ax}x - ${ab}`,
          sign === '+' ? `${ax}x + ${ab + 1}` : `${ax}x - ${ab + 1}`,
          sign === '+' ? `${ax + ab}x` : `${ax - ab}x`,
        ],
      };
    } else if (level <= 4) {
      // Medium: a(bx + c) + d  →  abx + ac + d
      const a = randInt(2, 6);
      const b = randInt(2, 5);
      const c = randInt(1, 8);
      const d = randInt(1, 15);
      const ab = a * b;
      const ac = a * c;
      const combined = ac + d;

      return {
        question: `Expand and simplify: ${a}(${b}x + ${c}) + ${d}`,
        correctAnswer: `${ab}x + ${combined}`,
        steps: [
          {
            explanation: `Distribute ${a} to both terms inside the parentheses.`,
            expression: `${ab}x + ${ac} + ${d}`,
          },
          {
            explanation: 'Combine the constant terms.',
            expression: `${ab}x + ${combined}`,
          },
        ],
        hint: `Distribute ${a} first: ${a}(${b}x) = ${ab}x and ${a}(${c}) = ${ac}. Then add ${d}.`,
        missionBrief: `Decrypt ${a}(${b}x + ${c}) + ${d}. Distribute and simplify to find the signal formula!`,
        distractors: [
          `${ab + 1}x + ${combined}`,
          `${ab}x + ${combined + a}`,
          `${a * b + c}x + ${d}`,
        ],
      };
    } else {
      // Hard: a(bx + c) - d(ex + f)
      const a = randInt(2, 5);
      const b = randInt(2, 4);
      const c = randInt(1, 8);
      const d = randInt(1, 4);
      const e = randInt(1, 4);
      const f = randInt(1, 6);
      const xCoeff = a * b - d * e;
      const constTerm = a * c - d * f;

      const sign = constTerm >= 0 ? '+' : '-';
      const absConst = Math.abs(constTerm);
      const answer = xCoeff === 0
        ? String(constTerm)
        : absConst === 0
        ? `${xCoeff}x`
        : `${xCoeff}x ${sign} ${absConst}`;

      return {
        question: `Expand and simplify: ${a}(${b}x + ${c}) - ${d}(${e}x + ${f})`,
        correctAnswer: answer,
        steps: [
          {
            explanation: `Distribute ${a} to the first group.`,
            expression: `${a * b}x + ${a * c}`,
          },
          {
            explanation: `Distribute −${d} to the second group.`,
            expression: `−${d * e}x − ${d * f}`,
          },
          {
            explanation: 'Combine like terms.',
            expression: answer,
          },
        ],
        hint: `Distribute each factor, then combine x-terms and constant terms separately.`,
        missionBrief: `Formula: ${a}(${b}x + ${c}) - ${d}(${e}x + ${f}). Expand and combine to reveal the code!`,
        distractors: [
          xCoeff !== 0 ? `${xCoeff + 1}x ${sign} ${absConst}` : String(constTerm + 1),
          xCoeff !== 0 ? `${xCoeff}x ${sign} ${absConst + 1}` : String(constTerm - 1),
          `${a * b + d * e}x + ${a * c + d * f}`,
        ],
      };
    }
  },
});
