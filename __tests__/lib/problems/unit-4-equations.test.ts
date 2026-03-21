import { describe, it, expect } from 'vitest';

// Import the index so all templates get registered via side effects
import '@/lib/problems/index';
import { generateProblem, checkAnswer } from '@/lib/problems/generator';

// ---------------------------------------------------------------------------
// Helper
// ---------------------------------------------------------------------------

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
// 4-1: One-Step Equations
// ---------------------------------------------------------------------------

describe('Unit 4-1: One-Step Equations', () => {
  for (const level of [1, 2, 3, 4, 5]) {
    it(`generates valid problems at level ${level}`, () => {
      const problems = generateMany('4-1', level);
      expect(hasAllRequiredFields(problems)).toBe(true);
    });

    it(`produces integer answers at level ${level}`, () => {
      const problems = generateMany('4-1', level);
      for (const p of problems) {
        expect(Number.isInteger(Number(p.correctAnswer))).toBe(true);
      }
    });
  }

  it('question always contains "x"', () => {
    const problems = generateMany('4-1', 3, 50);
    for (const p of problems) {
      expect(p.question.toLowerCase()).toContain('x');
    }
  });

  it('includes hint text', () => {
    const problems = generateMany('4-1', 2);
    for (const p of problems) {
      expect(p.hint.length).toBeGreaterThan(5);
    }
  });

  it('includes missionBrief', () => {
    const problems = generateMany('4-1', 1);
    for (const p of problems) {
      expect(p.missionBrief).toBeTruthy();
    }
  });

  it('correct answer passes checkAnswer', () => {
    const problems = generateMany('4-1', 3, 30);
    for (const p of problems) {
      expect(checkAnswer(p.correctAnswer, p.correctAnswer)).toBe(true);
    }
  });

  it('distractors are different from the correct answer', () => {
    const problems = generateMany('4-1', 2, 30);
    for (const p of problems) {
      if (p.distractors) {
        for (const d of p.distractors) {
          expect(d).not.toBe(p.correctAnswer);
        }
      }
    }
  });

  it('covers all four equation types (add, sub, mul, div) across samples', () => {
    // With 100 samples, we should see all four operators mentioned in hints
    const problems = generateMany('4-1', 2, 100);
    const hintText = problems.map((p) => p.hint).join(' ');
    expect(hintText).toMatch(/subtract/i);
    expect(hintText).toMatch(/add/i);
    expect(hintText).toMatch(/divid/i);
    expect(hintText).toMatch(/multipl/i);
  });
});

// ---------------------------------------------------------------------------
// 4-2: Two-Step Equations
// ---------------------------------------------------------------------------

describe('Unit 4-2: Two-Step Equations', () => {
  for (const level of [1, 2, 3, 4, 5]) {
    it(`generates valid problems at level ${level}`, () => {
      const problems = generateMany('4-2', level);
      expect(hasAllRequiredFields(problems)).toBe(true);
    });

    it(`produces integer answers at level ${level}`, () => {
      const problems = generateMany('4-2', level);
      for (const p of problems) {
        expect(Number.isInteger(Number(p.correctAnswer))).toBe(true);
      }
  });
  }

  it('has at least 3 solution steps', () => {
    const problems = generateMany('4-2', 3);
    for (const p of problems) {
      expect(p.steps.length).toBeGreaterThanOrEqual(3);
    }
  });

  it('hint mentions "two steps" or "coefficient"', () => {
    const problems = generateMany('4-2', 1, 10);
    for (const p of problems) {
      const lower = p.hint.toLowerCase();
      expect(lower.includes('two') || lower.includes('coefficient') || lower.includes('step')).toBe(true);
    }
  });

  it('correct answer passes checkAnswer', () => {
    const problems = generateMany('4-2', 3, 30);
    for (const p of problems) {
      expect(checkAnswer(p.correctAnswer, p.correctAnswer)).toBe(true);
    }
  });
});

// ---------------------------------------------------------------------------
// 4-3: Word Problems (Spy-Themed)
// ---------------------------------------------------------------------------

describe('Unit 4-3: Word Problem Equations (Spy-Themed)', () => {
  for (const level of [1, 2, 3, 4, 5]) {
    it(`generates valid problems at level ${level}`, () => {
      const problems = generateMany('4-3', level);
      expect(hasAllRequiredFields(problems)).toBe(true);
    });

    it(`produces valid numeric answers at level ${level}`, () => {
      const problems = generateMany('4-3', level);
      for (const p of problems) {
        expect(Number.isNaN(Number(p.correctAnswer))).toBe(false);
        expect(Number(p.correctAnswer)).toBeGreaterThan(0);
      }
    });
  }

  it('includes spy-themed missionBrief', () => {
    const problems = generateMany('4-3', 2, 30);
    for (const p of problems) {
      expect(p.missionBrief).toBeTruthy();
    }
  });

  it('correct answer passes checkAnswer', () => {
    const problems = generateMany('4-3', 2, 30);
    for (const p of problems) {
      expect(checkAnswer(p.correctAnswer, p.correctAnswer)).toBe(true);
    }
  });

  it('includes distractors', () => {
    const problems = generateMany('4-3', 3);
    for (const p of problems) {
      expect(Array.isArray(p.distractors)).toBe(true);
      expect(p.distractors!.length).toBeGreaterThan(0);
    }
  });
});

// ---------------------------------------------------------------------------
// 4-4: Equations with Rational Numbers
// ---------------------------------------------------------------------------

describe('Unit 4-4: Equations with Rational Numbers', () => {
  for (const level of [1, 2, 3, 4, 5]) {
    it(`generates valid problems at level ${level}`, () => {
      const problems = generateMany('4-4', level);
      expect(hasAllRequiredFields(problems)).toBe(true);
    });

    it(`produces valid answers at level ${level}`, () => {
      const problems = generateMany('4-4', level);
      for (const p of problems) {
        // Answers may be integers or fractions — just ensure they're not empty
        expect(p.correctAnswer).not.toBe('');
        expect(Number.isNaN(Number(p.correctAnswer))).toBe(false);
      }
    });
  }

  it('questions contain fraction notation (/) at higher levels', () => {
    // Level 3+ should have fraction notation in the question
    const problems = generateMany('4-4', 3, 30);
    const hasFraction = problems.some((p) => p.question.includes('/'));
    expect(hasFraction).toBe(true);
  });

  it('hint mentions reciprocal or fraction operations', () => {
    const problems = generateMany('4-4', 3, 20);
    for (const p of problems) {
      const lower = p.hint.toLowerCase();
      expect(
        lower.includes('reciprocal') ||
        lower.includes('fraction') ||
        lower.includes('denominator') ||
        lower.includes('multipl')
      ).toBe(true);
    }
  });

  it('correct answer passes checkAnswer', () => {
    const problems = generateMany('4-4', 2, 30);
    for (const p of problems) {
      expect(checkAnswer(p.correctAnswer, p.correctAnswer)).toBe(true);
    }
  });

  it('fraction answer is equivalent to decimal via checkAnswer', () => {
    // 1/2 should match 0.5
    expect(checkAnswer('1/2', '0.5')).toBe(true);
    expect(checkAnswer('3/4', '0.75')).toBe(true);
    expect(checkAnswer('2/4', '1/2')).toBe(true);
  });
});
