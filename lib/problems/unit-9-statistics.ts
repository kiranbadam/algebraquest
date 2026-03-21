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

function median(sorted: number[]): number {
  const n = sorted.length;
  if (n % 2 === 1) return sorted[Math.floor(n / 2)];
  return (sorted[Math.floor(n / 2) - 1] + sorted[Math.floor(n / 2)]) / 2;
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

// ---------------------------------------------------------------------------
// 9-1: Measures of Center (Mean, Median, Mode, Range)
// ---------------------------------------------------------------------------

registerTemplate({
  topicId: '9-1',
  generate(level: number): Problem {
    const count = level <= 2 ? 5 : level <= 4 ? 7 : 9;
    const max = level * 10 + 10;
    const data = Array.from({ length: count }, () => randInt(1, max));
    // Add a duplicate for mode to always exist
    data[count - 1] = data[0];
    const sorted = [...data].sort((a, b) => a - b);

    const type = pick(['mean', 'median', 'mode', 'range'] as const);

    if (type === 'mean') {
      const sum = data.reduce((a, b) => a + b, 0);
      const mean = roundTo(sum / count, 2);

      return {
        question: `Find the mean of: ${data.join(', ')}`,
        correctAnswer: String(mean),
        steps: [
          {
            explanation: 'Add all values together.',
            expression: `${data.join(' + ')} = ${sum}`,
          },
          {
            explanation: `Divide by the number of values (${count}).`,
            expression: `${sum} ÷ ${count} = ${mean}`,
          },
        ],
        hint: `Mean = sum ÷ count = ${sum} ÷ ${count}.`,
        missionBrief: `Agent scores: ${data.join(', ')}. Calculate the mean score for the mission report!`,
        distractors: [
          String(roundTo(mean + 1, 2)),
          String(roundTo(mean - 1, 2)),
          String(sorted[Math.floor(count / 2)]),
        ],
      };
    } else if (type === 'median') {
      const med = median(sorted);

      return {
        question: `Find the median of: ${data.join(', ')}`,
        correctAnswer: String(med),
        steps: [
          {
            explanation: 'Sort the values from least to greatest.',
            expression: sorted.join(', '),
          },
          {
            explanation: count % 2 === 1
              ? `Find the middle value (position ${Math.floor(count / 2) + 1}).`
              : `Average the two middle values (positions ${count / 2} and ${count / 2 + 1}).`,
            expression: count % 2 === 1
              ? `Median = ${sorted[Math.floor(count / 2)]}`
              : `Median = (${sorted[count / 2 - 1]} + ${sorted[count / 2]}) ÷ 2 = ${med}`,
          },
        ],
        hint: 'Sort the data, then find the middle value.',
        missionBrief: `Sensor data: ${data.join(', ')}. Find the median reading!`,
        distractors: [
          String(roundTo(med + 1, 1)),
          String(roundTo(med - 1, 1)),
          String(roundTo(data.reduce((a, b) => a + b, 0) / count, 2)),
        ],
      };
    } else if (type === 'mode') {
      // The mode is data[0] since we duplicated it
      const mode = data[0];

      return {
        question: `Find the mode of: ${data.join(', ')}`,
        correctAnswer: String(mode),
        steps: [
          {
            explanation: 'The mode is the value that appears most often.',
            expression: `${mode} appears ${data.filter((x) => x === mode).length} times.`,
          },
          {
            explanation: 'All other values appear fewer times.',
            expression: `Mode = ${mode}`,
          },
        ],
        hint: 'The mode is the most frequently occurring value.',
        missionBrief: `Frequency analysis on ${data.join(', ')}. Find the most common value!`,
        distractors: [
          String(sorted[Math.floor(count / 2)]),
          String(roundTo(data.reduce((a, b) => a + b, 0) / count, 1)),
          String(sorted[sorted.length - 1]),
        ],
      };
    } else {
      const range = sorted[sorted.length - 1] - sorted[0];

      return {
        question: `Find the range of: ${data.join(', ')}`,
        correctAnswer: String(range),
        steps: [
          {
            explanation: 'Identify the maximum and minimum values.',
            expression: `Max = ${sorted[sorted.length - 1]}, Min = ${sorted[0]}`,
          },
          {
            explanation: 'Subtract: Range = max − min.',
            expression: `Range = ${sorted[sorted.length - 1]} - ${sorted[0]} = ${range}`,
          },
        ],
        hint: 'Range = maximum value − minimum value.',
        missionBrief: `Signal variance check: ${data.join(', ')}. Find the range!`,
        distractors: [
          String(range + 1),
          String(range - 1),
          String(sorted[sorted.length - 1] + sorted[0]),
        ],
      };
    }
  },
});

// ---------------------------------------------------------------------------
// 9-2: Data Displays (Histograms and Box Plots)
// ---------------------------------------------------------------------------

registerTemplate({
  topicId: '9-2',
  generate(level: number): Problem {
    const type = pick(['boxplot', 'histogram'] as const);

    if (type === 'boxplot') {
      const min = randInt(10, 30);
      const q1 = min + randInt(5, 15);
      const med = q1 + randInt(5, 15);
      const q3 = med + randInt(5, 15);
      const max = q3 + randInt(5, 15);
      const iqr = q3 - q1;

      const question = pick(['iqr', 'range', 'median'] as const);

      if (question === 'iqr') {
        return {
          question: `A box plot shows: Min=${min}, Q1=${q1}, Median=${med}, Q3=${q3}, Max=${max}. What is the Interquartile Range (IQR)?`,
          correctAnswer: String(iqr),
          steps: [
            { explanation: 'IQR = Q3 − Q1.', expression: `IQR = ${q3} - ${q1} = ${iqr}` },
          ],
          hint: `IQR = Q3 − Q1 = ${q3} − ${q1}.`,
          missionBrief: `Box plot: Min=${min}, Q1=${q1}, Med=${med}, Q3=${q3}, Max=${max}. Find the IQR!`,
          distractors: [String(iqr + 5), String(max - min), String(iqr - 5)],
        };
      } else if (question === 'range') {
        const range = max - min;
        return {
          question: `A box plot shows: Min=${min}, Q1=${q1}, Median=${med}, Q3=${q3}, Max=${max}. What is the range?`,
          correctAnswer: String(range),
          steps: [
            { explanation: 'Range = Max − Min.', expression: `Range = ${max} - ${min} = ${range}` },
          ],
          hint: `Range = Max − Min = ${max} − ${min}.`,
          missionBrief: `Data spread: Min=${min} to Max=${max}. What is the range?`,
          distractors: [String(range + 5), String(iqr), String(range - 5)],
        };
      } else {
        return {
          question: `A box plot shows: Min=${min}, Q1=${q1}, Median=${med}, Q3=${q3}, Max=${max}. What is the median?`,
          correctAnswer: String(med),
          steps: [
            { explanation: 'The median is the middle line of the box plot (the line inside the box).', expression: `Median = ${med}` },
          ],
          hint: 'The median is the vertical line drawn inside the box of a box plot.',
          missionBrief: `Box plot: Min=${min}, Q1=${q1}, Med=?, Q3=${q3}, Max=${max}. Find the median!`,
          distractors: [String(q1), String(q3), String(Math.round((min + max) / 2))],
        };
      }
    } else {
      // Histogram question: reading frequency counts
      const intervals = level <= 2 ? 3 : level <= 4 ? 4 : 5;
      const counts = Array.from({ length: intervals }, () => randInt(2, level * 4 + 5));
      const total = counts.reduce((a, b) => a + b, 0);
      const width = 10;

      const labelStart = 0;
      const barLabels = counts.map((c, i) => `${labelStart + i * width}-${labelStart + (i + 1) * width}: ${c}`).join(', ');

      return {
        question: `A histogram shows these frequencies: ${barLabels}. How many total data values are there?`,
        correctAnswer: String(total),
        steps: [
          {
            explanation: 'Add up the frequencies from each bar.',
            expression: counts.join(' + ') + ` = ${total}`,
          },
        ],
        hint: 'The total count equals the sum of all bar heights (frequencies).',
        missionBrief: `Surveillance histogram: ${barLabels}. Count the total number of data points!`,
        distractors: [String(total + 5), String(total - 5), String(Math.max(...counts))],
      };
    }
  },
});

// ---------------------------------------------------------------------------
// 9-3: Probability (Simple and Compound Events)
// ---------------------------------------------------------------------------

registerTemplate({
  topicId: '9-3',
  generate(level: number): Problem {
    if (level <= 2) {
      // Simple probability
      const total = pick([6, 8, 10, 12, 20]);
      const favorable = randInt(1, total - 1);
      const answer = simplifyFraction(favorable, total);

      return {
        question: `A spinner has ${total} equal sections. ${favorable} section${favorable > 1 ? 's are' : ' is'} colored red. What is the probability of landing on red?`,
        correctAnswer: answer,
        steps: [
          {
            explanation: 'Probability = favorable outcomes ÷ total outcomes.',
            expression: `P(red) = ${favorable}/${total}`,
          },
          {
            explanation: 'Simplify the fraction.',
            expression: `= ${answer}`,
          },
        ],
        hint: `P(event) = (favorable outcomes) / (total outcomes) = ${favorable}/${total}.`,
        missionBrief: `Sector selection: ${total} zones, ${favorable} safe. What is the probability of choosing a safe zone?`,
        distractors: [
          simplifyFraction(total - favorable, total),
          simplifyFraction(favorable + 1, total),
          simplifyFraction(favorable, total + 2),
        ],
      };
    } else if (level <= 4) {
      // Compound independent events
      const total1 = 6; // die
      const fav1 = randInt(1, 3);
      const total2 = pick([2, 4, 10]); // coin/spinner
      const fav2 = 1;
      const num = fav1 * fav2;
      const den = total1 * total2;
      const answer = simplifyFraction(num, den);

      return {
        question: `A die (1-6) is rolled and a coin is flipped. What is the probability of rolling ${fav1} or fewer AND flipping heads?`,
        correctAnswer: answer,
        steps: [
          {
            explanation: `P(roll ≤ ${fav1}) = ${fav1}/6. P(heads) = 1/2.`,
            expression: `P(roll ≤ ${fav1}) = ${fav1}/${total1},  P(heads) = ${fav2}/${total2}`,
          },
          {
            explanation: 'For independent events, multiply the probabilities.',
            expression: `P(both) = ${fav1}/${total1} × ${fav2}/${total2} = ${num}/${den} = ${answer}`,
          },
        ],
        hint: 'For independent events: P(A and B) = P(A) × P(B).',
        missionBrief: `Double security: die and coin. Find the compound probability!`,
        distractors: [
          simplifyFraction(fav1 + fav2, total1 + total2),
          simplifyFraction(num + 1, den),
          simplifyFraction(fav1, total1),
        ],
      };
    } else {
      // Complementary probability
      const total = pick([10, 20, 50, 100]);
      const favorable = randInt(1, total - 1);
      const complementFav = total - favorable;
      const answer = simplifyFraction(complementFav, total);

      return {
        question: `A bag has ${total} tokens. ${favorable} are marked "compromised." What is the probability of NOT drawing a compromised token?`,
        correctAnswer: answer,
        steps: [
          {
            explanation: 'P(event) + P(complement) = 1.',
            expression: `P(compromised) = ${favorable}/${total}`,
          },
          {
            explanation: 'P(not compromised) = 1 - P(compromised).',
            expression: `1 - ${favorable}/${total} = ${complementFav}/${total} = ${answer}`,
          },
        ],
        hint: `P(not A) = 1 - P(A). P(compromised) = ${favorable}/${total}.`,
        missionBrief: `${total} tokens in bag, ${favorable} are compromised. Find P(safe token)!`,
        distractors: [
          simplifyFraction(favorable, total),
          simplifyFraction(complementFav + 1, total),
          simplifyFraction(complementFav - 1, total),
        ],
      };
    }
  },
});

// ---------------------------------------------------------------------------
// 9-4: Experimental vs. Theoretical Probability
// ---------------------------------------------------------------------------

registerTemplate({
  topicId: '9-4',
  generate(level: number): Problem {
    const type = pick(['compare', 'experimental', 'theoretical'] as const);

    if (type === 'theoretical') {
      const total = pick([2, 4, 6, 8, 10]);
      const favorable = randInt(1, total - 1);
      const answer = simplifyFraction(favorable, total);

      return {
        question: `A fair spinner has ${total} equal sections, ${favorable} of which are blue. What is the THEORETICAL probability of landing on blue?`,
        correctAnswer: answer,
        steps: [
          {
            explanation: 'Theoretical probability uses the properties of the object (equally likely outcomes).',
            expression: `P(blue) = favorable outcomes / total outcomes`,
          },
          {
            explanation: 'Substitute values.',
            expression: `P(blue) = ${favorable}/${total} = ${answer}`,
          },
        ],
        hint: 'Theoretical probability = (favorable) / (total possible outcomes).',
        missionBrief: `Fair spinner: ${total} sections, ${favorable} blue. What is the theoretical probability?`,
        distractors: [
          simplifyFraction(total - favorable, total),
          simplifyFraction(favorable + 1, total),
          simplifyFraction(1, total),
        ],
      };
    } else if (type === 'experimental') {
      const trials = randInt(20, level * 30 + 30);
      const successes = randInt(1, trials - 1);
      const answer = simplifyFraction(successes, trials);

      return {
        question: `An experiment was run ${trials} times. The target outcome occurred ${successes} times. What is the EXPERIMENTAL probability?`,
        correctAnswer: answer,
        steps: [
          {
            explanation: 'Experimental probability = (number of successes) / (number of trials).',
            expression: `P(experimental) = ${successes}/${trials}`,
          },
          {
            explanation: 'Simplify the fraction.',
            expression: `= ${answer}`,
          },
        ],
        hint: 'Experimental probability = successes ÷ total trials.',
        missionBrief: `Field test: ${successes} successes in ${trials} trials. Calculate the experimental probability!`,
        distractors: [
          simplifyFraction(trials - successes, trials),
          simplifyFraction(successes + 1, trials),
          simplifyFraction(successes, trials + 5),
        ],
      };
    } else {
      // Compare: which is larger / closer to actual
      const theoretical = pick([1, 2, 3, 4]);
      const theoreticalDen = pick([4, 6, 8, 10]);
      const theoreticalVal = theoretical / theoreticalDen;
      const trials = randInt(20, 50);
      const experimentalSuccesses = Math.round(theoreticalVal * trials) + pick([-2, -1, 1, 2]);
      const clampedSuccesses = Math.max(1, Math.min(trials - 1, experimentalSuccesses));
      const experimentalVal = clampedSuccesses / trials;
      const difference = roundTo(Math.abs(theoreticalVal - experimentalVal), 4);

      return {
        question: `The theoretical probability is ${simplifyFraction(theoretical, theoreticalDen)}. In ${trials} trials, the event occurred ${clampedSuccesses} times. How close is the experimental probability to the theoretical probability? (Give the absolute difference as a decimal rounded to 4 places.)`,
        correctAnswer: String(difference),
        steps: [
          {
            explanation: 'Calculate the experimental probability.',
            expression: `P(exp) = ${clampedSuccesses}/${trials} ≈ ${roundTo(experimentalVal, 4)}`,
          },
          {
            explanation: 'Calculate the theoretical probability as a decimal.',
            expression: `P(theory) = ${theoretical}/${theoreticalDen} ≈ ${roundTo(theoreticalVal, 4)}`,
          },
          {
            explanation: 'Find the absolute difference.',
            expression: `|${roundTo(experimentalVal, 4)} - ${roundTo(theoreticalVal, 4)}| = ${difference}`,
          },
        ],
        hint: 'Compute both probabilities as decimals, then subtract and take the absolute value.',
        missionBrief: `Theory predicts ${simplifyFraction(theoretical, theoreticalDen)}; field got ${clampedSuccesses}/${trials}. How close are they?`,
        distractors: [
          String(roundTo(difference + 0.01, 4)),
          String(roundTo(difference - 0.01, 4)),
          String(roundTo(experimentalVal, 4)),
        ],
      };
    }
  },
});

// ---------------------------------------------------------------------------
// 9-5: Sampling & Predictions
// ---------------------------------------------------------------------------

registerTemplate({
  topicId: '9-5',
  generate(level: number): Problem {
    const type = pick(['predict', 'sampleSize', 'biased'] as const);

    if (type === 'predict' || level <= 2) {
      // Use sample proportion to predict for larger population
      const sampleSize = randInt(20, level * 50 + 50);
      const sampleFavorable = randInt(2, sampleSize - 2);
      const population = sampleSize * randInt(level + 2, level * 5 + 10);
      const prediction = Math.round((sampleFavorable / sampleSize) * population);

      return {
        question: `In a sample of ${sampleSize} agents, ${sampleFavorable} prefer field missions. If the agency has ${population} agents total, predict how many prefer field missions.`,
        correctAnswer: String(prediction),
        steps: [
          {
            explanation: 'Find the sample proportion.',
            expression: `${sampleFavorable}/${sampleSize} = ${roundTo(sampleFavorable / sampleSize, 4)}`,
          },
          {
            explanation: 'Multiply the proportion by the total population.',
            expression: `${roundTo(sampleFavorable / sampleSize, 4)} × ${population} ≈ ${prediction}`,
          },
        ],
        hint: `Proportion = ${sampleFavorable}/${sampleSize}. Multiply by ${population} to predict.`,
        missionBrief: `Survey: ${sampleFavorable}/${sampleSize} agents prefer fieldwork. Predict for ${population} total agents!`,
        distractors: [
          String(prediction + sampleSize),
          String(prediction - sampleSize),
          String(sampleFavorable * 2),
        ],
      };
    } else if (type === 'sampleSize') {
      // What sample size is needed for a given margin?
      const pct = pick([10, 20, 25, 50]);
      const population = randInt(100, level * 200 + 200);
      const expected = Math.round((pct / 100) * population);

      return {
        question: `A population of ${population} people is surveyed. ${pct}% are expected to support a new protocol. If a sample of ${expected} people is taken, is this a representative 1-in-${Math.round(population / expected)} sampling?`,
        correctAnswer: `yes`,
        steps: [
          {
            explanation: 'Check: ${pct}% of ${population} = ?',
            expression: `${pct}% × ${population} = ${expected}`,
          },
          {
            explanation: 'The sample size matches the expected proportion.',
            expression: `${expected}/${population} = ${pct}% → yes, representative`,
          },
        ],
        hint: `Check if ${expected}/${population} = ${pct}%.`,
        missionBrief: `Population: ${population}. Sample: ${expected}. Is ${pct}% proportion correctly represented?`,
        distractors: ['no', 'maybe', 'cannot determine'],
      };
    } else {
      // Biased vs. random sampling
      const samplingMethods = [
        {
          method: 'asking only agents who volunteered to participate',
          biased: true,
          reason: 'Voluntary response bias — volunteers may not represent the whole population.',
        },
        {
          method: 'randomly selecting agents from the full roster',
          biased: false,
          reason: 'Simple random sampling — every agent has an equal chance of being selected.',
        },
        {
          method: 'surveying only agents in the first department alphabetically',
          biased: true,
          reason: 'Convenience bias — the sample does not represent the whole agency.',
        },
        {
          method: 'using a computer to randomly select from all employee IDs',
          biased: false,
          reason: 'Random sampling — fair representation.',
        },
      ];

      const sample = pick(samplingMethods);
      const answer = sample.biased ? 'biased' : 'unbiased';

      return {
        question: `An agency surveys its agents by ${sample.method}. Is this sampling method biased or unbiased?`,
        correctAnswer: answer,
        steps: [
          {
            explanation: 'Evaluate whether every member of the population has an equal chance of being selected.',
            expression: sample.reason,
          },
          {
            explanation: 'Conclusion.',
            expression: `Sampling method is ${answer}.`,
          },
        ],
        hint: 'A random sample gives everyone an equal chance. If some groups are excluded or over-represented, it is biased.',
        missionBrief: `Intel gathering method: ${sample.method}. Determine if the sample is biased!`,
        distractors: [
          answer === 'biased' ? 'unbiased' : 'biased',
          'random',
          'systematic',
        ],
      };
    }
  },
});
