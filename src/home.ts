import { mountShell } from './shell';
import { games, stories, storyNames } from './games.js';
import type { Game } from './games.js';
import { previews } from './previews';
import { store, todayKey, hashString, sfx } from './kit/kit';
import type { GameProgress } from './kit/kit';
import { level, xp } from './xp';
import { track } from './analytics';

mountShell('');
const BASE = import.meta.env.BASE_URL;
const progress = store.get<Record<string, GameProgress>>('arcade:progress', {});
const today = todayKey();
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
const playUrl = (g: Game) => `${BASE}play/${g.id}/`;

// ---------------------------------------------------------------- hero stats
const x = xp(progress);
const lv = level(x);
const tried = Object.keys(progress).length;
const heroStats = document.querySelector<HTMLElement>('#hero-stats')!;
heroStats.innerHTML = tried
  ? `<a class="lvl card" href="${BASE}profile/"><span class="lvl-badge">Lv ${lv.level}</span><span><b>${x.toLocaleString('en-GB')} XP</b><small>${lv.need - lv.into} XP to level ${lv.level + 1}</small></span><span class="bar" role="progressbar" aria-label="Progress to next level" aria-valuemin="0" aria-valuemax="${lv.need}" aria-valuenow="${lv.into}"><i style="width:${(lv.into / lv.need) * 100}%"></i></span></a>`
  : `<p class="hint">${games.length} free browser games. No sign-up, no downloads — your progress and theme follow you from game to game.</p>`;

// ---------------------------------------------------------------- continue
const recent = Object.entries(progress)
  .filter(([, p]) => p.lastPlayed)
  .sort((a, b) => (b[1].lastPlayed ?? 0) - (a[1].lastPlayed ?? 0))[0];
const cont = document.querySelector<HTMLElement>('#continue')!;
if (recent) {
  const g = games.find((gg) => gg.progressId === recent[0]);
  if (g) {
    const p = recent[1];
    const href = p.continueUrl ? new URL(p.continueUrl, g.url).href : playUrl(g);
    cont.hidden = false;
    cont.innerHTML = `<a class="continue card" href="${esc(href)}" style="--game:${g.accent}"><span class="pv">${previews[g.preview]}</span><span><small>Continue where you left off</small><b>${esc(p.continueLabel ?? g.name)}</b>${p.best ? `<em>${esc(p.best)}</em>` : ''}</span><span class="go" aria-hidden="true">▶</span></a>`;
  }
}

// ---------------------------------------------------------------- daily strip
const storyOfDay = stories[hashString(today) % stories.length];
const ta = games.find((g) => g.id === 'text-adventure')!;
const dailies = [
  ...games
    .filter((g) => g.daily)
    .map((g) => {
      const p = progress[g.progressId] ?? {};
      const done = p.dailyDone === today;
      return { href: g.url + g.daily!.hash, title: `${g.name}`, sub: g.daily!.label, done, streak: p.streak ?? 0, accent: g.accent, id: g.id };
    }),
  { href: `${ta.url}#/play/${storyOfDay}`, title: storyNames[storyOfDay], sub: 'Story of the day', done: false, streak: 0, accent: ta.accent, id: 'story' },
];
document.querySelector<HTMLElement>('#daily')!.innerHTML = dailies
  .map(
    (d) => `<a class="daily card${d.done ? ' done' : ''}" href="${esc(d.href)}" data-track="daily_open" data-game="${d.id}" style="--game:${d.accent}">
      <small>${d.sub} · ${today}</small><b>${esc(d.title)}</b>
      <span class="state">${d.done ? '✓ Solved today' : 'Play today'}${d.streak ? ` <span class="flame" title="${d.streak}-day streak">🔥 ${d.streak}</span>` : ''}</span></a>`,
  )
  .join('');

// ---------------------------------------------------------------- game cards
const genres = ['All', ...new Set(games.map((g) => g.genre))];
const filters = document.querySelector<HTMLElement>('#filters')!;
filters.innerHTML = genres.map((g, i) => `<button type="button" class="chip-btn" aria-pressed="${i === 0}" data-genre="${g}">${g}</button>`).join('');
const grid = document.querySelector<HTMLElement>('#games')!;
grid.innerHTML = games
  .map((g) => {
    const p = progress[g.progressId];
    return `<li class="game card" data-genre="${g.genre}" style="--game:${g.accent}">
      <a href="${playUrl(g)}" class="game-link" data-track="card_open" data-game="${g.id}">
        <span class="pv">${previews[g.preview]}</span>
        <span class="meta"><span class="tags"><span class="chip">${g.genre}</span>${g.isNew ? '<span class="chip new">New</span>' : ''}</span>
        <b class="name">${g.name}</b><span class="tagline">${g.tagline}</span>
        <span class="best">${p?.best ? `Your best: <b>${esc(p.best)}</b>` : p?.played ? `Played ${p.played}×` : 'Not played yet'}</span></span>
      </a></li>`;
  })
  .join('');
filters.addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest<HTMLButtonElement>('button');
  if (!b) return;
  const go = () => {
    filters.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    grid.querySelectorAll<HTMLElement>('.game').forEach((c) => (c.hidden = b.dataset.genre !== 'All' && c.dataset.genre !== b.dataset.genre));
  };
  const d = document as Document & { startViewTransition?: (cb: () => void) => { finished: Promise<void>; ready: Promise<void> } };
  if (d.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) d.startViewTransition(go).ready.catch(() => {}); // rejects when a newer transition replaces it
  else go();
  sfx.tick();
});
grid.addEventListener('pointerenter', (e) => {
  if ((e.target as HTMLElement).classList?.contains('game')) sfx.hover();
}, true);
document.addEventListener('click', (e) => {
  const a = (e.target as HTMLElement).closest<HTMLElement>('[data-track]');
  if (a) track(a.dataset.track!, { game: a.dataset.game ?? '' });
});
