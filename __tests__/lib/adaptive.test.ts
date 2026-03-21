import { describe, it, expect } from 'vitest';
import { getNextLevel } from '@/lib/adaptive';

describe('getNextLevel', () => {
  it('levels up after 3 correct in a row', () => {
    expect(getNextLevel(2, [true, true, true])).toBe(3);
  });

  it('levels up from level 1 after 3 correct', () => {
    expect(getNextLevel(1, [true, true, true])).toBe(2);
  });

  it('does not exceed max level 5 on level up', () => {
    expect(getNextLevel(5, [true, true, true])).toBe(5);
  });

  it('levels down after 2 wrong in a row', () => {
    expect(getNextLevel(3, [true, false, false])).toBe(2);
  });

  it('levels down after exactly last 2 false', () => {
    expect(getNextLevel(4, [false, false])).toBe(3);
  });

  it('does not go below min level 1 on level down', () => {
    expect(getNextLevel(1, [false, false])).toBe(1);
  });

  it('stays same on mixed results', () => {
    expect(getNextLevel(3, [true, false, true])).toBe(3);
  });

  it('stays same when only 1 correct', () => {
    expect(getNextLevel(2, [true])).toBe(2);
  });

  it('stays same when only 1 wrong', () => {
    expect(getNextLevel(2, [false])).toBe(2);
  });

  it('stays same when 2 correct but not 3', () => {
    expect(getNextLevel(3, [false, true, true])).toBe(3);
  });

  it('levels up only checks last 3 results', () => {
    // More than 3 results, last 3 are all true
    expect(getNextLevel(2, [false, true, true, true])).toBe(3);
  });

  it('levels down only checks last 2 results', () => {
    // More than 2 results, last 2 are both false
    expect(getNextLevel(3, [true, true, false, false])).toBe(2);
  });
});
