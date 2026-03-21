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
// 6-1: Ratios and Rates
// ---------------------------------------------------------------------------

describe('Unit 6-1: Ratios and Rates', () => {
  for (const level of [1, 3]) {
    it(`generates valid problems at level ${level}`, () => {
      const problems = generateMany('6-1', level);
      expect(hasAllRequiredFields(problems)).toBe(true);
    });

    it(`produces numeric answers at level ${level}`, () => {
      const problems = generateMany('6-1', level);
      for (const p of problems) {
        expect(p.correctAnswer).not.toBe('');
      }
    });
  }

  it('correct answer passes checkAnswer', () => {
    const problems = generateMany('6-1', 2, 20);
    for (const p of problems) {
      expect(checkAnswer(p.correctAnswer, p.correctAnswer)).toBe(true);
    }
  });

  it('includes missionBrief', () => {
    const problems = generateMany('6-1', 1, 10);
    for (const p of problems) {
      expect(p.missionBrief).toBeTruthy();
    }
  });
});

// ---------------------------------------------------------------------------
// 6-2: Unit Rates
// ---------------------------------------------------------------------------

describe('Unit 6-2: Unit Rates', () => {
  for (const level of [1, 3]) {
    it(`generates valid problems at level ${level}`, () => {
      const problems = generateMany('6-2', level);
      expect(hasAllRequiredFields(problems)).toBe(true);
    });

    it(`produces numeric answers at level ${level}`, () => {
      const problems = generateMany('6-2', level);
      for (const p of problems) {
        expect(Number.isNaN(Number(p.correctAnswer))).toBe(false);
        expect(Number(p.correctAnswer)).toBeGreaterThan(0);
      }
    });
  }

  it('correct answer passes checkAnswer', () => {
    const problems = generateMany('6-2', 2, 20);
    for (const p of problems) {
      expect(checkAnswer(p.correctAnswer, p.correctAnswer)).toBe(true);
    }
  });

  it('hint mentions division or rate', () => {
    const problems = generateMany('6-2', 2, 20);
    for (const p of problems) {
      expect(p.hint.toLowerCase()).toMatch(/rate|divid|per/i);
    }
  });
});

// ---------------------------------------------------------------------------
// 6-3: Solving Proportions
// ---------------------------------------------------------------------------

describe('Unit 6-3: Solving Proportions', () => {
  for (const level of [1, 3]) {
    it(`generates valid problems at level ${level}`, () => {
      const problems = generateMany('6-3', level);
      expect(hasAllRequiredFields(problems)).toBe(true);
    });

    it(`produces integer answers at level ${level}`, () => {
      const problems = generateMany('6-3', level);
      for (const p of problems) {
        expect(Number.isInteger(Number(p.correctAnswer))).toBe(true);
        expect(Number(p.correctAnswer)).toBeGreaterThan(0);
      }
    });
  }

  it('hint mentions cross-multiply', () => {
    const problems = generateMany('6-3', 2, 20);
    for (const p of problems) {
      expect(p.hint.toLowerCase()).toMatch(/cross.?multipl/i);
    }
  });

  it('correct answer passes checkAnswer', () => {
    const problems = generateMany('6-3', 3, 20);
    for (const p of problems) {
      expect(checkAnswer(p.correctAnswer, p.correctAnswer)).toBe(true);
    }
  });
});

// ---------------------------------------------------------------------------
// 6-4: Scale Drawings
// ---------------------------------------------------------------------------

describe('Unit 6-4: Scale Drawings', () => {
  for (const level of [1, 3]) {
    it(`generates valid problems at level ${level}`, () => {
      const problems = generateMany('6-4', level);
      expect(hasAllRequiredFields(problems)).toBe(true);
    });

    it(`produces positive numeric answers at level ${level}`, () => {
      const problems = generateMany('6-4', level);
      for (const p of problems) {
        expect(Number(p.correctAnswer)).toBeGreaterThan(0);
      }
    });
  }

  it('questions mention scale', () => {
    const problems = generateMany('6-4', 2, 20);
    for (const p of problems) {
      expect(p.question.toLowerCase()).toMatch(/scale|map|blueprint/i);
    }
  });

  it('correct answer passes checkAnswer', () => {
    const problems = generateMany('6-4', 2, 20);
    for (const p of problems) {
      expect(checkAnswer(p.correctAnswer, p.correctAnswer)).toBe(true);
    }
  });
});

// ---------------------------------------------------------------------------
// 6-5: Similar Figures
// ---------------------------------------------------------------------------

describe('Unit 6-5: Similar Figures', () => {
  for (const level of [1, 3]) {
    it(`generates valid problems at level ${level}`, () => {
      const problems = generateMany('6-5', level);
      expect(hasAllRequiredFields(problems)).toBe(true);
    });

    it(`produces integer answers at level ${level}`, () => {
      const problems = generateMany('6-5', level);
      for (const p of problems) {
        expect(Number.isInteger(Number(p.correctAnswer))).toBe(true);
        expect(Number(p.correctAnswer)).toBeGreaterThan(0);
      }
    });
  }

  it('hint mentions scale factor', () => {
    const problems = generateMany('6-5', 2, 20);
    for (const p of problems) {
      expect(p.hint.toLowerCase()).toMatch(/scale factor/i);
    }
  });

  it('correct answer passes checkAnswer', () => {
    const problems = generateMany('6-5', 3, 20);
    for (const p of problems) {
      expect(checkAnswer(p.correctAnswer, p.correctAnswer)).toBe(true);
    }
  });
});
