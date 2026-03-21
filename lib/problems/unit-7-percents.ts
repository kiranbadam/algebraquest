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

function roundTo(n: number, places: number): number {
  const factor = Math.pow(10, places);
  return Math.round(n * factor) / factor;
}

// ---------------------------------------------------------------------------
// 7-1: Percent of a Number
// ---------------------------------------------------------------------------

registerTemplate({
  topicId: '7-1',
  generate(level: number): Problem {
    const percents = level <= 2
      ? [10, 20, 25, 50, 75, 100]
      : level <= 4
      ? [5, 10, 15, 20, 25, 30, 40, 50, 60, 75]
      : [1, 5, 8, 12, 15, 22, 35, 45, 65, 80, 85, 95];

    const pct = pick(percents);
    const total = randInt(10, level * 40 + 60);
    const result = roundTo((pct / 100) * total, 2);

    return {
      question: `What is ${pct}% of ${total}?`,
      correctAnswer: String(result),
      steps: [
        {
          explanation: 'Convert the percent to a decimal by dividing by 100.',
          expression: `${pct}% = ${pct / 100}`,
        },
        {
          explanation: 'Multiply the decimal by the total.',
          expression: `${pct / 100} × ${total} = ${result}`,
        },
      ],
      hint: `Convert ${pct}% to a decimal (${pct / 100}), then multiply by ${total}.`,
      missionBrief: `Agent, ${pct}% of the ${total}-item shipment is compromised. How many items is that?`,
      distractors: [
        String(roundTo(result + 5, 2)),
        String(roundTo(result - 5, 2)),
        String(roundTo(result * 2, 2)),
      ],
    };
  },
});

// ---------------------------------------------------------------------------
// 7-2: Percent Increase & Decrease
// ---------------------------------------------------------------------------

registerTemplate({
  topicId: '7-2',
  generate(level: number): Problem {
    const changeType = pick(['increase', 'decrease'] as const);
    const original = randInt(50, level * 50 + 100);

    if (level <= 2) {
      // Find the new value after percent change
      const pct = pick([10, 20, 25, 50]);
      const change = roundTo((pct / 100) * original, 2);
      const newVal = changeType === 'increase'
        ? roundTo(original + change, 2)
        : roundTo(original - change, 2);

      return {
        question: `A spy gadget originally costs $${original}. After a ${pct}% ${changeType}, what is the new price?`,
        correctAnswer: String(newVal),
        steps: [
          {
            explanation: `Calculate ${pct}% of the original amount.`,
            expression: `${pct}% × $${original} = $${change}`,
          },
          {
            explanation: `${changeType === 'increase' ? 'Add' : 'Subtract'} the change from the original.`,
            expression: `$${original} ${changeType === 'increase' ? '+' : '-'} $${change} = $${newVal}`,
          },
        ],
        hint: `Find ${pct}% of $${original}, then ${changeType === 'increase' ? 'add' : 'subtract'} it.`,
        missionBrief: `Gear prices are ${changeType}d by ${pct}%. New cost of $${original} item?`,
        distractors: [
          String(roundTo(newVal + 10, 2)),
          String(roundTo(changeType === 'increase' ? original - change : original + change, 2)),
          String(roundTo(newVal - 5, 2)),
        ],
      };
    } else {
      // Find the percent change given original and new value
      const pct = pick([5, 10, 15, 20, 25, 30, 40, 50]);
      const change = roundTo((pct / 100) * original, 2);
      const newVal = changeType === 'increase'
        ? roundTo(original + change, 2)
        : roundTo(original - change, 2);

      return {
        question: `An item's price changed from $${original} to $${newVal}. What is the percent ${changeType}?`,
        correctAnswer: `${pct}%`,
        steps: [
          {
            explanation: 'Calculate the amount of change.',
            expression: `|${newVal} - ${original}| = $${change}`,
          },
          {
            explanation: 'Divide the change by the original and multiply by 100.',
            expression: `(${change} ÷ ${original}) × 100 = ${pct}%`,
          },
        ],
        hint: `Percent change = (|new - original| ÷ original) × 100%.`,
        missionBrief: `Price shifted from $${original} to $${newVal}. Calculate the percent ${changeType}!`,
        distractors: [
          `${pct + 5}%`,
          `${pct - 5}%`,
          `${roundTo((change / newVal) * 100, 1)}%`,
        ],
      };
    }
  },
});

