export interface BadgeDef {
  id: string;
  name: string;
  description: string;
  icon: string;
  criteria: BadgeCriteria;
}

export type BadgeCriteria =
  | { type: "mission_complete"; count: number }
  | { type: "streak"; days: number }
  | { type: "speed"; count: number; maxSeconds: number }
  | { type: "perfect"; count: number }
  | { type: "time_of_day"; after: number }
  | { type: "coach_uses"; count: number }
  | { type: "photo_uses"; count: number }
  | { type: "quiz_complete"; count: number }
  | { type: "all_missions" };

export const badges: BadgeDef[] = [
  {
    id: "first-mission",
    name: "First Mission Complete",
    description: "Finish any mission",
    icon: "🎖️",
    criteria: { type: "mission_complete", count: 1 },
  },
  {
    id: "streak-7",
    name: "7-Day Streak",
    description: "Practice 7 days in a row",
    icon: "🔥",
    criteria: { type: "streak", days: 7 },
  },
  {
    id: "speed-demon",
    name: "Speed Demon",
    description: "Solve 10 problems in under 30 seconds each",
    icon: "⚡",
    criteria: { type: "speed", count: 10, maxSeconds: 30 },
  },
  {
    id: "perfect-score",
    name: "Perfect Score",
    description: "Complete a topic level with 100% accuracy",
    icon: "💯",
    criteria: { type: "perfect", count: 1 },
  },
  {
    id: "night-owl",
    name: "Night Owl",
    description: "Practice after 8 PM",
    icon: "🦉",
    criteria: { type: "time_of_day", after: 20 },
  },
  {
    id: "help-squad",
    name: "Help Squad",
    description: "Use AI coach 10 times",
    icon: "🤖",
    criteria: { type: "coach_uses", count: 10 },
  },
  {
    id: "photo-analyst",
    name: "Photo Analyst",
    description: "Use homework photo helper 5 times",
    icon: "📸",
    criteria: { type: "photo_uses", count: 5 },
  },
  {
    id: "test-ready",
    name: "Test Ready",
    description: "Complete 3 test prep quizzes",
    icon: "📋",
    criteria: { type: "quiz_complete", count: 3 },
  },
  {
    id: "algebraquest-complete",
    name: "AlgebraQuest Complete",
    description: "Complete all 9 missions",
    icon: "🏆",
    criteria: { type: "all_missions" },
  },
];
