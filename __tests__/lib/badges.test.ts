import { describe, it, expect } from 'vitest';
import { checkBadgeEarned, getNewBadges, type UserStats } from '@/lib/badges';
import { badges, type BadgeDef } from '@/data/badges';

// Helper to build a minimal UserStats with all defaults set to "not earned"
function makeStats(overrides: Partial<UserStats> = {}): UserStats {
  return {
    completedMissions: 0,
    streakDays: 0,
    fastProblems: 0,
    perfectLevels: 0,
    currentHour: 12,
    coachUses: 0,
    photoUses: 0,
    quizComplete: 0,
    ...overrides,
  };
}

// ── mission_complete ──────────────────────────────────────────────────────────

describe('checkBadgeEarned — mission_complete', () => {
  const badge: BadgeDef = {
    id: 'first-mission',
    name: 'First Mission Complete',
    description: 'Finish any mission',
    icon: '🎖️',
    criteria: { type: 'mission_complete', count: 1 },
  };

  it('returns false when completedMissions is 0', () => {
    expect(checkBadgeEarned(badge, makeStats({ completedMissions: 0 }))).toBe(false);
  });

  it('returns true when completedMissions equals the required count', () => {
    expect(checkBadgeEarned(badge, makeStats({ completedMissions: 1 }))).toBe(true);
  });

  it('returns true when completedMissions exceeds the required count', () => {
    expect(checkBadgeEarned(badge, makeStats({ completedMissions: 5 }))).toBe(true);
  });
});

// ── streak ────────────────────────────────────────────────────────────────────

describe('checkBadgeEarned — streak', () => {
  const badge: BadgeDef = {
    id: 'streak-7',
    name: '7-Day Streak',
    description: 'Practice 7 days in a row',
    icon: '🔥',
    criteria: { type: 'streak', days: 7 },
  };

  it('returns false when streakDays is 0', () => {
    expect(checkBadgeEarned(badge, makeStats({ streakDays: 0 }))).toBe(false);
  });

  it('returns false when streakDays is 6', () => {
    expect(checkBadgeEarned(badge, makeStats({ streakDays: 6 }))).toBe(false);
  });

  it('returns true when streakDays equals 7', () => {
    expect(checkBadgeEarned(badge, makeStats({ streakDays: 7 }))).toBe(true);
  });

  it('returns true when streakDays exceeds 7', () => {
    expect(checkBadgeEarned(badge, makeStats({ streakDays: 30 }))).toBe(true);
  });
});

// ── speed ─────────────────────────────────────────────────────────────────────

describe('checkBadgeEarned — speed', () => {
  const badge: BadgeDef = {
    id: 'speed-demon',
    name: 'Speed Demon',
    description: 'Solve 10 problems in under 30 seconds each',
    icon: '⚡',
    criteria: { type: 'speed', count: 10, maxSeconds: 30 },
  };

  it('returns false when fastProblems is 0', () => {
    expect(checkBadgeEarned(badge, makeStats({ fastProblems: 0 }))).toBe(false);
  });

  it('returns false when fastProblems is 9', () => {
    expect(checkBadgeEarned(badge, makeStats({ fastProblems: 9 }))).toBe(false);
  });

  it('returns true when fastProblems equals 10', () => {
    expect(checkBadgeEarned(badge, makeStats({ fastProblems: 10 }))).toBe(true);
  });

  it('returns true when fastProblems exceeds 10', () => {
    expect(checkBadgeEarned(badge, makeStats({ fastProblems: 25 }))).toBe(true);
  });
});

// ── perfect ───────────────────────────────────────────────────────────────────

