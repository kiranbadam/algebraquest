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
// 3-1: Writing Expressions
// ---------------------------------------------------------------------------

describe('Unit 3-1: Writing Expressions', () => {
  for (const level of [1, 3]) {
    it(`generates valid problems at level ${level}`, () => {
      const problems = generateMany('3-1', level);
      expect(hasAllRequiredFields(problems)).toBe(true);
    });

    it(`produces non-empty answers at level ${level}`, () => {
      const problems = generateMany('3-1', level);
      for (const p of problems) {
        expect(p.correctAnswer).not.toBe('');
      }
    });
  }

  it('questions describe a word scenario', () => {
    const problems = generateMany('3-1', 2, 20);
    for (const p of problems) {
      expect(p.question.length).toBeGreaterThan(20);
    }
  });

  it('includes missionBrief', () => {
    const problems = generateMany('3-1', 1, 10);
    for (const p of problems) {
      expect(p.missionBrief).toBeTruthy();
    }
  });

  it('correct answer passes checkAnswer', () => {
    const problems = generateMany('3-1', 1, 20);
    for (const p of problems) {
      expect(checkAnswer(p.correctAnswer, p.correctAnswer)).toBe(true);
    }
  });
});

// ---------------------------------------------------------------------------
// 3-2: Evaluating Expressions
// ---------------------------------------------------------------------------

describe('Unit 3-2: Evaluating Expressions', () => {
  for (const level of [1, 3]) {
    it(`generates valid problems at level ${level}`, () => {
      const problems = generateMany('3-2', level);
      expect(hasAllRequiredFields(problems)).toBe(true);
    });

    it(`produces numeric answers at level ${level}`, () => {
      const problems = generateMany('3-2', level);
      for (const p of problems) {
        expect(Number.isNaN(Number(p.correctAnswer))).toBe(false);
        expect(Number(p.correctAnswer)).toBeGreaterThan(0);
      }
    });
  }

  it('questions mention evaluating or substituting', () => {
    const problems = generateMany('3-2', 2, 20);
    for (const p of problems) {
      expect(p.question.toLowerCase()).toMatch(/evaluate|when x|when x =|when x=/);
    }
  });

  it('correct answer passes checkAnswer', () => {
    const problems = generateMany('3-2', 3, 20);
    for (const p of problems) {
      expect(checkAnswer(p.correctAnswer, p.correctAnswer)).toBe(true);
    }
  });

  it('higher levels have more solution steps', () => {
    const lowCount = generateMany('3-2', 1, 20).reduce((sum, p) => sum + p.steps.length, 0);
    const highCount = generateMany('3-2', 5, 20).reduce((sum, p) => sum + p.steps.length, 0);
    expect(highCount).toBeGreaterThanOrEqual(lowCount);
  });
});

// ---------------------------------------------------------------------------
// 3-3: Simplifying Expressions
// ---------------------------------------------------------------------------

describe('Unit 3-3: Simplifying Expressions', () => {
  for (const level of [1, 3]) {
    it(`generates valid problems at level ${level}`, () => {
      const problems = generateMany('3-3', level);
      expect(hasAllRequiredFields(problems)).toBe(true);
    });

    it(`produces non-empty answers at level ${level}`, () => {
      const problems = generateMany('3-3', level);
      for (const p of problems) {
        expect(p.correctAnswer).not.toBe('');
      }
    });
  }

  it('questions mention simplify', () => {
    const problems = generateMany('3-3', 2, 20);
    for (const p of problems) {
      expect(p.question.toLowerCase()).toContain('simplify');
    }
  });

  it('answers contain x (algebraic expression)', () => {
    const problems = generateMany('3-3', 1, 20);
    for (const p of problems) {
      expect(p.correctAnswer).toMatch(/x/i);
    }
  });

  it('correct answer passes checkAnswer', () => {
    const problems = generateMany('3-3', 2, 20);
    for (const p of problems) {
      expect(checkAnswer(p.correctAnswer, p.correctAnswer)).toBe(true);
    }
  });
});

// ---------------------------------------------------------------------------
// 3-4: Distributive Property
// ---------------------------------------------------------------------------

describe('Unit 3-4: Distributive Property', () => {
  for (const level of [1, 3]) {
    it(`generates valid problems at level ${level}`, () => {
      const problems = generateMany('3-4', level);
      expect(hasAllRequiredFields(problems)).toBe(true);
    });

    it(`produces non-empty answers at level ${level}`, () => {
      const problems = generateMany('3-4', level);
      for (const p of problems) {
        expect(p.correctAnswer).not.toBe('');
      }
    });
  }

  it('questions mention "distribute" or "expand"', () => {
    const problems = generateMany('3-4', 2, 20);
    for (const p of problems) {
      expect(p.question.toLowerCase()).toMatch(/distribut|expand/);
    }
  });

  it('hint mentions distributing or multiplying', () => {
    const problems = generateMany('3-4', 1, 20);
    for (const p of problems) {
      expect(p.hint.toLowerCase()).toMatch(/distribut|multipl|outside/i);
    }
  });

  it('correct answer passes checkAnswer', () => {
    const problems = generateMany('3-4', 2, 20);
    for (const p of problems) {
      expect(checkAnswer(p.correctAnswer, p.correctAnswer)).toBe(true);
    }
  });
});
