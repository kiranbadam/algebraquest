// Import unit files to trigger side-effect template registration
import './unit-1-integers';
import './unit-2-rationals';
import './unit-3-expressions';
import './unit-4-equations';
import './unit-5-inequalities';
import './unit-6-proportions';
import './unit-7-percents';
import './unit-8-geometry';
import './unit-9-statistics';

export { registerTemplate, generateProblem, checkAnswer, getRegistry } from './generator';
export type { Problem, SolutionStep, ProblemTemplate, TopicTemplates } from './types';