describe('checkBadgeEarned — perfect', () => {
  const badge: BadgeDef = {
    id: 'perfect-score',
    name: 'Perfect Score',
    description: 'Complete a topic level with 100% accuracy',
    icon: '💯',
    criteria: { type: 'perfect', count: 1 },
  };

  it('returns false when perfectLevels is 0', () => {
    expect(checkBadgeEarned(badge, makeStats({ perfectLevels: 0 }))).toBe(false);
  });

  it('returns true when perfectLevels equals 1', () => {
    expect(checkBadgeEarned(badge, makeStats({ perfectLevels: 1 }))).toBe(true);
  });

  it('returns true when perfectLevels exceeds 1', () => {
    expect(checkBadgeEarned(badge, makeStats({ perfectLevels: 3 }))).toBe(true);
  });
});

// ── time_of_day ───────────────────────────────────────────────────────────────

describe('checkBadgeEarned — time_of_day', () => {
  const badge: BadgeDef = {
    id: 'night-owl',
    name: 'Night Owl',
    description: 'Practice after 8 PM',
    icon: '🦉',
    criteria: { type: 'time_of_day', after: 20 },
  };

  it('returns false when currentHour is 19 (before 8 PM)', () => {
    expect(checkBadgeEarned(badge, makeStats({ currentHour: 19 }))).toBe(false);
  });

  it('returns false when currentHour is exactly 20 (not strictly after)', () => {
    expect(checkBadgeEarned(badge, makeStats({ currentHour: 20 }))).toBe(false);
  });

  it('returns true when currentHour is 21', () => {
    expect(checkBadgeEarned(badge, makeStats({ currentHour: 21 }))).toBe(true);
  });

  it('returns true when currentHour is 23', () => {
    expect(checkBadgeEarned(badge, makeStats({ currentHour: 23 }))).toBe(true);
  });
});

// ── coach_uses ────────────────────────────────────────────────────────────────

describe('checkBadgeEarned — coach_uses', () => {
  const badge: BadgeDef = {
    id: 'help-squad',
    name: 'Help Squad',
    description: 'Use AI coach 10 times',
    icon: '🤖',
    criteria: { type: 'coach_uses', count: 10 },
  };

  it('returns false when coachUses is 0', () => {
    expect(checkBadgeEarned(badge, makeStats({ coachUses: 0 }))).toBe(false);
  });

  it('returns false when coachUses is 9', () => {
    expect(checkBadgeEarned(badge, makeStats({ coachUses: 9 }))).toBe(false);
  });

  it('returns true when coachUses equals 10', () => {
    expect(checkBadgeEarned(badge, makeStats({ coachUses: 10 }))).toBe(true);
  });

  it('returns true when coachUses exceeds 10', () => {
    expect(checkBadgeEarned(badge, makeStats({ coachUses: 15 }))).toBe(true);
  });
});

// ── photo_uses ────────────────────────────────────────────────────────────────

describe('checkBadgeEarned — photo_uses', () => {
  const badge: BadgeDef = {
    id: 'photo-analyst',
    name: 'Photo Analyst',
    description: 'Use homework photo helper 5 times',
    icon: '📸',
    criteria: { type: 'photo_uses', count: 5 },
  };

  it('returns false when photoUses is 0', () => {
    expect(checkBadgeEarned(badge, makeStats({ photoUses: 0 }))).toBe(false);
  });

  it('returns false when photoUses is 4', () => {
    expect(checkBadgeEarned(badge, makeStats({ photoUses: 4 }))).toBe(false);
  });

  it('returns true when photoUses equals 5', () => {
    expect(checkBadgeEarned(badge, makeStats({ photoUses: 5 }))).toBe(true);
  });

  it('returns true when photoUses exceeds 5', () => {
    expect(checkBadgeEarned(badge, makeStats({ photoUses: 8 }))).toBe(true);
  });
});

// ── quiz_complete ─────────────────────────────────────────────────────────────

