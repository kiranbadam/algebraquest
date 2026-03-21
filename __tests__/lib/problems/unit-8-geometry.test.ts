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
// 8-1: Angle Relationships
// ---------------------------------------------------------------------------

describe('Unit 8-1: Angle Relationships', () => {
  for (const level of [1, 3]) {
    it(`generates valid problems at level ${level}`, () => {
      const problems = generateMany('8-1', level);
      expect(hasAllRequiredFields(problems)).toBe(true);
    });

    it(`produces numeric angle answers in range at level ${level}`, () => {
      // Most angle answers are between 1 and 179
      const problems = generateMany('8-1', level, 30);
      for (const p of problems) {
        if (Number.isInteger(Number(p.correctAnswer))) {
          expect(Number(p.correctAnswer)).toBeGreaterThanOrEqual(1);
          expect(Number(p.correctAnswer)).toBeLessThanOrEqual(180);
        }
      }
    });
  }

  it('questions mention degrees or angles', () => {
    const problems = generateMany('8-1', 2, 20);
    for (const p of problems) {
      expect(p.question.toLowerCase()).toMatch(/angle|degree|°/i);
    }
  });

  it('hint mentions complementary, supplementary, or vertical', () => {
    const problems = generateMany('8-1', 2, 30);
    for (const p of problems) {
      expect(p.hint.toLowerCase()).toMatch(/complement|supplement|vertical|90|180/i);
    }
  });

  it('correct answer passes checkAnswer', () => {
    const problems = generateMany('8-1', 1, 20);
    for (const p of problems) {
      expect(checkAnswer(p.correctAnswer, p.correctAnswer)).toBe(true);
    }
  });
});

// ---------------------------------------------------------------------------
// 8-2: Area of Polygons
// ---------------------------------------------------------------------------

describe('Unit 8-2: Area of Polygons', () => {
  for (const level of [1, 3]) {
    it(`generates valid problems at level ${level}`, () => {
      const problems = generateMany('8-2', level);
      expect(hasAllRequiredFields(problems)).toBe(true);
    });

    it(`produces positive numeric answers at level ${level}`, () => {
      const problems = generateMany('8-2', level);
      for (const p of problems) {
        expect(Number(p.correctAnswer)).toBeGreaterThan(0);
      }
    });
  }

  it('questions mention area', () => {
    const problems = generateMany('8-2', 2, 20);
    for (const p of problems) {
      expect(p.question.toLowerCase()).toContain('area');
    }
  });

  it('correct answer passes checkAnswer', () => {
    const problems = generateMany('8-2', 2, 20);
    for (const p of problems) {
      expect(checkAnswer(p.correctAnswer, p.correctAnswer)).toBe(true);
    }
  });

  it('includes distractors', () => {
    const problems = generateMany('8-2', 2, 20);
    for (const p of problems) {
      expect(Array.isArray(p.distractors)).toBe(true);
      expect(p.distractors!.length).toBeGreaterThan(0);
    }
  });
});

// ---------------------------------------------------------------------------
// 8-3: Circles
// ---------------------------------------------------------------------------

describe('Unit 8-3: Circles', () => {
  for (const level of [1, 3]) {
    it(`generates valid problems at level ${level}`, () => {
      const problems = generateMany('8-3', level);
      expect(hasAllRequiredFields(problems)).toBe(true);
    });

    it(`produces positive numeric answers at level ${level}`, () => {
      const problems = generateMany('8-3', level);
      for (const p of problems) {
        expect(Number(p.correctAnswer)).toBeGreaterThan(0);
      }
    });
  }

  it('questions mention circumference or area', () => {
    const problems = generateMany('8-3', 2, 20);
    for (const p of problems) {
      expect(p.question.toLowerCase()).toMatch(/circumference|area/i);
    }
  });

  it('hint mentions pi or formula', () => {
    const problems = generateMany('8-3', 2, 20);
    for (const p of problems) {
      expect(p.hint.toLowerCase()).toMatch(/π|pi|3\.14/i);
    }
  });

  it('correct answer passes checkAnswer', () => {
    const problems = generateMany('8-3', 2, 20);
    for (const p of problems) {
      expect(checkAnswer(p.correctAnswer, p.correctAnswer)).toBe(true);
    }
  });
});

// ---------------------------------------------------------------------------
// 8-4: Surface Area & Volume
// ---------------------------------------------------------------------------

describe('Unit 8-4: Surface Area & Volume', () => {
  for (const level of [1, 3]) {
    it(`generates valid problems at level ${level}`, () => {
      const problems = generateMany('8-4', level);
      expect(hasAllRequiredFields(problems)).toBe(true);
    });

    it(`produces positive numeric answers at level ${level}`, () => {
      const problems = generateMany('8-4', level);
      for (const p of problems) {
        expect(Number(p.correctAnswer)).toBeGreaterThan(0);
      }
    });
  }

  it('questions mention surface area or volume', () => {
    const problems = generateMany('8-4', 2, 20);
    for (const p of problems) {
      expect(p.question.toLowerCase()).toMatch(/surface area|volume/i);
    }
  });

  it('correct answer passes checkAnswer', () => {
    const problems = generateMany('8-4', 2, 20);
    for (const p of problems) {
      expect(checkAnswer(p.correctAnswer, p.correctAnswer)).toBe(true);
    }
  });
});

// ---------------------------------------------------------------------------
// 8-5: Cross-Sections
// ---------------------------------------------------------------------------

describe('Unit 8-5: Cross-Sections', () => {
  for (const level of [1, 3]) {
    it(`generates valid problems at level ${level}`, () => {
      const problems = generateMany('8-5', level);
      expect(hasAllRequiredFields(problems)).toBe(true);
    });

    it(`produces shape name answers at level ${level}`, () => {
      const validShapes = ['square', 'rectangle', 'circle', 'triangle', 'hexagon', 'oval'];
      const problems = generateMany('8-5', level, 30);
      for (const p of problems) {
        expect(validShapes).toContain(p.correctAnswer.toLowerCase());
      }
    });
  }

  it('questions mention cross-section or sliced/cut', () => {
    const problems = generateMany('8-5', 2, 20);
    for (const p of problems) {
      expect(p.question.toLowerCase()).toMatch(/cross.section|cut|slice/i);
    }
  });

  it('correct answer passes checkAnswer', () => {
    const problems = generateMany('8-5', 2, 20);
    for (const p of problems) {
      expect(checkAnswer(p.correctAnswer, p.correctAnswer)).toBe(true);
    }
  });

  it('includes 3 distractors', () => {
    const problems = generateMany('8-5', 2, 20);
    for (const p of problems) {
      expect(Array.isArray(p.distractors)).toBe(true);
      expect(p.distractors!.length).toBe(3);
    }
  });
});
