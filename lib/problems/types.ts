export interface SolutionStep {
  explanation: string;
  expression: string;
}

export interface Problem {
  question: string;       // LaTeX or plain text
  correctAnswer: string;  // normalized answer
  steps: SolutionStep[];  // step-by-step solution
  hint: string;           // first-tier hint
  missionBrief?: string;  // narrative flavor text
  distractors?: string[]; // wrong answer options for MC mode
}

export interface ProblemTemplate {
  topicId: string;
  generate: (level: number) => Problem;
}

export interface TopicTemplates {
  [topicId: string]: ProblemTemplate;
}