// ---------------------------------------------------------------------------
// 7-3: Tax, Tips, Markups, Discounts
// ---------------------------------------------------------------------------

registerTemplate({
  topicId: '7-3',
  generate(level: number): Problem {
    const type = pick(['tax', 'tip', 'discount', 'markup'] as const);
    const original = randInt(10, level * 20 + 30);
    const pct = pick(level <= 2 ? [5, 10, 15, 20] : [5, 8, 10, 12, 15, 18, 20, 25]);
    const amount = roundTo((pct / 100) * original, 2);

    const descriptions: Record<string, { action: string; scenario: string }> = {
      tax: {
        action: 'added to',
        scenario: `A spy buys equipment costing $${original}. With ${pct}% sales tax, what is the total cost?`,
      },
      tip: {
        action: 'added to',
        scenario: `An agent's dinner costs $${original}. They leave a ${pct}% tip. What is the total amount paid?`,
      },
      discount: {
        action: 'subtracted from',
        scenario: `A gadget priced at $${original} is on sale for ${pct}% off. What is the sale price?`,
      },
      markup: {
        action: 'added to',
        scenario: `An item costs $${original} wholesale. With a ${pct}% markup, what is the retail price?`,
      },
    };

    const { action, scenario } = descriptions[type];
    const finalPrice =
      type === 'discount'
        ? roundTo(original - amount, 2)
        : roundTo(original + amount, 2);

    return {
      question: scenario,
      correctAnswer: String(finalPrice),
      steps: [
        {
          explanation: `Calculate ${pct}% of $${original}.`,
          expression: `${pct}% × $${original} = $${amount}`,
        },
        {
          explanation: `The ${type} amount ($${amount}) is ${action} the original price.`,
          expression: `$${original} ${type === 'discount' ? '-' : '+'} $${amount} = $${finalPrice}`,
        },
      ],
      hint: `Find ${pct}% of $${original} = $${amount}, then ${type === 'discount' ? 'subtract' : 'add'} it.`,
      missionBrief: `Financial intel: $${original} with ${pct}% ${type}. What is the final figure?`,
      distractors: [
        String(roundTo(finalPrice + 5, 2)),
        String(roundTo(type === 'discount' ? original + amount : original - amount, 2)),
        String(roundTo(finalPrice - 5, 2)),
      ],
    };
  },
});

// ---------------------------------------------------------------------------
// 7-4: Simple Interest (I = Prt)
// ---------------------------------------------------------------------------

