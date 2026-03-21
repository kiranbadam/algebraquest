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
// 5-1: Writing Inequalities
// ---------------------------------------------------------------------------

describe('Unit 5-1: Writing Inequalities', () => {
  for (const level of [1, 3]) {
    it(`generates valid problems at level ${level}`, () => {
      const problems = generateMany('5-1', level);
      expect(hasAllRequiredFields(problems)).toBe(true);
    });

    it(`produces inequality answers at level ${level}`, () => {
      const problems = generateMany('5-1', level);
      for (const p of problems) {
        expect(p.correctAnswer).toMatch(/[<>]/);
      }
    });
  }

  it('hints explain inequality symbols', () => {
    const problems = generateMany('5-1', 1, 20);
    for (const p of problems) {
      expect(p.hint.toLowerCase()).toMatch(/at least|at most|less than|more than|≥|≤|>|</i);
    }
  });

  it('correct answer passes checkAnswer', () => {
    const problems = generateMany('5-1', 1, 20);
    for (const p of problems) {
      expect(checkAnswer(p.correctAnswer, p.correctAnswer)).toBe(true);
    }
  });

  it('includes missionBrief', () => {
    const problems = generateMany('5-1', 2, 10);
    for (const p of problems) {
      expect(p.missionBrief).toBeTruthy();
    }
  });
});

// ---------------------------------------------------------------------------
// 5-2: One-Step Inequalities
// ---------------------------------------------------------------------------

describe('Unit 5-2: One-Step Inequalities', () => {
  for (const level of [1, 3]) {
    it(`generates valid problems at level ${level}`, () => {
      const problems = generateMany('5-2', level);
      expect(hasAllRequiredFields(problems)).toBe(true);
    });

    it(`answers mention x and an inequality symbol at level ${level}`, () => {
      const problems = generateMany('5-2', level);
      for (const p of problems) {
        expect(p.correctAnswer.toLowerCase()).toContain('x');
        // Answers use either ASCII (<, >) or Unicode (≤, ≥)
        expect(p.correctAnswer).toMatch(/[<>≤≥]/);
      }
    });
  }

  it('correct answer passes checkAnswer', () => {
    const problems = generateMany('5-2', 2, 20);
    for (const p of problems) {
      expect(checkAnswer(p.correctAnswer, p.correctAnswer)).toBe(true);
    }
  });

  it('includes distractors', () => {
    const problems = generateMany('5-2', 2, 20);
    for (const p of problems) {
      expect(Array.isArray(p.distractors)).toBe(true);
      expect(p.distractors!.length).toBeGreaterThan(0);
    }
  });
});

// ---------------------------------------------------------------------------
// 5-3: Two-Step Inequalities
// ---------------------------------------------------------------------------

describe('Unit 5-3: Two-Step Inequalities', () => {
  for (const level of [1, 3]) {
    it(`generates valid problems at level ${level}`, () => {
      const problems = generateMany('5-3', level);
      expect(hasAllRequiredFields(problems)).toBe(true);
    });

    it(`answers mention x at level ${level}`, () => {
      const problems = generateMany('5-3', level);
      for (const p of problems) {
        expect(p.correctAnswer.toLowerCase()).toContain('x');
      }
    });
  }

  it('has at least 3 solution steps', () => {
    const problems = generateMany('5-3', 3, 20);
    for (const p of problems) {
      expect(p.steps.length).toBeGreaterThanOrEqual(3);
    }
  });

  it('correct answer passes checkAnswer', () => {
    const problems = generateMany('5-3', 2, 20);
    for (const p of problems) {
      expect(checkAnswer(p.correctAnswer, p.correctAnswer)).toBe(true);
    }
  });
});

// ---------------------------------------------------------------------------
// 5-4: Graphing Inequalities
// ---------------------------------------------------------------------------

describe('Unit 5-4: Graphing Inequalities', () => {
  for (const level of [1, 3]) {
    it(`generates valid problems at level ${level}`, () => {
      const problems = generateMany('5-4', level);
      expect(hasAllRequiredFields(problems)).toBe(true);
    });

    it(`answers describe circle and direction at level ${level}`, () => {
      const problems = generateMany('5-4', level);
      for (const p of problems) {
        expect(p.correctAnswer.toLowerCase()).toMatch(/circle/);
        expect(p.correctAnswer.toLowerCase()).toMatch(/left|right/);
      }
    });
  }

  it('correct answer passes checkAnswer', () => {
    const problems = generateMany('5-4', 1, 20);
    for (const p of problems) {
      expect(checkAnswer(p.correctAnswer, p.correctAnswer)).toBe(true);
    }
  });

  it('includes distractors', () => {
    const problems = generateMany('5-4', 2, 20);
    for (const p of problems) {
      expect(Array.isArray(p.distractors)).toBe(true);
      expect(p.distractors!.length).toBeGreaterThan(0);
    }
  });
});
