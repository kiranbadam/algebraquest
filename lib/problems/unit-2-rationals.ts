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

function gcd(a: number, b: number): number {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b !== 0) {
    [a, b] = [b, a % b];
  }
  return a;
}

function lcm(a: number, b: number): number {
  return (Math.abs(a) * Math.abs(b)) / gcd(a, b);
}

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

function roundTo(n: number, places: number): number {
  const factor = Math.pow(10, places);
  return Math.round(n * factor) / factor;
}

// ---------------------------------------------------------------------------
// 2-1: Fraction Operations
// ---------------------------------------------------------------------------

registerTemplate({
  topicId: '2-1',
  generate(level: number): Problem {
    const maxDen = level <= 2 ? 6 : level <= 4 ? 12 : 20;
    const op = pick(['+', '-', '×', '÷'] as const);

    const den1 = randInt(2, maxDen);
    const num1 = randInt(1, den1 - 1);
    const den2 = randInt(2, maxDen);
    const num2 = randInt(1, den2 - 1);

    if (op === '+' || op === '-') {
      const commonDen = lcm(den1, den2);
      const newNum1 = num1 * (commonDen / den1);
      const newNum2 = num2 * (commonDen / den2);
      const resultNum = op === '+' ? newNum1 + newNum2 : newNum1 - newNum2;
      const answer = simplifyFraction(resultNum, commonDen);

      return {
        question: `Evaluate: ${num1}/${den1} ${op} ${num2}/${den2}`,
        correctAnswer: answer,
        steps: [
          {
            explanation: `Find the least common denominator (LCD) of ${den1} and ${den2}.`,
            expression: `LCD = ${commonDen}`,
          },
          {
            explanation: 'Rewrite each fraction with the LCD.',
            expression: `${num1}/${den1} = ${newNum1}/${commonDen},  ${num2}/${den2} = ${newNum2}/${commonDen}`,
          },
          {
            explanation: `${op === '+' ? 'Add' : 'Subtract'} the numerators.`,
            expression: `${newNum1} ${op} ${newNum2} = ${resultNum}`,
          },
          {
            explanation: 'Simplify the result.',
            expression: `${resultNum}/${commonDen} = ${answer}`,
          },
        ],
        hint: `Find a common denominator first. LCD(${den1}, ${den2}) = ${commonDen}.`,
        missionBrief: `Agent, the fraction cipher reads ${num1}/${den1} ${op} ${num2}/${den2}. Decode the value!`,
        distractors: [
          simplifyFraction(num1 + num2, den1 + den2),
          simplifyFraction(resultNum + 1, commonDen),
          simplifyFraction(resultNum - 1, commonDen),
        ],
      };
    } else if (op === '×') {
      const resultNum = num1 * num2;
      const resultDen = den1 * den2;
      const answer = simplifyFraction(resultNum, resultDen);

      return {
        question: `Evaluate: ${num1}/${den1} × ${num2}/${den2}`,
        correctAnswer: answer,
        steps: [
          {
            explanation: 'Multiply the numerators together and the denominators together.',
            expression: `(${num1} × ${num2}) / (${den1} × ${den2}) = ${resultNum}/${resultDen}`,
          },
          {
            explanation: 'Simplify by dividing out common factors.',
            expression: `${resultNum}/${resultDen} = ${answer}`,
          },
        ],
        hint: 'Multiply numerator × numerator and denominator × denominator, then simplify.',
        missionBrief: `Encrypted signal: ${num1}/${den1} × ${num2}/${den2}. Compute and report!`,
        distractors: [
          simplifyFraction(num1 + num2, den1 * den2),
          simplifyFraction(resultNum + 1, resultDen),
          simplifyFraction(num1 * den2, den1 * num2),
        ],
      };
    } else {
      // Division: (num1/den1) ÷ (num2/den2) = (num1 * den2) / (den1 * num2)
      const resultNum = num1 * den2;
      const resultDen = den1 * num2;
      const answer = simplifyFraction(resultNum, resultDen);

      return {
        question: `Evaluate: ${num1}/${den1} ÷ ${num2}/${den2}`,
        correctAnswer: answer,
        steps: [
          {
            explanation: 'To divide fractions, multiply by the reciprocal of the divisor.',
            expression: `${num1}/${den1} × ${den2}/${num2}`,
          },
          {
            explanation: 'Multiply numerators and denominators.',
            expression: `(${num1} × ${den2}) / (${den1} × ${num2}) = ${resultNum}/${resultDen}`,
          },
          {
            explanation: 'Simplify.',
            expression: `${resultNum}/${resultDen} = ${answer}`,
          },
        ],
        hint: 'Dividing by a fraction means multiplying by its reciprocal. Flip the second fraction!',
        missionBrief: `The access ratio is ${num1}/${den1} ÷ ${num2}/${den2}. Find the key!`,
        distractors: [
          simplifyFraction(num1 * num2, den1 * den2),
          simplifyFraction(resultNum + 1, resultDen),
          simplifyFraction(den1 * num2, num1 * den2),
        ],
      };
    }
  },
});

