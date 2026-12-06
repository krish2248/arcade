import { mountShell } from './shell';
import { games } from './games.js';
import { store } from './kit/kit';
import type { GameProgress } from './kit/kit';
import { accountsEnabled } from './accounts';

mountShell('leaderboards/');
const BASE = import.meta.env.BASE_URL;
const progress = store.get<Record<string, GameProgress>>('arcade:progress', {});
const ago = (t?: number) => {
  if (!t) return '—';
  const d = Math.floor((Date.now() - t) / 86400000);
  return d === 0 ? 'today' : d === 1 ? 'yesterday' : `${d} days ago`;
};
document.querySelector<HTMLElement>('#mine')!.innerHTML = `<thead><tr><th scope="col">Game</th><th scope="col">Your best</th><th scope="col">Played</th><th scope="col">Daily streak</th><th scope="col">Last played</th></tr></thead><tbody>${games
  .map((g) => {
    const p = progress[g.progressId] ?? {};
    return `<tr><th scope="row"><a href="${BASE}play/${g.id}/">${g.name}</a></th><td>${p.best ?? '—'}</td><td class="num">${p.played ?? 0}</td><td class="num">${g.daily ? `${p.streak ?? 0}${p.streak ? ' 🔥' : ''}` : '—'}</td><td>${ago(p.lastPlayed)}</td></tr>`;
  })
  .join('')}</tbody>`;
document.querySelector<HTMLElement>('#global')!.innerHTML = accountsEnabled()
  ? '<p>Loading global boards…</p>'
  : `<p>Global daily, weekly and all-time boards open together with optional accounts. Until then nothing about you leaves your browser — the table above is stored only on this device.</p>`;
