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

function simplifyFraction(num: number, den: number): string {
  if (den === 0) throw new Error('Division by zero');
  const g = gcd(Math.abs(num), Math.abs(den));
  const p = num / g;
  const q = den / g;
  return q === 1 ? String(p) : `${p}/${q}`;
}

function roundTo(n: number, places: number): number {
  const factor = Math.pow(10, places);
  return Math.round(n * factor) / factor;
}

// ---------------------------------------------------------------------------
// 6-1: Ratios and Rates
// ---------------------------------------------------------------------------

registerTemplate({
  topicId: '6-1',
  generate(level: number): Problem {
    const scenarios = [
      {
        build: () => {
          const agents = randInt(2, level * 4 + 4);
          const gadgets = agents * randInt(2, level + 3);
          const ratio = simplifyFraction(gadgets, agents);
          return {
            question: `An agency has ${gadgets} gadgets for ${agents} agents. Write the ratio of gadgets to agents in simplest form.`,
            correctAnswer: ratio,
            steps: [
              { explanation: 'Write the ratio as a fraction.', expression: `${gadgets}/${agents}` },
              { explanation: `Simplify by dividing by GCD(${gadgets}, ${agents}) = ${gcd(gadgets, agents)}.`, expression: `= ${ratio}` },
            ],
            hint: `Write the ratio as a fraction and simplify by dividing by the GCD.`,
            missionBrief: `${gadgets} gadgets, ${agents} agents. Write the gadget-to-agent ratio in simplest form!`,
          };
        },
      },
      {
        build: () => {
          const miles = randInt(60, level * 50 + 100);
          const hours = randInt(1, level + 2);
          return {
            question: `A spy car travels ${miles} miles in ${hours} hour${hours > 1 ? 's' : ''}. What is the rate in miles per hour?`,
            correctAnswer: String(roundTo(miles / hours, 1)),
            steps: [
              { explanation: 'Write distance as a fraction over time.', expression: `${miles} miles / ${hours} hr` },
              { explanation: 'Simplify to find rate.', expression: `= ${roundTo(miles / hours, 1)} mph` },
            ],
            hint: 'Rate = distance ÷ time.',
            missionBrief: `Pursuit vehicle clocked at ${miles} miles in ${hours} hr. What is the speed?`,
          };
        },
      },
    ];

    const scenario = pick(scenarios).build();
    return {
      question: scenario.question,
      correctAnswer: scenario.correctAnswer,
      steps: scenario.steps,
      hint: scenario.hint,
      missionBrief: scenario.missionBrief,
      distractors: [
        String(Number(scenario.correctAnswer) + 1),
        String(Number(scenario.correctAnswer) - 1),
        String(Number(scenario.correctAnswer) * 2),
      ],
    };
  },
});

// ---------------------------------------------------------------------------
// 6-2: Unit Rates
// ---------------------------------------------------------------------------

registerTemplate({
  topicId: '6-2',
  generate(level: number): Problem {
    const scenarios = [
      {
        build: () => {
          const items = randInt(3, level * 4 + 4);
          const totalCost = items * randInt(2, level * 3 + 5);
          const unitCost = roundTo(totalCost / items, 2);
          return {
            question: `${items} encrypted drives cost $${totalCost}. What is the cost per drive?`,
            answer: `$${unitCost}`,
            numericAnswer: String(unitCost),
            steps: [
              { explanation: 'Divide total cost by number of items.', expression: `$${totalCost} ÷ ${items}` },
              { explanation: 'Calculate the unit rate.', expression: `= $${unitCost} per drive` },
            ],
            hint: 'Unit rate = total ÷ quantity.',
            missionBrief: `Equipment cost: $${totalCost} for ${items} drives. Find the per-unit cost!`,
          };
        },
      },
      {
        build: () => {
          const words = randInt(50, level * 100 + 100);
          const minutes = randInt(2, level + 3);
          const rate = roundTo(words / minutes, 1);
          return {
            question: `An agent types ${words} words in ${minutes} minutes. What is the typing rate in words per minute?`,
            answer: String(rate),
            numericAnswer: String(rate),
            steps: [
              { explanation: 'Divide total words by total time.', expression: `${words} ÷ ${minutes}` },
              { explanation: 'Calculate words per minute.', expression: `= ${rate} words/min` },
            ],
            hint: 'Words per minute = total words ÷ total minutes.',
            missionBrief: `Agent's report: ${words} words in ${minutes} minutes. What is the words-per-minute rate?`,
          };
        },
      },
    ];

    const scenario = pick(scenarios).build();
    return {
      question: scenario.question,
      correctAnswer: scenario.numericAnswer,
      steps: scenario.steps,
      hint: scenario.hint,
      missionBrief: scenario.missionBrief,
      distractors: [
        String(roundTo(Number(scenario.numericAnswer) + 1, 1)),
        String(roundTo(Number(scenario.numericAnswer) * 2, 1)),
        String(roundTo(Number(scenario.numericAnswer) - 1, 1)),
      ],
    };
  },
});

// ---------------------------------------------------------------------------
// 6-3: Solving Proportions (Cross-Multiply)
// ---------------------------------------------------------------------------

