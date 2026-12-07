import { describe, expect, it } from 'vitest';
import { ACHIEVEMENTS, XP_RULES, level, xp } from '../src/xp';
import { games } from '../src/games.js';

describe('xp and levels', () => {
  it('is zero for a new visitor', () => expect(xp({})).toBe(0));
  it('counts tried games, plays and streaks', () => {
    expect(xp({ dice: { played: 3 }, connect4: { played: 1, streak: 2 } })).toBe(2 * XP_RULES.perGameTried + 4 * XP_RULES.perGamePlayed + 2 * XP_RULES.perStreakDay);
  });
  it('levels cost 100 more each', () => {
    expect(level(0)).toEqual({ level: 1, into: 0, need: 100 });
    expect(level(100).level).toBe(2);
    expect(level(299).level).toBe(2);
    expect(level(300)).toEqual({ level: 3, into: 0, need: 300 });
  });
});

describe('achievements', () => {
  it('unlock from progress', () => {
    const p = { a: {}, b: {}, c: { streak: 3, dailyDone: '2026-12-07' }, rpsls: { best: 'Randomness 84/100' } };
    const got = ACHIEVEMENTS.filter((a) => a.done(p)).map((a) => a.id);
    expect(got).toEqual(expect.arrayContaining(['first', 'explorer', 'daily', 'streak3', 'random']));
    expect(got).not.toContain('all');
  });
});

describe('game catalogue', () => {
  it('has unique ids and https urls', () => {
    expect(new Set(games.map((g) => g.id)).size).toBe(games.length);
    for (const g of games) expect(g.url).toMatch(/^https:\/\/krish2248\.github\.io\/.+\/$/);
  });
});
