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
// 7-1: Percent of a Number
// ---------------------------------------------------------------------------

describe('Unit 7-1: Percent of a Number', () => {
  for (const level of [1, 3]) {
    it(`generates valid problems at level ${level}`, () => {
      const problems = generateMany('7-1', level);
      expect(hasAllRequiredFields(problems)).toBe(true);
    });

    it(`produces positive numeric answers at level ${level}`, () => {
      const problems = generateMany('7-1', level);
      for (const p of problems) {
        expect(Number.isNaN(Number(p.correctAnswer))).toBe(false);
        expect(Number(p.correctAnswer)).toBeGreaterThan(0);
      }
    });
  }

  it('questions contain "%" symbol', () => {
    const problems = generateMany('7-1', 2, 20);
    for (const p of problems) {
      expect(p.question).toContain('%');
    }
  });

  it('hint mentions decimal conversion', () => {
    const problems = generateMany('7-1', 2, 20);
    for (const p of problems) {
      expect(p.hint.toLowerCase()).toMatch(/decimal|convert|multipl/i);
    }
  });

  it('correct answer passes checkAnswer', () => {
    const problems = generateMany('7-1', 1, 20);
    for (const p of problems) {
      expect(checkAnswer(p.correctAnswer, p.correctAnswer)).toBe(true);
    }
  });
});

// ---------------------------------------------------------------------------
// 7-2: Percent Increase & Decrease
// ---------------------------------------------------------------------------

describe('Unit 7-2: Percent Increase & Decrease', () => {
  for (const level of [1, 3]) {
    it(`generates valid problems at level ${level}`, () => {
      const problems = generateMany('7-2', level);
      expect(hasAllRequiredFields(problems)).toBe(true);
    });

    it(`produces non-empty answers at level ${level}`, () => {
      const problems = generateMany('7-2', level);
      for (const p of problems) {
        expect(p.correctAnswer).not.toBe('');
      }
    });
  }

  it('questions mention increase or decrease', () => {
    const problems = generateMany('7-2', 2, 20);
    for (const p of problems) {
      expect(p.question.toLowerCase()).toMatch(/increase|decrease/i);
    }
  });

  it('correct answer passes checkAnswer', () => {
    const problems = generateMany('7-2', 1, 20);
    for (const p of problems) {
      expect(checkAnswer(p.correctAnswer, p.correctAnswer)).toBe(true);
    }
  });
});

// ---------------------------------------------------------------------------
// 7-3: Tax, Tips, Markups, Discounts
// ---------------------------------------------------------------------------

describe('Unit 7-3: Tax, Tips, Markups, Discounts', () => {
  for (const level of [1, 3]) {
    it(`generates valid problems at level ${level}`, () => {
      const problems = generateMany('7-3', level);
      expect(hasAllRequiredFields(problems)).toBe(true);
    });

    it(`produces positive numeric answers at level ${level}`, () => {
      const problems = generateMany('7-3', level);
      for (const p of problems) {
        expect(Number.isNaN(Number(p.correctAnswer))).toBe(false);
        expect(Number(p.correctAnswer)).toBeGreaterThan(0);
      }
    });
  }

  it('questions mention tax, tip, markup, or discount', () => {
    const problems = generateMany('7-3', 2, 40);
    const hasFinancialTerm = problems.some((p) =>
      p.question.toLowerCase().match(/tax|tip|markup|discount/i)
    );
    expect(hasFinancialTerm).toBe(true);
  });

  it('correct answer passes checkAnswer', () => {
    const problems = generateMany('7-3', 2, 20);
    for (const p of problems) {
      expect(checkAnswer(p.correctAnswer, p.correctAnswer)).toBe(true);
    }
  });
});

// ---------------------------------------------------------------------------
// 7-4: Simple Interest
// ---------------------------------------------------------------------------

describe('Unit 7-4: Simple Interest', () => {
  for (const level of [1, 3]) {
    it(`generates valid problems at level ${level}`, () => {
      const problems = generateMany('7-4', level);
      expect(hasAllRequiredFields(problems)).toBe(true);
    });

    it(`produces non-empty answers at level ${level}`, () => {
      const problems = generateMany('7-4', level);
      for (const p of problems) {
        expect(p.correctAnswer).not.toBe('');
      }
    });
  }

  it('hint mentions I = Prt or formula components', () => {
    const problems = generateMany('7-4', 1, 20);
    for (const p of problems) {
      expect(p.hint.toLowerCase()).toMatch(/prt|principal|interest|formula/i);
    }
  });

  it('correct answer passes checkAnswer', () => {
    const problems = generateMany('7-4', 2, 20);
    for (const p of problems) {
      expect(checkAnswer(p.correctAnswer, p.correctAnswer)).toBe(true);
    }
  });
});

// ---------------------------------------------------------------------------
// 7-5: Percent Error
// ---------------------------------------------------------------------------

describe('Unit 7-5: Percent Error', () => {
  for (const level of [1, 3]) {
    it(`generates valid problems at level ${level}`, () => {
      const problems = generateMany('7-5', level);
      expect(hasAllRequiredFields(problems)).toBe(true);
    });

    it(`answers end with % symbol at level ${level}`, () => {
      const problems = generateMany('7-5', level);
      for (const p of problems) {
        expect(p.correctAnswer).toMatch(/%$/);
      }
    });
  }

  it('hint mentions the percent error formula', () => {
    const problems = generateMany('7-5', 2, 20);
    for (const p of problems) {
      expect(p.hint.toLowerCase()).toMatch(/percent error|actual|measured/i);
    }
  });

  it('correct answer passes checkAnswer', () => {
    const problems = generateMany('7-5', 2, 20);
    for (const p of problems) {
      expect(checkAnswer(p.correctAnswer, p.correctAnswer)).toBe(true);
    }
  });
});
