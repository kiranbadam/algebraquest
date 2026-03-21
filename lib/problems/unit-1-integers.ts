import { registerTemplate } from './generator';
import type { Problem } from './types';

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/** Return a random integer in the closed interval [min, max]. */
function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/** Pick a random element from an array. */
function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

// ---------------------------------------------------------------------------
// 1-1: Adding & Subtracting Integers
// ---------------------------------------------------------------------------

registerTemplate({
  topicId: '1-1',
  generate(level: number): Problem {
    // Level controls the magnitude of numbers used
    const range = level * 10; // level 1 → ±10, level 5 → ±50
    const a = randInt(-range, range);
    const b = randInt(-range, range);
    const op = pick(['+', '-']);
    const result = op === '+' ? a + b : a - b;

    const question = `Evaluate: ${a} ${op} (${b})`;
    const correctAnswer = String(result);

    const steps =
      op === '+'
        ? [
            {
              explanation: 'Identify the two integers and the operation.',
              expression: `${a} + (${b})`,
            },
            {
              explanation:
                a >= 0 && b >= 0
                  ? 'Both numbers are positive — add their absolute values.'
                  : Math.sign(a) === Math.sign(b)
                  ? 'Both numbers have the same sign — add absolute values, keep the sign.'
                  : 'The numbers have different signs — subtract the smaller absolute value from the larger and keep the sign of the larger.',
              expression: `= ${result}`,
            },
          ]
        : [
            {
              explanation: 'Subtracting an integer is the same as adding its opposite.',
              expression: `${a} - (${b}) = ${a} + (${-b})`,
            },
            {
              explanation: 'Now add the two integers.',
              expression: `= ${result}`,
            },
          ];

    return {
      question,
      correctAnswer,
      steps,
      hint:
        op === '+'
          ? 'When adding integers with different signs, subtract the smaller absolute value from the larger.'
          : 'Subtracting a number is the same as adding its opposite. Change the sign of the second number, then add.',
      missionBrief: `Agent, HQ needs the result of ${a} ${op} (${b}) to decode the next transmission. Calculate quickly!`,
      distractors: [
        String(result + 1),
        String(result - 1),
        String(-result),
      ],
    };
  },
});

// ---------------------------------------------------------------------------
// 1-2: Multiplying & Dividing Integers
// ---------------------------------------------------------------------------

registerTemplate({
  topicId: '1-2',
  generate(level: number): Problem {
    const range = level * 5; // level 1 → factors up to 5, level 5 → up to 25
    const useMultiply = pick([true, false]);

    if (useMultiply) {
      const a = randInt(-range, range);
      const b = randInt(-range, range);
      const result = a * b;

      return {
        question: `Evaluate: (${a}) × (${b})`,
        correctAnswer: String(result),
        steps: [
          {
            explanation: 'Multiply the absolute values.',
            expression: `|${a}| × |${b}| = ${Math.abs(a)} × ${Math.abs(b)} = ${Math.abs(result)}`,
          },
          {
            explanation:
              (a >= 0) === (b >= 0)
                ? 'Both factors have the same sign → the product is positive.'
                : 'The factors have opposite signs → the product is negative.',
            expression: `= ${result}`,
          },
        ],
        hint: 'Same signs → positive product. Different signs → negative product.',
        missionBrief: `The cipher key is (${a}) × (${b}). Decode it now, agent!`,
        distractors: [
          String(result + range),
          String(-result),
          String(result - range),
        ],
      };
    } else {
      // Division: build from result so we avoid zero denominators
      const b = randInt(1, range) * pick([-1, 1]);
      const result = randInt(-range, range);
      const a = result * b; // a / b = result exactly

      return {
        question: `Evaluate: (${a}) ÷ (${b})`,
        correctAnswer: String(result),
        steps: [
          {
            explanation: 'Divide the absolute values.',
            expression: `|${a}| ÷ |${b}| = ${Math.abs(a)} ÷ ${Math.abs(b)} = ${Math.abs(result)}`,
          },
          {
            explanation:
              (a >= 0) === (b >= 0)
                ? 'Both values have the same sign → the quotient is positive.'
                : 'The values have opposite signs → the quotient is negative.',
            expression: `= ${result}`,
          },
        ],
        hint: 'Same signs → positive quotient. Different signs → negative quotient.',
        missionBrief: `To bypass the firewall, compute (${a}) ÷ (${b}). Go!`,
        distractors: [
          String(result + 1),
          String(-result),
          String(result - 1),
        ],
      };
    }
  },
});

// ---------------------------------------------------------------------------
// 1-3: Order of Operations (PEMDAS)
// ---------------------------------------------------------------------------