registerTemplate({
  topicId: '7-4',
  generate(level: number): Problem {
    const type = pick(['findInterest', 'findTotal', 'findRate', 'findTime'] as const);
    const P = randInt(100, level * 500 + 500); // principal
    const r = pick([2, 3, 4, 5, 6, 7, 8, 10]); // annual percent rate
    const t = randInt(1, level + 2); // time in years

    const I = roundTo((P * r * t) / 100, 2);
    const total = roundTo(P + I, 2);

    if (type === 'findInterest' || level <= 2) {
      return {
        question: `Calculate the simple interest on a principal of $${P} at ${r}% annual interest for ${t} year${t > 1 ? 's' : ''}.`,
        correctAnswer: String(I),
        steps: [
          {
            explanation: 'Use the formula I = Prt.',
            expression: `I = P × r × t`,
          },
          {
            explanation: 'Substitute the values.',
            expression: `I = ${P} × ${r / 100} × ${t}`,
          },
          {
            explanation: 'Calculate.',
            expression: `I = $${I}`,
          },
        ],
        hint: `Simple interest formula: I = P × r × t, where P = ${P}, r = ${r / 100}, t = ${t}.`,
        missionBrief: `Agency invested $${P} at ${r}% for ${t} yr. What simple interest is earned?`,
        distractors: [
          String(roundTo(I + 10, 2)),
          String(roundTo(I * 2, 2)),
          String(roundTo(I - 10, 2)),
        ],
      };
    } else if (type === 'findTotal') {
      return {
        question: `An account has a principal of $${P} at ${r}% annual simple interest for ${t} year${t > 1 ? 's' : ''}. What is the total amount in the account?`,
        correctAnswer: String(total),
        steps: [
          {
            explanation: 'Calculate interest: I = Prt.',
            expression: `I = ${P} × ${r / 100} × ${t} = $${I}`,
          },
          {
            explanation: 'Add interest to principal: A = P + I.',
            expression: `A = $${P} + $${I} = $${total}`,
          },
        ],
        hint: `Total = P + I = P + Prt = P(1 + rt). Calculate I = ${P} × ${r / 100} × ${t} first.`,
        missionBrief: `Investment summary: $${P} principal at ${r}% for ${t} yr. What is the total balance?`,
        distractors: [
          String(roundTo(total + 50, 2)),
          String(roundTo(total - 50, 2)),
          String(I),
        ],
      };
    } else if (type === 'findRate') {
      return {
        question: `Simple interest of $${I} was earned on a principal of $${P} over ${t} year${t > 1 ? 's' : ''}. What was the annual interest rate (as a percent)?`,
        correctAnswer: `${r}%`,
        steps: [
          {
            explanation: 'Rearrange I = Prt to solve for r.',
            expression: `r = I / (P × t)`,
          },
          {
            explanation: 'Substitute values.',
            expression: `r = ${I} / (${P} × ${t}) = ${I / (P * t)}`,
          },
          {
            explanation: 'Convert to percent.',
            expression: `r = ${r}%`,
          },
        ],
        hint: `Solve for r: r = I ÷ (P × t), then multiply by 100.`,
        missionBrief: `Treasury analysis: $${I} earned on $${P} over ${t} yr. What was the interest rate?`,
        distractors: [`${r + 1}%`, `${r - 1}%`, `${r + 2}%`],
      };
    } else {
      return {
        question: `Simple interest of $${I} was earned on a principal of $${P} at ${r}% annual rate. How many years did it take?`,
        correctAnswer: `${t}`,
        steps: [
          {
            explanation: 'Rearrange I = Prt to solve for t.',
            expression: `t = I / (P × r)`,
          },
          {
            explanation: 'Substitute values.',
            expression: `t = ${I} / (${P} × ${r / 100}) = ${t}`,
          },
        ],
        hint: `Solve for t: t = I ÷ (P × r). With r as a decimal: ${r / 100}.`,
        missionBrief: `Investment generated $${I} at ${r}% on $${P}. How many years did it run?`,
        distractors: [String(t + 1), String(t - 1), String(t + 2)],
      };
    }
  },
});

// ---------------------------------------------------------------------------
// 7-5: Percent Error
// ---------------------------------------------------------------------------

registerTemplate({
  topicId: '7-5',
  generate(level: number): Problem {
    const actual = randInt(10, level * 20 + 30);
    // Make measured value differ by a "nice" percentage
    const errorPct = pick(level <= 2 ? [5, 10, 20, 25] : [2, 4, 5, 8, 10, 12, 15, 20, 25]);
    const measured = pick([true, false])
      ? roundTo(actual * (1 + errorPct / 100), 1)
      : roundTo(actual * (1 - errorPct / 100), 1);
    const actualError = roundTo(Math.abs(measured - actual), 2);
    const pctError = roundTo((actualError / actual) * 100, 1);

    return {
      question: `An agent estimated a measurement as ${measured}. The actual value is ${actual}. What is the percent error?`,
      correctAnswer: `${pctError}%`,
      steps: [
        {
          explanation: 'Calculate the absolute error (|measured - actual|).',
          expression: `|${measured} - ${actual}| = ${actualError}`,
        },
        {
          explanation: 'Divide by the actual value and multiply by 100.',
          expression: `(${actualError} ÷ ${actual}) × 100 = ${pctError}%`,
        },
      ],
      hint: `Percent error = (|measured - actual| ÷ actual) × 100%.`,
      missionBrief: `Agent reported ${measured} but the actual target is ${actual}. Calculate the percent error in the report!`,
      distractors: [
        `${roundTo(pctError + 5, 1)}%`,
        `${roundTo(pctError - 2, 1)}%`,
        `${roundTo((actualError / measured) * 100, 1)}%`,
      ],
    };
  },
});