// ---------------------------------------------------------------------------
// 2-2: Decimal Operations
// ---------------------------------------------------------------------------

registerTemplate({
  topicId: '2-2',
  generate(level: number): Problem {
    const places = level <= 2 ? 1 : level <= 4 ? 2 : 3;
    const factor = Math.pow(10, places);
    const op = pick(['+', '-', '×', '÷'] as const);

    if (op === '+' || op === '-') {
      const a = roundTo(randInt(1, 50 * factor) / factor, places);
      const b = roundTo(randInt(1, 30 * factor) / factor, places);
      const result = op === '+' ? roundTo(a + b, places) : roundTo(a - b, places);

      return {
        question: `Evaluate: ${a.toFixed(places)} ${op} ${b.toFixed(places)}`,
        correctAnswer: String(result),
        steps: [
          {
            explanation: 'Line up the decimal points vertically.',
            expression: `  ${a.toFixed(places)}\n${op} ${b.toFixed(places)}`,
          },
          {
            explanation: `${op === '+' ? 'Add' : 'Subtract'} column by column from right to left.`,
            expression: `= ${result}`,
          },
        ],
        hint: 'Align decimal points before adding or subtracting.',
        missionBrief: `Field data shows ${a.toFixed(places)} ${op} ${b.toFixed(places)}. Compute the reading, agent!`,
        distractors: [
          String(roundTo(result + Math.pow(10, -places), places)),
          String(roundTo(result - Math.pow(10, -places), places)),
          String(roundTo(result + 1, places)),
        ],
      };
    } else if (op === '×') {
      const a = roundTo(randInt(1, 20 * factor) / factor, places);
      const b = roundTo(randInt(1, 10) / (level <= 2 ? 10 : 100), level <= 2 ? 1 : 2);
      const result = roundTo(a * b, places + (level <= 2 ? 1 : 2));

      return {
        question: `Evaluate: ${a} × ${b}`,
        correctAnswer: String(result),
        steps: [
          {
            explanation: 'Multiply as if the numbers were whole numbers.',
            expression: `Count total decimal places: ${String(a).split('.')[1]?.length ?? 0} + ${String(b).split('.')[1]?.length ?? 0}`,
          },
          {
            explanation: 'Place the decimal point in the product.',
            expression: `${a} × ${b} = ${result}`,
          },
        ],
        hint: 'Count total decimal places in both factors; that is how many places go in the product.',
        missionBrief: `Signal frequency: ${a} × ${b}. Report the product to HQ!`,
        distractors: [
          String(roundTo(result + 0.1, places + 1)),
          String(roundTo(result * 10, places)),
          String(roundTo(result - 0.1, places + 1)),
        ],
      };
    } else {
      // Division
      const divisor = pick([0.1, 0.2, 0.25, 0.5, 2, 4, 5, 10]);
      const result = randInt(1, 50);
      const dividend = roundTo(result * divisor, 3);

      return {
        question: `Evaluate: ${dividend} ÷ ${divisor}`,
        correctAnswer: String(result),
        steps: [
          {
            explanation: 'Move the decimal point to make the divisor a whole number.',
            expression: `${dividend} ÷ ${divisor} → multiply both by ${1 / divisor < 1 ? divisor * 10 : 1 / divisor}`,
          },
          {
            explanation: 'Divide.',
            expression: `= ${result}`,
          },
        ],
        hint: 'Multiply both dividend and divisor by a power of 10 to eliminate decimals in the divisor.',
        missionBrief: `Decrypt ratio: ${dividend} ÷ ${divisor}. What is the secret coefficient?`,
        distractors: [
          String(result + 1),
          String(result - 1),
          String(result * 10),
        ],
      };
    }
  },
});

