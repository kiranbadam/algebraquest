import { describe, it, expect } from 'vitest';
import { calculateXP, getRank, RANK_THRESHOLDS } from '@/lib/xp';

describe('calculateXP', () => {
  it('returns 0 for a wrong answer', () => {
    expect(calculateXP({ correct: false, timeSeconds: 10, hintsUsed: 0 })).toBe(0);
  });

  it('returns 0 for wrong answer even with fast time and no hints', () => {
    expect(calculateXP({ correct: false, timeSeconds: 5, hintsUsed: 0 })).toBe(0);
  });

  it('returns base 10 for a correct answer with hints and slow time', () => {
    expect(calculateXP({ correct: true, timeSeconds: 60, hintsUsed: 1 })).toBe(10);
  });

  it('adds 5 speed bonus when timeSeconds < 30', () => {
    expect(calculateXP({ correct: true, timeSeconds: 29, hintsUsed: 1 })).toBe(15);
  });

  it('does not add speed bonus when timeSeconds === 30', () => {
    expect(calculateXP({ correct: true, timeSeconds: 30, hintsUsed: 1 })).toBe(10);
  });

  it('adds 5 no-hints bonus when hintsUsed === 0', () => {
    expect(calculateXP({ correct: true, timeSeconds: 60, hintsUsed: 0 })).toBe(15);
  });

  it('does not add no-hints bonus when hintsUsed > 0', () => {
    expect(calculateXP({ correct: true, timeSeconds: 60, hintsUsed: 2 })).toBe(10);
  });

  it('adds both bonuses for correct, fast, no-hints', () => {
    expect(calculateXP({ correct: true, timeSeconds: 10, hintsUsed: 0 })).toBe(20);
  });

  it('adds speed bonus but not no-hints bonus when hints used', () => {
    expect(calculateXP({ correct: true, timeSeconds: 15, hintsUsed: 1 })).toBe(15);
  });

  it('adds no-hints bonus but not speed bonus when slow', () => {
    expect(calculateXP({ correct: true, timeSeconds: 45, hintsUsed: 0 })).toBe(15);
  });
});

describe('getRank', () => {
  it('returns "Junior Agent" at 0 XP', () => {
    expect(getRank(0)).toBe('Junior Agent');
  });

  it('returns "Junior Agent" at 499 XP', () => {
    expect(getRank(499)).toBe('Junior Agent');
  });

  it('returns "Field Agent" at 500 XP', () => {
    expect(getRank(500)).toBe('Field Agent');
  });

  it('returns "Field Agent" at 1499 XP', () => {
    expect(getRank(1499)).toBe('Field Agent');
  });

  it('returns "Senior Agent" at 1500 XP', () => {
    expect(getRank(1500)).toBe('Senior Agent');
  });

  it('returns "Senior Agent" at 2999 XP', () => {
    expect(getRank(2999)).toBe('Senior Agent');
  });

  it('returns "Special Agent" at 3000 XP', () => {
    expect(getRank(3000)).toBe('Special Agent');
  });

  it('returns "Special Agent" at 4999 XP', () => {
    expect(getRank(4999)).toBe('Special Agent');
  });

  it('returns "Director" at 5000 XP', () => {
    expect(getRank(5000)).toBe('Director');
  });

  it('returns "Director" at very high XP', () => {
    expect(getRank(99999)).toBe('Director');
  });
});

describe('RANK_THRESHOLDS', () => {
  it('is an array', () => {
    expect(Array.isArray(RANK_THRESHOLDS)).toBe(true);
  });

  it('has 5 entries', () => {
    expect(RANK_THRESHOLDS).toHaveLength(5);
  });

  it('each entry has min and label properties', () => {
    for (const entry of RANK_THRESHOLDS) {
      expect(entry).toHaveProperty('min');
      expect(entry).toHaveProperty('label');
    }
  });

  it('first threshold starts at 0 with label "Junior Agent"', () => {
    expect(RANK_THRESHOLDS[0]).toEqual({ min: 0, label: 'Junior Agent' });
  });

  it('last threshold starts at 5000 with label "Director"', () => {
    const last = RANK_THRESHOLDS[RANK_THRESHOLDS.length - 1];
    expect(last).toEqual({ min: 5000, label: 'Director' });
  });
});