describe('checkBadgeEarned — quiz_complete', () => {
  const badge: BadgeDef = {
    id: 'test-ready',
    name: 'Test Ready',
    description: 'Complete 3 test prep quizzes',
    icon: '📋',
    criteria: { type: 'quiz_complete', count: 3 },
  };

  it('returns false when quizComplete is 0', () => {
    expect(checkBadgeEarned(badge, makeStats({ quizComplete: 0 }))).toBe(false);
  });

  it('returns false when quizComplete is 2', () => {
    expect(checkBadgeEarned(badge, makeStats({ quizComplete: 2 }))).toBe(false);
  });

  it('returns true when quizComplete equals 3', () => {
    expect(checkBadgeEarned(badge, makeStats({ quizComplete: 3 }))).toBe(true);
  });

  it('returns true when quizComplete exceeds 3', () => {
    expect(checkBadgeEarned(badge, makeStats({ quizComplete: 10 }))).toBe(true);
  });
});

// ── all_missions ──────────────────────────────────────────────────────────────

describe('checkBadgeEarned — all_missions', () => {
  const badge: BadgeDef = {
    id: 'algebraquest-complete',
    name: 'AlgebraQuest Complete',
    description: 'Complete all 9 missions',
    icon: '🏆',
    criteria: { type: 'all_missions' },
  };

  it('returns false when completedMissions is 0', () => {
    expect(checkBadgeEarned(badge, makeStats({ completedMissions: 0 }))).toBe(false);
  });

  it('returns false when completedMissions is 8', () => {
    expect(checkBadgeEarned(badge, makeStats({ completedMissions: 8 }))).toBe(false);
  });

  it('returns true when completedMissions is exactly 9', () => {
    expect(checkBadgeEarned(badge, makeStats({ completedMissions: 9 }))).toBe(true);
  });

  it('returns true when completedMissions exceeds 9', () => {
    expect(checkBadgeEarned(badge, makeStats({ completedMissions: 11 }))).toBe(true);
  });
});

// ── getNewBadges ──────────────────────────────────────────────────────────────

describe('getNewBadges', () => {
  it('returns empty array when no badges are earned', () => {
    const stats = makeStats();
    const result = getNewBadges(badges, [], stats);
    expect(result).toEqual([]);
  });

  it('returns empty array when all earned badges are already in earnedBadgeIds', () => {
    const stats = makeStats({ completedMissions: 1 });
    const result = getNewBadges(badges, ['first-mission'], stats);
    expect(result).toEqual([]);
  });

  it('returns newly earned badges not yet in earnedBadgeIds', () => {
    const stats = makeStats({ completedMissions: 1 });
    const result = getNewBadges(badges, [], stats);
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('first-mission');
  });

  it('returns only the delta — earned but not already recorded', () => {
    // completedMissions=1 earns first-mission; streakDays=7 earns streak-7
    const stats = makeStats({ completedMissions: 1, streakDays: 7 });
    // Pretend first-mission was already saved
    const result = getNewBadges(badges, ['first-mission'], stats);
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('streak-7');
  });

  it('returns multiple new badges when multiple criteria are satisfied simultaneously', () => {
    const stats = makeStats({ completedMissions: 1, streakDays: 7 });
    const result = getNewBadges(badges, [], stats);
    const ids = result.map((b) => b.id);
    expect(ids).toContain('first-mission');
    expect(ids).toContain('streak-7');
  });

  it('returns all 9 badges when all criteria are satisfied', () => {
    const stats = makeStats({
      completedMissions: 9,
      streakDays: 7,
      fastProblems: 10,
      perfectLevels: 1,
      currentHour: 21,
      coachUses: 10,
      photoUses: 5,
      quizComplete: 3,
    });
    const result = getNewBadges(badges, [], stats);
    expect(result).toHaveLength(9);
  });

  it('works with a custom (non-default) badge list', () => {
    const custom: BadgeDef[] = [
      {
        id: 'custom-streak',
        name: 'Custom Streak',
        description: 'Test',
        icon: '🔥',
        criteria: { type: 'streak', days: 3 },
      },
    ];
    const stats = makeStats({ streakDays: 3 });
    const result = getNewBadges(custom, [], stats);
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('custom-streak');
  });
});
