/**
 * Adaptive difficulty engine.
 *
 * Rules:
 * - 3 correct in a row (last 3 results all true)  → level up   (max 5)
 * - 2 wrong  in a row (last 2 results all false)  → level down (min 1)
 * - Otherwise                                     → stay same
 */
export function getNextLevel(currentLevel: number, recentResults: boolean[]): number {
  const last3 = recentResults.slice(-3);
  const last2 = recentResults.slice(-2);

  if (last3.length === 3 && last3.every(Boolean)) {
    return Math.min(5, currentLevel + 1);
  }

  if (last2.length === 2 && last2.every((r) => r === false)) {
    return Math.max(1, currentLevel - 1);
  }

  return currentLevel;
}