// ---------------------------------------------------------------------------
// 2-3: Converting Forms (fractions, decimals, percents)
// ---------------------------------------------------------------------------

registerTemplate({
  topicId: '2-3',
  generate(level: number): Problem {
    const conversionType = pick(['fracToDec', 'decToFrac', 'fracToPercent', 'percentToFrac'] as const);

    if (conversionType === 'fracToDec') {
      const denominators = level <= 2 ? [2, 4, 5, 10] : level <= 4 ? [2, 4, 5, 8, 10, 20, 25] : [2, 4, 5, 8, 10, 16, 20, 25, 40, 50];
      const den = pick(denominators);
      const num = randInt(1, den - 1);
      const result = roundTo(num / den, 4);

      return {
        question: `Convert ${num}/${den} to a decimal.`,
        correctAnswer: String(result),
        steps: [
          {
            explanation: 'Divide the numerator by the denominator.',
            expression: `${num} ÷ ${den} = ${result}`,
          },
        ],
        hint: 'Divide the top number (numerator) by the bottom number (denominator).',
        missionBrief: `The fraction code ${num}/${den} must be converted for the sensor input. What decimal does it equal?`,
        distractors: [
          String(roundTo(result + 0.1, 2)),
          String(roundTo(result - 0.05, 2)),
          String(roundTo(den / num, 2)),
        ],
      };
    } else if (conversionType === 'decToFrac') {
      const pairs: [number, number, number][] = [
        [0.5, 1, 2], [0.25, 1, 4], [0.75, 3, 4], [0.1, 1, 10], [0.2, 1, 5],
        [0.4, 2, 5], [0.6, 3, 5], [0.8, 4, 5], [0.125, 1, 8], [0.375, 3, 8],
      ];
      const [dec, n, d] = pick(pairs);
      const answer = simplifyFraction(n, d);

      return {
        question: `Convert ${dec} to a simplified fraction.`,
        correctAnswer: answer,
        steps: [
          {
            explanation: 'Write the decimal as a fraction over a power of 10.',
            expression: `${dec} = ${Math.round(dec * 100)}/100`,
          },
          {
            explanation: `Simplify by dividing by GCD(${Math.round(dec * 100)}, 100) = ${gcd(Math.round(dec * 100), 100)}.`,
            expression: `= ${answer}`,
          },
        ],
        hint: 'Write the decimal over 10, 100, or 1000, then simplify the fraction.',
        missionBrief: `Sensor reading is ${dec}. Express as a fraction for the classified report.`,
        distractors: [
          simplifyFraction(n + 1, d),
          simplifyFraction(n, d + 1),
          String(dec * 100) + '/100',
        ],
      };
    } else if (conversionType === 'fracToPercent') {
      const den = pick([2, 4, 5, 10, 20, 25, 50, 100]);
      const num = randInt(1, den - 1);
      const percent = roundTo((num / den) * 100, 1);

      return {
        question: `Convert ${num}/${den} to a percent.`,
        correctAnswer: `${percent}%`,
        steps: [
          {
            explanation: 'Divide numerator by denominator to get a decimal.',
            expression: `${num} ÷ ${den} = ${roundTo(num / den, 4)}`,
          },
          {
            explanation: 'Multiply by 100 and add the % sign.',
            expression: `${roundTo(num / den, 4)} × 100 = ${percent}%`,
          },
        ],
        hint: 'Divide the fraction to get a decimal, then multiply by 100 for the percent.',
        missionBrief: `Intelligence shows ${num}/${den} of agents succeeded. What percent is that?`,
        distractors: [
          `${roundTo(percent + 5, 1)}%`,
          `${roundTo(percent - 10, 1)}%`,
          `${roundTo(num / den, 2)}%`,
        ],
      };
    } else {
      // percentToFrac
      const percents: [number, number, number][] = [
        [25, 1, 4], [50, 1, 2], [75, 3, 4], [10, 1, 10], [20, 1, 5],
        [40, 2, 5], [60, 3, 5], [80, 4, 5], [5, 1, 20], [30, 3, 10],
      ];
      const [pct, n, d] = pick(percents);
      const answer = simplifyFraction(n, d);

      return {
        question: `Convert ${pct}% to a simplified fraction.`,
        correctAnswer: answer,
        steps: [
          {
            explanation: 'Write the percent as a fraction over 100.',
            expression: `${pct}% = ${pct}/100`,
          },
          {
            explanation: `Simplify: divide by GCD(${pct}, 100) = ${gcd(pct, 100)}.`,
            expression: `${pct}/100 = ${answer}`,
          },
        ],
        hint: 'Write the percent over 100, then simplify the fraction.',
        missionBrief: `The success rate is ${pct}%. Express as a simplified fraction for the mission file.`,
        distractors: [
          simplifyFraction(n + 1, d),
          simplifyFraction(pct, 100 + 10),
          simplifyFraction(n, d + 1),
        ],
      };
    }
  },
});

