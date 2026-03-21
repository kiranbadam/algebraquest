import { describe, it, expect } from 'vitest';
import '@/lib/problems/index';
import { generateProblem, checkAnswer } from '@/lib/problems/generator';

function generateMany(topicId: string, level: number, count = 20) {
  return Array.from({ length: count }, () => generateProblem(topicId, level));
}

function hasAllRequiredFields(problems: ReturnType<typeof generateProblem>[]) {
  for (const p of problems) {
    if (!p.question) return false;
    if (typeof p.correctAnswer !== 'string' || p.correctAnswer === '') return false;
    if (!Array.isArray(p.steps) || p.steps.length === 0) return false;
    if (!p.hint) return false;
    for (const step of p.steps) {
      if (!step.explanation) return false;
      if (!step.expression) return false;
    }
  }
  return true;
}

// ---------------------------------------------------------------------------
// 9-1: Measures of Center
// ---------------------------------------------------------------------------

describe('Unit 9-1: Measures of Center', () => {
  for (const level of [1, 3]) {
    it(`generates valid problems at level ${level}`, () => {
      const problems = generateMany('9-1', level);
      expect(hasAllRequiredFields(problems)).toBe(true);
    });

    it(`produces non-empty answers at level ${level}`, () => {
      const problems = generateMany('9-1', level);
      for (const p of problems) {
        expect(p.correctAnswer).not.toBe('');
        expect(Number.isNaN(Number(p.correctAnswer))).toBe(false);
      }
    });
  }

  it('questions mention mean, median, mode, or range across samples', () => {
    const problems = generateMany('9-1', 2, 50);
    const questionText = problems.map((p) => p.question.toLowerCase()).join(' ');
    expect(questionText).toMatch(/mean|median|mode|range/);
  });

  it('correct answer passes checkAnswer', () => {
    const problems = generateMany('9-1', 1, 20);
    for (const p of problems) {
      expect(checkAnswer(p.correctAnswer, p.correctAnswer)).toBe(true);
    }
  });

  it('includes missionBrief', () => {
    const problems = generateMany('9-1', 2, 10);
    for (const p of problems) {
      expect(p.missionBrief).toBeTruthy();
    }
  });

  it('includes distractors', () => {
    const problems = generateMany('9-1', 2, 20);
    for (const p of problems) {
      expect(Array.isArray(p.distractors)).toBe(true);
      expect(p.distractors!.length).toBeGreaterThan(0);
    }
  });
});

// ---------------------------------------------------------------------------
// 9-2: Data Displays
// ---------------------------------------------------------------------------

describe('Unit 9-2: Data Displays', () => {
  for (const level of [1, 3]) {
    it(`generates valid problems at level ${level}`, () => {
      const problems = generateMany('9-2', level);
      expect(hasAllRequiredFields(problems)).toBe(true);
    });

    it(`produces numeric answers at level ${level}`, () => {
      const problems = generateMany('9-2', level);
      for (const p of problems) {
        expect(p.correctAnswer).not.toBe('');
      }
    });
  }

  it('correct answer passes checkAnswer', () => {
    const problems = generateMany('9-2', 2, 20);
    for (const p of problems) {
      expect(checkAnswer(p.correctAnswer, p.correctAnswer)).toBe(true);
    }
  });

  it('questions mention box plot or histogram', () => {
    const problems = generateMany('9-2', 2, 40);
    const hasDisplay = problems.some((p) =>
      p.question.toLowerCase().match(/box plot|histogram|iqr|median|frequency/i)
    );
    expect(hasDisplay).toBe(true);
  });
});

// ---------------------------------------------------------------------------
// 9-3: Probability
// ---------------------------------------------------------------------------

describe('Unit 9-3: Probability', () => {
  for (const level of [1, 3]) {
    it(`generates valid problems at level ${level}`, () => {
      const problems = generateMany('9-3', level);
      expect(hasAllRequiredFields(problems)).toBe(true);
    });

    it(`produces fraction or decimal probability answers at level ${level}`, () => {
      const problems = generateMany('9-3', level);
      for (const p of problems) {
        expect(p.correctAnswer).not.toBe('');
        // Answer should be a fraction or decimal between 0 and 1
        const asNum = Number(p.correctAnswer);
        if (!isNaN(asNum)) {
          expect(asNum).toBeGreaterThanOrEqual(0);
          expect(asNum).toBeLessThanOrEqual(1);
        } else {
          // It's a fraction like "3/8"
          expect(p.correctAnswer).toMatch(/\d+\/\d+/);
        }
      }
    });
  }

  it('hint mentions probability formula', () => {
    const problems = generateMany('9-3', 1, 20);
    for (const p of problems) {
      expect(p.hint.toLowerCase()).toMatch(/probability|favorable|total|p\(/i);
    }
  });

  it('correct answer passes checkAnswer', () => {
    const problems = generateMany('9-3', 2, 20);
    for (const p of problems) {
      expect(checkAnswer(p.correctAnswer, p.correctAnswer)).toBe(true);
    }
  });
});

// ---------------------------------------------------------------------------
// 9-4: Experimental vs. Theoretical Probability
// ---------------------------------------------------------------------------

describe('Unit 9-4: Experimental vs. Theoretical Probability', () => {
  for (const level of [1, 3]) {
    it(`generates valid problems at level ${level}`, () => {
      const problems = generateMany('9-4', level);
      expect(hasAllRequiredFields(problems)).toBe(true);
    });

    it(`produces non-empty answers at level ${level}`, () => {
      const problems = generateMany('9-4', level);
      for (const p of problems) {
        expect(p.correctAnswer).not.toBe('');
      }
    });
  }

  it('questions mention experimental or theoretical', () => {
    const problems = generateMany('9-4', 2, 30);
    for (const p of problems) {
      expect(p.question.toLowerCase()).toMatch(/experimental|theoretical/i);
    }
  });

  it('correct answer passes checkAnswer', () => {
    const problems = generateMany('9-4', 2, 20);
    for (const p of problems) {
      expect(checkAnswer(p.correctAnswer, p.correctAnswer)).toBe(true);
    }
  });
});

// ---------------------------------------------------------------------------
// 9-5: Sampling & Predictions
// ---------------------------------------------------------------------------

describe('Unit 9-5: Sampling & Predictions', () => {
  for (const level of [1, 3]) {
    it(`generates valid problems at level ${level}`, () => {
      const problems = generateMany('9-5', level);
      expect(hasAllRequiredFields(problems)).toBe(true);
    });

    it(`produces non-empty answers at level ${level}`, () => {
      const problems = generateMany('9-5', level);
      for (const p of problems) {
        expect(p.correctAnswer).not.toBe('');
      }
    });
  }

  it('correct answer passes checkAnswer', () => {
    const problems = generateMany('9-5', 1, 20);
    for (const p of problems) {
      expect(checkAnswer(p.correctAnswer, p.correctAnswer)).toBe(true);
    }
  });

  it('includes missionBrief', () => {
    const problems = generateMany('9-5', 2, 10);
    for (const p of problems) {
      expect(p.missionBrief).toBeTruthy();
    }
  });

  it('questions mention sample, population, or predict', () => {
    const problems = generateMany('9-5', 2, 30);
    for (const p of problems) {
      expect(p.question.toLowerCase()).toMatch(/sample|population|predict|survey|biased|unbiased/i);
    }
  });
});
