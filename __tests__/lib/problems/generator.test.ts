import { describe, it, expect, beforeEach } from 'vitest';
import { registerTemplate, generateProblem, checkAnswer, getRegistry } from '@/lib/problems/generator';
import type { ProblemTemplate } from '@/lib/problems/types';

// ---------------------------------------------------------------------------
// Helper: a simple deterministic template for testing
// ---------------------------------------------------------------------------

const simpleMathTemplate: ProblemTemplate = {
  topicId: 'test-simple',
  generate: (level: number) => ({
    question: `What is ${level} + 1?`,
    correctAnswer: String(level + 1),
    steps: [
      { explanation: 'Add one.', expression: `${level} + 1 = ${level + 1}` },
    ],
    hint: 'Just add 1.',
    missionBrief: 'A spy test.',
  }),
};

// ---------------------------------------------------------------------------
// registerTemplate
// ---------------------------------------------------------------------------

describe('registerTemplate', () => {
  it('adds a template to the registry', () => {
    registerTemplate(simpleMathTemplate);
    const reg = getRegistry();
    expect(reg.has('test-simple')).toBe(true);
  });

  it('overwrites a template if the same topicId is registered again', () => {
    const updated: ProblemTemplate = {
      topicId: 'test-simple',
      generate: (_level) => ({
        question: 'Override',
        correctAnswer: '99',
        steps: [],
        hint: 'none',
      }),
    };
    registerTemplate(updated);
    const reg = getRegistry();
    const problem = reg.get('test-simple')!.generate(1);
    expect(problem.question).toBe('Override');
  });
});

// ---------------------------------------------------------------------------
// generateProblem
// ---------------------------------------------------------------------------

describe('generateProblem', () => {
  beforeEach(() => {
    // Ensure our test template is registered with a known behaviour
    registerTemplate(simpleMathTemplate);
  });

  it('returns a problem with all required fields', () => {
    const problem = generateProblem('test-simple', 3);
    expect(problem).toHaveProperty('question');
    expect(problem).toHaveProperty('correctAnswer');
    expect(problem).toHaveProperty('steps');
    expect(problem).toHaveProperty('hint');
    expect(Array.isArray(problem.steps)).toBe(true);
  });

  it('passes the correct level to the template', () => {
    const problem = generateProblem('test-simple', 2);
    expect(problem.correctAnswer).toBe('3'); // level 2 + 1 = 3
  });

  it('clamps level below 1 to 1', () => {
    const problem = generateProblem('test-simple', 0);
    expect(problem.correctAnswer).toBe('2'); // clamped to level 1, answer = 2
  });

  it('clamps level above 5 to 5', () => {
    const problem = generateProblem('test-simple', 99);
    expect(problem.correctAnswer).toBe('6'); // clamped to level 5, answer = 6
  });

  it('rounds a fractional level', () => {
    // 2.7 rounds to 3
    const problem = generateProblem('test-simple', 2.7);
    expect(problem.correctAnswer).toBe('4'); // level 3 + 1 = 4
  });

  it('throws if topicId is not registered', () => {
    expect(() => generateProblem('nonexistent-topic', 1)).toThrow(
      /No template registered for topicId/
    );
  });
});

// ---------------------------------------------------------------------------
// checkAnswer
// ---------------------------------------------------------------------------

describe('checkAnswer', () => {
  describe('exact match', () => {
    it('matches identical strings', () => {
      expect(checkAnswer('42', '42')).toBe(true);
    });

    it('matches after trimming whitespace', () => {
      expect(checkAnswer('  42  ', '42')).toBe(true);
    });

    it('is case-insensitive', () => {
      expect(checkAnswer('Yes', 'yes')).toBe(true);
    });

    it('returns false for different strings', () => {
      expect(checkAnswer('41', '42')).toBe(false);
    });
  });

  describe('numeric comparison', () => {
    it('treats 3.0 and 3 as equal', () => {
      expect(checkAnswer('3.0', '3')).toBe(true);
    });

    it('treats -5.00 and -5 as equal', () => {
      expect(checkAnswer('-5.00', '-5')).toBe(true);
    });

    it('returns false for numerically different values', () => {
      expect(checkAnswer('3.1', '3')).toBe(false);
    });
  });

  describe('fraction / decimal equivalence', () => {
    it('accepts 1/2 when correct answer is 0.5', () => {
      expect(checkAnswer('1/2', '0.5')).toBe(true);
    });

    it('accepts 0.5 when correct answer is 1/2', () => {
      expect(checkAnswer('0.5', '1/2')).toBe(true);
    });

    it('accepts 3/4 when correct answer is 0.75', () => {
      expect(checkAnswer('3/4', '0.75')).toBe(true);
    });

    it('accepts equivalent fractions: 2/4 = 1/2', () => {
      expect(checkAnswer('2/4', '1/2')).toBe(true);
    });

    it('accepts negative fractions: -3/4 = -0.75', () => {
      expect(checkAnswer('-3/4', '-0.75')).toBe(true);
    });

    it('returns false for non-equivalent fractions', () => {
      expect(checkAnswer('1/3', '1/2')).toBe(false);
    });
  });

  describe('whitespace handling', () => {
    it('ignores spaces inside fraction strings', () => {
      expect(checkAnswer('1 / 2', '0.5')).toBe(true);
    });

    it('ignores leading/trailing whitespace', () => {
      expect(checkAnswer('  -6  ', '-6')).toBe(true);
    });
  });
});
