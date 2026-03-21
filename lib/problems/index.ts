// Import unit files to trigger side-effect template registration
import './unit-1-integers';
import './unit-4-equations';

export { registerTemplate, generateProblem, checkAnswer, getRegistry } from './generator';
export type { Problem, SolutionStep, ProblemTemplate, TopicTemplates } from './types';