registerTemplate({
  topicId: '6-3',
  generate(level: number): Problem {
    const range = level * 5 + 5;
    // Build: a/b = c/x  →  x = bc/a
    const a = randInt(2, range);
    const b = randInt(2, range);
    const multiplier = randInt(2, level + 3);
    const c = a * multiplier;
    const x = b * multiplier; // so a/b = c/x holds

    return {
      question: `Solve the proportion: ${a}/${b} = ${c}/x`,
      correctAnswer: String(x),
      steps: [
        {
          explanation: 'Cross-multiply: multiply the means and the extremes.',
          expression: `${a} × x = ${b} × ${c}`,
        },
        {
          explanation: 'Simplify the right side.',
          expression: `${a}x = ${b * c}`,
        },
        {
          explanation: `Divide both sides by ${a}.`,
          expression: `x = ${b * c} ÷ ${a} = ${x}`,
        },
      ],
      hint: `Cross-multiply: ${a} × x = ${b} × ${c}, then solve for x.`,
      missionBrief: `Transmission ratio ${a}/${b} = ${c}/x. Solve for x to calibrate the signal!`,
      distractors: [
        String(x + a),
        String(x - b),
        String(Math.round((a * c) / b)),
      ],
    };
  },
});

// ---------------------------------------------------------------------------
// 6-4: Scale Drawings
// ---------------------------------------------------------------------------

registerTemplate({
  topicId: '6-4',
  generate(level: number): Problem {
    const scales = [
      { ratio: '1:10', factor: 10 },
      { ratio: '1:50', factor: 50 },
      { ratio: '1:100', factor: 100 },
      { ratio: '2:1', factor: 0.5 },
      { ratio: `1:${level * 10}`, factor: level * 10 },
    ];
    const scale = pick(scales);
    const drawingMeasure = randInt(2, level * 5 + 5);
    const actualMeasure = drawingMeasure * scale.factor;

    if (Math.random() < 0.5) {
      // Given drawing measurement, find actual
      return {
        question: `A map uses the scale ${scale.ratio}. If a distance on the map is ${drawingMeasure} cm, what is the actual distance?`,
        correctAnswer: String(actualMeasure),
        steps: [
          {
            explanation: `Set up a proportion using the scale ${scale.ratio}.`,
            expression: `1 / ${scale.factor} = ${drawingMeasure} / x`,
          },
          {
            explanation: 'Cross-multiply and solve.',
            expression: `x = ${drawingMeasure} × ${scale.factor} = ${actualMeasure}`,
          },
        ],
        hint: `Scale ${scale.ratio} means 1 unit on the map = ${scale.factor} units in reality.`,
        missionBrief: `HQ blueprint uses scale ${scale.ratio}. A corridor is ${drawingMeasure} cm on the map. Find the real length!`,
        distractors: [
          String(actualMeasure + scale.factor),
          String(actualMeasure - scale.factor),
          String(drawingMeasure / scale.factor),
        ],
      };
    } else {
      // Given actual measurement, find drawing measurement
      return {
        question: `A blueprint uses the scale ${scale.ratio}. The actual room is ${actualMeasure} cm long. How long is it on the blueprint?`,
        correctAnswer: String(drawingMeasure),
        steps: [
          {
            explanation: `Use the scale: actual length ÷ scale factor = drawing length.`,
            expression: `${actualMeasure} ÷ ${scale.factor} = ${drawingMeasure}`,
          },
        ],
        hint: `Drawing measurement = actual measurement ÷ scale factor (${scale.factor}).`,
        missionBrief: `The real target room is ${actualMeasure} cm. Find its size on the scale-${scale.ratio} blueprint!`,
        distractors: [
          String(drawingMeasure + 1),
          String(drawingMeasure - 1),
          String(actualMeasure * scale.factor),
        ],
      };
    }
  },
});

// ---------------------------------------------------------------------------
// 6-5: Similar Figures
// ---------------------------------------------------------------------------

registerTemplate({
  topicId: '6-5',
  generate(level: number): Problem {
    const range = level * 4 + 4;
    // Two similar rectangles: sides a, b  and  ka, x (solve for x)
    const a = randInt(2, range);
    const b = randInt(2, range);
    const k = randInt(2, level + 2);
    const ka = a * k;
    const x = b * k; // corresponding side

    return {
      question: `Two similar figures have corresponding sides. The first figure has sides ${a} and ${b}. The second figure has a side of ${ka} corresponding to the first figure's side of ${a}. Find the missing side of the second figure.`,
      correctAnswer: String(x),
      steps: [
        {
          explanation: 'Find the scale factor by dividing corresponding sides.',
          expression: `Scale factor = ${ka} ÷ ${a} = ${k}`,
        },
        {
          explanation: 'Multiply the corresponding side of the first figure by the scale factor.',
          expression: `${b} × ${k} = ${x}`,
        },
      ],
      hint: `Find the scale factor: ${ka} ÷ ${a} = ${k}. Then multiply the other side by ${k}.`,
      missionBrief: `Two surveillance targets are similar figures. Side ${a} maps to ${ka}. Find the side corresponding to ${b}!`,
      distractors: [
        String(x + k),
        String(x - k),
        String(b + ka - a),
      ],
    };
  },
});
