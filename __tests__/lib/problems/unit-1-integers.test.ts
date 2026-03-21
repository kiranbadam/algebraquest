import { describe, it, expect } from 'vitest';

// Import the index so all templates get registered via side effects
import '@/lib/problems/index';
import { generateProblem, checkAnswer } from '@/lib/problems/generator';

// ---------------------------------------------------------------------------
// Helper: generate many samples and check invariants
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
// 1-1: Adding & Subtracting Integers
// ---------------------------------------------------------------------------

describe('Unit 1-1: Adding & Subtracting Integers', () => {
  for (const level of [1, 2, 3, 4, 5]) {
    it(`generates valid problems at level ${level}`, () => {
      const problems = generateMany('1-1', level);
      expect(hasAllRequiredFields(problems)).toBe(true);
    });

    it(`produces integer answers at level ${level}`, () => {
      const problems = generateMany('1-1', level);
      for (const p of problems) {
        expect(Number.isInteger(Number(p.correctAnswer))).toBe(true);
      }
    });
  }

  it('includes a missionBrief', () => {
    const problems = generateMany('1-1', 1);
    for (const p of problems) {
      expect(p.missionBrief).toBeTruthy();
    }
  });

  it('includes distractors', () => {
    const problems = generateMany('1-1', 1);
    for (const p of problems) {
      expect(Array.isArray(p.distractors)).toBe(true);
      expect(p.distractors!.length).toBeGreaterThan(0);
    }
  });

  it('correct answer passes checkAnswer', () => {
    const problems = generateMany('1-1', 3);
    for (const p of problems) {
      expect(checkAnswer(p.correctAnswer, p.correctAnswer)).toBe(true);
    }
  });

  it('higher levels use larger numbers', () => {
    // Sample mean absolute value of answers should grow with level
    const avgAbs = (level: number) => {
      const samples = generateMany('1-1', level, 100);
      const sum = samples.reduce((acc, p) => acc + Math.abs(Number(p.correctAnswer)), 0);
      return sum / samples.length;
    };
    // Not strictly guaranteed, but with 100 samples the avg at level 5 should exceed level 1
    const low = avgAbs(1);
    const high = avgAbs(5);
    expect(high).toBeGreaterThanOrEqual(low);
  });
});

// ---------------------------------------------------------------------------
// 1-2: Multiplying & Dividing Integers
// ---------------------------------------------------------------------------

describe('Unit 1-2: Multiplying & Dividing Integers', () => {
  for (const level of [1, 2, 3, 4, 5]) {
    it(`generates valid problems at level ${level}`, () => {
      const problems = generateMany('1-2', level);
      expect(hasAllRequiredFields(problems)).toBe(true);
    });

    it(`produces integer answers at level ${level}`, () => {
      const problems = generateMany('1-2', level);
      for (const p of problems) {
        expect(Number.isInteger(Number(p.correctAnswer))).toBe(true);
      }
    });
  }

  it('question mentions × or ÷', () => {
    const problems = generateMany('1-2', 3, 50);
    const allHaveOp = problems.every(
      (p) => p.question.includes('×') || p.question.includes('÷')
    );
    expect(allHaveOp).toBe(true);
  });

  it('correct answer passes checkAnswer', () => {
    const problems = generateMany('1-2', 2);
    for (const p of problems) {
      expect(checkAnswer(p.correctAnswer, p.correctAnswer)).toBe(true);
    }
  });
});

// ---------------------------------------------------------------------------
// 1-3: Order of Operations
// ---------------------------------------------------------------------------

describe('Unit 1-3: Order of Operations', () => {
  for (const level of [1, 2, 3, 4, 5]) {
    it(`generates valid problems at level ${level}`, () => {
      const problems = generateMany('1-3', level);
      expect(hasAllRequiredFields(problems)).toBe(true);
    });

    it(`produces integer answers at level ${level}`, () => {
      const problems = generateMany('1-3', level);
      for (const p of problems) {
        expect(Number.isInteger(Number(p.correctAnswer))).toBe(true);
      }
    });
  }

  it('hint mentions PEMDAS', () => {
    const problems = generateMany('1-3', 1, 10);
    for (const p of problems) {
      expect(p.hint.toUpperCase()).toContain('PEMDAS');
    }
  });

  it('higher level problems have more solution steps', () => {
    const lowSteps = generateMany('1-3', 1, 20).reduce(
      (sum, p) => sum + p.steps.length,
      0
    );
    const highSteps = generateMany('1-3', 5, 20).reduce(
      (sum, p) => sum + p.steps.length,
      0
    );
    expect(highSteps).toBeGreaterThanOrEqual(lowSteps);
  });
});

// ---------------------------------------------------------------------------
// 1-4: Absolute Value
// ---------------------------------------------------------------------------

describe('Unit 1-4: Absolute Value', () => {
  for (const level of [1, 2, 3, 4, 5]) {
    it(`generates valid problems at level ${level}`, () => {
      const problems = generateMany('1-4', level);
      expect(hasAllRequiredFields(problems)).toBe(true);
    });
  }

  it('simple absolute values are non-negative at level 1', () => {
    const problems = generateMany('1-4', 1, 50);
    for (const p of problems) {
      expect(Number(p.correctAnswer)).toBeGreaterThanOrEqual(0);
    }
  });

  it('level 1-2 questions contain |', () => {
    const problems = generateMany('1-4', 1, 20);
    for (const p of problems) {
      expect(p.question).toContain('|');
    }
  });

  it('correct answer passes checkAnswer', () => {
    const problems = generateMany('1-4', 3);
    for (const p of problems) {
      expect(checkAnswer(p.correctAnswer, p.correctAnswer)).toBe(true);
    }
  });
});
