// XP, levels and achievements — computed from the cross-game progress record every game writes
// (localStorage 'arcade:progress'). Guests get all of it; accounts would sync the same numbers.
import type { GameProgress } from './kit/kit';
import { todayKey } from './kit/kit';

export type Progress = Record<string, GameProgress>;

export const XP_RULES = {
  perGamePlayed: 10, // each finished game/round/roll counted by the game ('played')
  perGameTried: 100, // first time you open each game
  perStreakDay: 25, // current daily-puzzle streak, per day
  dailyToday: 50, // a daily puzzle solved today
};

export function xp(p: Progress): number {
  let total = 0;
  for (const g of Object.values(p)) {
    total += XP_RULES.perGameTried;
    total += Math.min(g.played ?? 0, 2000) * XP_RULES.perGamePlayed;
    total += (g.streak ?? 0) * XP_RULES.perStreakDay;
    if (g.dailyDone === todayKey()) total += XP_RULES.dailyToday;
  }
  return total;
}

/** Level n needs 100·n·(n−1)/2·… — each level costs 100 XP more than the last. */
export function level(x: number): { level: number; into: number; need: number } {
  let lv = 1;
  let floor = 0;
  let step = 100;
  while (x >= floor + step) {
    floor += step;
    step += 100;
    lv++;
  }
  return { level: lv, into: x - floor, need: step };
}

export interface Achievement {
  id: string;
  name: string;
  how: string;
  icon: string;
  done: (p: Progress) => boolean;
}

const played = (p: Progress) => Object.values(p).reduce((s, g) => s + (g.played ?? 0), 0);
export const ACHIEVEMENTS: Achievement[] = [
  { id: 'first', name: 'Insert coin', how: 'Play any game', icon: '🪙', done: (p) => Object.keys(p).length > 0 },
  { id: 'explorer', name: 'Explorer', how: 'Try 3 different games', icon: '🧭', done: (p) => Object.keys(p).length >= 3 },
  { id: 'all', name: 'Completionist', how: 'Try all 6 games', icon: '🏆', done: (p) => Object.keys(p).length >= 6 },
  { id: 'fifty', name: 'Regular', how: 'Play 50 games or rounds in total', icon: '🎮', done: (p) => played(p) >= 50 },
  { id: 'hundreds', name: 'Arcade rat', how: 'Play 500 games or rounds in total', icon: '🐀', done: (p) => played(p) >= 500 },
  { id: 'daily', name: 'Daily habit', how: 'Solve a daily puzzle', icon: '📅', done: (p) => Object.values(p).some((g) => g.dailyDone) },
  { id: 'streak3', name: 'On fire', how: 'Reach a 3-day daily streak', icon: '🔥', done: (p) => Object.values(p).some((g) => (g.streak ?? 0) >= 3) },
  { id: 'streak7', name: 'Unstoppable', how: 'Reach a 7-day daily streak', icon: '☄️', done: (p) => Object.values(p).some((g) => (g.streak ?? 0) >= 7) },
  { id: 'story', name: 'Storyteller', how: 'Finish a Fork & Lantern story', icon: '📖', done: (p) => /ending/.test(p['text-adventure']?.best ?? '') },
  { id: 'random', name: 'Truly random', how: 'Score 80+ on the RPSLS randomness meter', icon: '🎲', done: (p) => Number(/(\d+)\/100/.exec(p.rpsls?.best ?? '')?.[1] ?? 0) >= 80 },
];
