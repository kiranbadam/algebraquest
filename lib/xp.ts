/**
 * XP and rank system.
 */

export interface XPInput {
  correct: boolean;
  timeSeconds: number;
  hintsUsed: number;
}

const BASE_XP = 10;
const NO_HINTS_BONUS = 5;
const SPEED_BONUS = 5;
const SPEED_THRESHOLD_SECONDS = 30;

export function calculateXP(input: XPInput): number {
  if (!input.correct) return 0;

  let xp = BASE_XP;

  if (input.hintsUsed === 0) {
    xp += NO_HINTS_BONUS;
  }

  if (input.timeSeconds < SPEED_THRESHOLD_SECONDS) {
    xp += SPEED_BONUS;
  }

  return xp;
}

export interface RankThreshold {
  min: number;
  label: string;
}

export const RANK_THRESHOLDS: RankThreshold[] = [
  { min: 0,    label: 'Junior Agent'  },
  { min: 500,  label: 'Field Agent'   },
  { min: 1500, label: 'Senior Agent'  },
  { min: 3000, label: 'Special Agent' },
  { min: 5000, label: 'Director'      },
];

export function getRank(xp: number): string {
  // Iterate from highest threshold downward
  for (let i = RANK_THRESHOLDS.length - 1; i >= 0; i--) {
    if (xp >= RANK_THRESHOLDS[i].min) {
      return RANK_THRESHOLDS[i].label;
    }
  }
  return RANK_THRESHOLDS[0].label;
}
