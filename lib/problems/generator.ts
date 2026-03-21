import type { Problem, ProblemTemplate } from './types';

const registry = new Map<string, ProblemTemplate>();

/**
 * Register a problem template in the registry.
 */
export function registerTemplate(template: ProblemTemplate): void {
  registry.set(template.topicId, template);
}

/**
 * Generate a problem for the given topic at the given level (1-5).
 * Throws if the topic is not registered.
 */
export function generateProblem(topicId: string, level: number): Problem {
  const template = registry.get(topicId);
  if (!template) {
    throw new Error(`No template registered for topicId: ${topicId}`);
  }
  const clampedLevel = Math.max(1, Math.min(5, Math.round(level)));
  return template.generate(clampedLevel);
}

/**
 * Normalize a string answer for comparison:
 * - Trim whitespace
 * - Lowercase
 * - Remove internal spaces
 */
function normalize(s: string): string {
  return s.trim().toLowerCase().replace(/\s+/g, '');
}

/**
 * Try to parse a fraction string like "3/4" into a decimal number.
 * Returns null if the string is not a valid fraction.
 */
function parseFraction(s: string): number | null {
  const match = s.match(/^(-?\d+)\s*\/\s*(-?\d+)$/);
  if (!match) return null;
  const num = parseInt(match[1], 10);
  const den = parseInt(match[2], 10);
  if (den === 0) return null;
  return num / den;
}

/**
 * Check whether a student answer matches the correct answer.
 *
 * Comparison strategy (in order):
 * 1. Exact match after normalization (trim + lowercase + collapse spaces).
 * 2. Numeric equality: parse both as numbers and compare with a small epsilon.
 * 3. Fraction-to-decimal: convert one or both sides from "a/b" form and compare numerically.
 */
export function checkAnswer(studentAnswer: string, correctAnswer: string): boolean {
  const normStudent = normalize(studentAnswer);
  const normCorrect = normalize(correctAnswer);

  // 1. Exact string match
  if (normStudent === normCorrect) return true;

  // 2. Both parse as plain numbers
  const numStudent = Number(normStudent);
  const numCorrect = Number(normCorrect);
  if (!isNaN(numStudent) && !isNaN(numCorrect)) {
    return Math.abs(numStudent - numCorrect) < 1e-9;
  }

  // 3. Fraction / decimal equivalence
  const fracStudent = parseFraction(normStudent);
  const fracCorrect = parseFraction(normCorrect);

  // student is a fraction, correct is a decimal (or vice-versa)
  if (fracStudent !== null && !isNaN(numCorrect)) {
    return Math.abs(fracStudent - numCorrect) < 1e-9;
  }
  if (!isNaN(numStudent) && fracCorrect !== null) {
    return Math.abs(numStudent - fracCorrect) < 1e-9;
  }
  // both are fractions
  if (fracStudent !== null && fracCorrect !== null) {
    return Math.abs(fracStudent - fracCorrect) < 1e-9;
  }

  return false;
}

/**
 * Expose the registry for testing / inspection.
 */
export function getRegistry(): Map<string, ProblemTemplate> {
  return registry;
}
