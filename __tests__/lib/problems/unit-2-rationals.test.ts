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
// 2-1: Fraction Operations
// ---------------------------------------------------------------------------

describe('Unit 2-1: Fraction Operations', () => {
  for (const level of [1, 3]) {
    it(`generates valid problems at level ${level}`, () => {
      const problems = generateMany('2-1', level);
      expect(hasAllRequiredFields(problems)).toBe(true);
    });

    it(`produces non-empty answers at level ${level}`, () => {
      const problems = generateMany('2-1', level);
      for (const p of problems) {
        expect(p.correctAnswer).not.toBe('');
      }
    });
  }

  it('questions contain fraction notation', () => {
    const problems = generateMany('2-1', 2, 50);
    const hasFraction = problems.every((p) => p.question.includes('/'));
    expect(hasFraction).toBe(true);
  });

  it('correct answer passes checkAnswer', () => {
    const problems = generateMany('2-1', 2, 20);
    for (const p of problems) {
      expect(checkAnswer(p.correctAnswer, p.correctAnswer)).toBe(true);
    }
  });

  it('includes missionBrief', () => {
    const problems = generateMany('2-1', 1);
    for (const p of problems) {
      expect(p.missionBrief).toBeTruthy();
    }
  });

  it('includes distractors', () => {
    const problems = generateMany('2-1', 2);
    for (const p of problems) {
      expect(Array.isArray(p.distractors)).toBe(true);
      expect(p.distractors!.length).toBeGreaterThan(0);
    }
  });
});

// ---------------------------------------------------------------------------
// 2-2: Decimal Operations
// ---------------------------------------------------------------------------

describe('Unit 2-2: Decimal Operations', () => {
  for (const level of [1, 3]) {
    it(`generates valid problems at level ${level}`, () => {
      const problems = generateMany('2-2', level);
      expect(hasAllRequiredFields(problems)).toBe(true);
    });

    it(`produces numeric answers at level ${level}`, () => {
      const problems = generateMany('2-2', level);
      for (const p of problems) {
        expect(Number.isNaN(Number(p.correctAnswer))).toBe(false);
      }
    });
  }

  it('correct answer passes checkAnswer', () => {
    const problems = generateMany('2-2', 1, 20);
    for (const p of problems) {
      expect(checkAnswer(p.correctAnswer, p.correctAnswer)).toBe(true);
    }
  });

  it('questions contain a decimal point', () => {
    const problems = generateMany('2-2', 2, 40);
    const hasDecimal = problems.some((p) => p.question.includes('.'));
    expect(hasDecimal).toBe(true);
  });
});

// ---------------------------------------------------------------------------
// 2-3: Converting Forms
// ---------------------------------------------------------------------------

describe('Unit 2-3: Converting Forms', () => {
  for (const level of [1, 3]) {
    it(`generates valid problems at level ${level}`, () => {
      const problems = generateMany('2-3', level);
      expect(hasAllRequiredFields(problems)).toBe(true);
    });

    it(`produces non-empty answers at level ${level}`, () => {
      const problems = generateMany('2-3', level);
      for (const p of problems) {
        expect(p.correctAnswer).not.toBe('');
      }
    });
  }

  it('questions mention "convert"', () => {
    const problems = generateMany('2-3', 2, 30);
    for (const p of problems) {
      expect(p.question.toLowerCase()).toMatch(/convert|order|simplify|percent/i);
    }
  });

  it('correct answer passes checkAnswer', () => {
    const problems = generateMany('2-3', 1, 20);
    for (const p of problems) {
      expect(checkAnswer(p.correctAnswer, p.correctAnswer)).toBe(true);
    }
  });
});

// ---------------------------------------------------------------------------
// 2-4: Ordering Rational Numbers
// ---------------------------------------------------------------------------

describe('Unit 2-4: Ordering Rational Numbers', () => {
  for (const level of [1, 3]) {
    it(`generates valid problems at level ${level}`, () => {
      const problems = generateMany('2-4', level);
      expect(hasAllRequiredFields(problems)).toBe(true);
    });

    it(`produces non-empty answers at level ${level}`, () => {
      const problems = generateMany('2-4', level);
      for (const p of problems) {
        expect(p.correctAnswer).not.toBe('');
      }
    });
  }

  it('correct answer contains commas (ordered list)', () => {
    const problems = generateMany('2-4', 2, 20);
    for (const p of problems) {
      expect(p.correctAnswer).toContain(',');
    }
  });

  it('correct answer passes checkAnswer', () => {
    const problems = generateMany('2-4', 1, 20);
    for (const p of problems) {
      expect(checkAnswer(p.correctAnswer, p.correctAnswer)).toBe(true);
    }
  });

  it('includes distractors', () => {
    const problems = generateMany('2-4', 2, 20);
    for (const p of problems) {
      expect(Array.isArray(p.distractors)).toBe(true);
      expect(p.distractors!.length).toBeGreaterThan(0);
    }
  });
});