// ---------------------------------------------------------------------------
// 2-4: Ordering Rational Numbers
// ---------------------------------------------------------------------------

registerTemplate({
  topicId: '2-4',
  generate(level: number): Problem {
    const count = level <= 2 ? 3 : level <= 4 ? 4 : 5;
    // Generate rational numbers as fractions with small denominators
    const denominators = level <= 2 ? [2, 3, 4] : level <= 4 ? [2, 3, 4, 5, 6] : [2, 3, 4, 5, 6, 8, 10];
    const rationals: Array<{ num: number; den: number; value: number }> = [];

    for (let i = 0; i < count; i++) {
      const den = pick(denominators);
      const num = randInt(-den + 1, den);
      rationals.push({ num, den, value: num / den });
    }

    // Sort ascending
    const sorted = [...rationals].sort((a, b) => a.value - b.value);
    const answer = sorted.map((r) => simplifyFraction(r.num, r.den)).join(', ');
    const displayed = rationals.map((r) => simplifyFraction(r.num, r.den)).join(', ');

    return {
      question: `Order from least to greatest: ${displayed}`,
      correctAnswer: answer,
      steps: [
        {
          explanation: 'Convert each fraction to a decimal to compare easily.',
          expression: rationals.map((r) => `${simplifyFraction(r.num, r.den)} = ${roundTo(r.value, 3)}`).join(',  '),
        },
        {
          explanation: 'Sort the decimals from least to greatest.',
          expression: sorted.map((r) => roundTo(r.value, 3)).join(' < '),
        },
        {
          explanation: 'Write the original fractions in that order.',
          expression: answer,
        },
      ],
      hint: 'Convert each rational number to a decimal, then compare.',
      missionBrief: `The surveillance readings ${displayed} must be ranked. Order them from least to greatest, agent!`,
      distractors: [
        // Reverse order
        [...sorted].reverse().map((r) => simplifyFraction(r.num, r.den)).join(', '),
        // Partially wrong
        [sorted[0], ...sorted.slice(1).reverse()].map((r) => simplifyFraction(r.num, r.den)).join(', '),
        // Random shuffle
        [...rationals].sort(() => 0.5 - Math.random()).map((r) => simplifyFraction(r.num, r.den)).join(', '),
      ],
    };
  },
});
