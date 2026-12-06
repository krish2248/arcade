// /play/<game>/: the game's own deployed build in a frame (same origin, so theme, mute and
// progress are shared), plus the how-to-play article that is already in the static HTML.
import { mountShell } from './shell';
import { games } from './games.js';
import { previews } from './previews';
import { store } from './kit/kit';
import type { GameProgress } from './kit/kit';
import { track } from './analytics';

mountShell('');
const BASE = import.meta.env.BASE_URL;
const id = document.body.dataset.game!;
const g = games.find((x) => x.id === id)!;
const stage = document.querySelector<HTMLElement>('#stage')!;
const frameWrap = document.querySelector<HTMLElement>('.frame')!;

function load() {
  if (frameWrap.querySelector('iframe')) return;
  const f = document.createElement('iframe');
  f.src = g.url;
  f.title = `${g.name} — game`;
  f.allow = 'fullscreen; autoplay; clipboard-write; web-share';
  frameWrap.querySelector('.poster')?.remove();
  frameWrap.append(f);
  track('game_start', { game: id });
  f.addEventListener('load', () => f.focus());
}
const poster = frameWrap.querySelector<HTMLButtonElement>('.poster');
poster?.insertAdjacentHTML('afterbegin', `<span class="pv">${previews[g.preview]}</span>`);
poster?.addEventListener('click', load);
// load automatically once the page is idle — never blocks first paint
const idle = (window as unknown as { requestIdleCallback?: (cb: () => void) => void }).requestIdleCallback ?? ((cb: () => void) => setTimeout(cb, 300));
idle(load);

document.querySelector('#fullscreen')?.addEventListener('click', () => {
  load();
  void stage.requestFullscreen?.().catch(() => window.open(g.url, '_blank'));
});

// keep the "your best" line fresh when the game updates progress (storage events fire across frames)
const bestEl = document.querySelector<HTMLElement>('#your-best')!;
const paintBest = () => {
  const p = store.get<Record<string, GameProgress>>('arcade:progress', {})[g.progressId];
  bestEl.textContent = p?.best ? `Your best: ${p.best}` : p?.played ? `Played ${p.played}×` : '';
};
paintBest();
addEventListener('storage', (e) => e.key === 'arcade:progress' && paintBest());

// more games
document.querySelector<HTMLElement>('#more')!.innerHTML = games
  .filter((x) => x.id !== id)
  .map((x) => `<li><a class="mini card" href="${BASE}play/${x.id}/" style="--game:${x.accent}"><span class="pv">${previews[x.preview]}</span><span><b>${x.name}</b><small>${x.genre}</small></span></a></li>`)
  .join('');
