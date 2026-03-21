import type { BadgeDef } from "@/data/badges";

export interface UserStats {
  /** Number of missions fully completed */
  completedMissions: number;
  /** Current consecutive-day practice streak */
  streakDays: number;
  /** Number of problems solved under the required time threshold */
  fastProblems: number;
  /** Number of topic levels completed with 100% accuracy */
  perfectLevels: number;
  /** Current hour of the day in 24-hour format (0–23) */
  currentHour: number;
  /** Total number of AI coach sessions used */
  coachUses: number;
  /** Total number of homework photo helper uses */
  photoUses: number;
  /** Total number of test prep quizzes completed */
  quizComplete: number;
}

/**
 * Returns true if the given badge's criteria are satisfied by the user's stats.
 */
export function checkBadgeEarned(badge: BadgeDef, stats: UserStats): boolean {
  const { criteria } = badge;

  switch (criteria.type) {
    case "mission_complete":
      return stats.completedMissions >= criteria.count;

    case "streak":
      return stats.streakDays >= criteria.days;

    case "speed":
      return stats.fastProblems >= criteria.count;

    case "perfect":
      return stats.perfectLevels >= criteria.count;

    case "time_of_day":
      // Earned when the user is actively practicing strictly after the given hour
      return stats.currentHour > criteria.after;

    case "coach_uses":
      return stats.coachUses >= criteria.count;

    case "photo_uses":
      return stats.photoUses >= criteria.count;

    case "quiz_complete":
      return stats.quizComplete >= criteria.count;

    case "all_missions":
      // There are exactly 9 missions in AlgebraQuest
      return stats.completedMissions >= 9;

    default:
      // Exhaustive check — TypeScript will error if a new criteria type is added
      // without handling it here.
      return false;
  }
}

/**
 * Returns the subset of allBadges that are newly earned:
 * earned according to stats but not already present in earnedBadgeIds.
 */
export function getNewBadges(
  allBadges: BadgeDef[],
  earnedBadgeIds: string[],
  stats: UserStats
): BadgeDef[] {
  const alreadyEarned = new Set(earnedBadgeIds);
  return allBadges.filter(
    (badge) => !alreadyEarned.has(badge.id) && checkBadgeEarned(badge, stats)
  );
}