registerTemplate({
  topicId: '1-3',
  generate(level: number): Problem {
    // Higher levels introduce parentheses and more complex expressions
    if (level <= 2) {
      // Simple: a + b * c  (no parentheses)
      const a = randInt(1, 10);
      const b = randInt(1, 10);
      const c = randInt(1, 10);
      const result = a + b * c;

      return {
        question: `Evaluate using order of operations: ${a} + ${b} × ${c}`,
        correctAnswer: String(result),
        steps: [
          {
            explanation: 'Multiplication comes before addition (PEMDAS).',
            expression: `${b} × ${c} = ${b * c}`,
          },
          {
            explanation: 'Now perform the addition.',
            expression: `${a} + ${b * c} = ${result}`,
          },
        ],
        hint: 'Remember PEMDAS: Multiplication before Addition.',
        missionBrief: `The launch code is ${a} + ${b} × ${c}. Evaluate correctly — the order matters!`,
        distractors: [
          String((a + b) * c),
          String(result + 1),
          String(result - b),
        ],
      };
    } else if (level <= 4) {
      // Medium: (a + b) * c - d
      const a = randInt(1, 10);
      const b = randInt(1, 10);
      const c = randInt(2, 8);
      const d = randInt(1, 20);
      const inner = a + b;
      const result = inner * c - d;

      return {
        question: `Evaluate: (${a} + ${b}) × ${c} - ${d}`,
        correctAnswer: String(result),
        steps: [
          {
            explanation: 'Evaluate inside the parentheses first.',
            expression: `(${a} + ${b}) = ${inner}`,
          },
          {
            explanation: 'Multiply next.',
            expression: `${inner} × ${c} = ${inner * c}`,
          },
          {
            explanation: 'Finally subtract.',
            expression: `${inner * c} - ${d} = ${result}`,
          },
        ],
        hint: 'Work inside Parentheses first, then Multiply, then subtract (PEMDAS).',
        missionBrief: `Agent, the safe combination is (${a} + ${b}) × ${c} - ${d}. Solve it step by step.`,
        distractors: [
          String(result + c),
          String(a + b * c - d),
          String(result - c),
        ],
      };
    } else {
      // Hard: a * b^2 - (c + d)  (exponent via manual square)
      const a = randInt(2, 6);
      const b = randInt(2, 5);
      const c = randInt(1, 10);
      const d = randInt(1, 10);
      const bSq = b * b;
      const result = a * bSq - (c + d);

      return {
        question: `Evaluate: ${a} × ${b}² - (${c} + ${d})`,
        correctAnswer: String(result),
        steps: [
          {
            explanation: 'Evaluate the exponent first.',
            expression: `${b}² = ${bSq}`,
          },
          {
            explanation: 'Evaluate inside the parentheses.',
            expression: `(${c} + ${d}) = ${c + d}`,
          },
          {
            explanation: 'Multiply.',
            expression: `${a} × ${bSq} = ${a * bSq}`,
          },
          {
            explanation: 'Subtract.',
            expression: `${a * bSq} - ${c + d} = ${result}`,
          },
        ],
        hint: 'PEMDAS: Exponents before Multiplication, and Parentheses are evaluated independently.',
        missionBrief: `The encryption sequence is ${a} × ${b}² - (${c} + ${d}). Decode it precisely!`,
        distractors: [
          String(result + b),
          String(a * b - (c + d)),
          String(result - a),
        ],
      };
    }
  },
});

// ---------------------------------------------------------------------------
// 1-4: Absolute Value
// ---------------------------------------------------------------------------

registerTemplate({
  topicId: '1-4',
  generate(level: number): Problem {
    if (level <= 2) {
      // Simple: |a|
      const a = randInt(-20, 20);
      const result = Math.abs(a);

      return {
        question: `Evaluate: |${a}|`,
        correctAnswer: String(result),
        steps: [
          {
            explanation: 'Absolute value gives the distance from zero — always non-negative.',
            expression: `|${a}| = ${result}`,
          },
        ],
        hint: 'The absolute value of a number is its distance from 0 on the number line. It is always ≥ 0.',
        missionBrief: `Distance analysis required, agent. What is |${a}|?`,
        distractors: [String(-result), String(result + 1), String(result - 1)],
      };
    } else if (level <= 4) {
      // Medium: |a| + |b|
      const a = randInt(-20, 20);
      const b = randInt(-20, 20);
      const result = Math.abs(a) + Math.abs(b);

      return {
        question: `Evaluate: |${a}| + |${b}|`,
        correctAnswer: String(result),
        steps: [
          {
            explanation: 'Evaluate each absolute value separately.',
            expression: `|${a}| = ${Math.abs(a)},  |${b}| = ${Math.abs(b)}`,
          },
          {
            explanation: 'Add the results.',
            expression: `${Math.abs(a)} + ${Math.abs(b)} = ${result}`,
          },
        ],
        hint: 'Evaluate each absolute value first, then perform the addition.',
        missionBrief: `Two signal strengths detected: |${a}| and |${b}|. Find their combined magnitude.`,
        distractors: [
          String(result - 2),
          String(Math.abs(a + b)),
          String(result + 2),
        ],
      };
    } else {
      // Hard: |a - b| - |c|
      const a = randInt(-15, 15);
      const b = randInt(-15, 15);
      const c = randInt(-15, 15);
      const inner = a - b;
      const result = Math.abs(inner) - Math.abs(c);

      return {
        question: `Evaluate: |${a} - ${b}| - |${c}|`,
        correctAnswer: String(result),
        steps: [
          {
            explanation: 'Evaluate the expression inside the first absolute value.',
            expression: `${a} - ${b} = ${inner}`,
          },
          {
            explanation: 'Apply the absolute value.',
            expression: `|${inner}| = ${Math.abs(inner)}`,
          },
          {
            explanation: 'Evaluate the second absolute value.',
            expression: `|${c}| = ${Math.abs(c)}`,
          },
          {
            explanation: 'Subtract.',
            expression: `${Math.abs(inner)} - ${Math.abs(c)} = ${result}`,
          },
        ],
        hint: 'First simplify inside each absolute value, then apply |·|, then subtract.',
        missionBrief: `The target distance formula is |${a} - ${b}| - |${c}|. Calculate for mission success.`,
        distractors: [
          String(result + 3),
          String(result - 3),
          String(-result),
        ],
      };
    }
  },
});
