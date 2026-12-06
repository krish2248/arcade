import { mountShell } from './shell';
import { games } from './games.js';
import { store, toast, sfx } from './kit/kit';
import type { GameProgress } from './kit/kit';
import { ACHIEVEMENTS, XP_RULES, level, xp } from './xp';
import { accountsEnabled } from './accounts';

mountShell('profile/');
const AVATARS = ['🦊', '🐼', '🐸', '🦉', '🐙', '🦄', '🐲', '🤖', '👾', '🎃', '🐧', '🦁'];
const prof = store.get<{ name: string; avatar: string }>('arcade:profile', { name: 'Guest', avatar: '👾' });
const $ = <T extends HTMLElement>(s: string) => document.querySelector<T>(s)!;

function render() {
  const progress = store.get<Record<string, GameProgress>>('arcade:progress', {});
  const x = xp(progress);
  const lv = level(x);
  $('#avatar').textContent = prof.avatar;
  $('#name').textContent = prof.name;
  $('#level').textContent = `Level ${lv.level} · ${x.toLocaleString('en-GB')} XP`;
  $('#lvbar').innerHTML = `<i style="width:${(lv.into / lv.need) * 100}%"></i>`;
  $('#lvbar').setAttribute('aria-valuenow', String(lv.into));
  $('#lvbar').setAttribute('aria-valuemax', String(lv.need));
  $('#lvnext').textContent = `${lv.need - lv.into} XP to level ${lv.level + 1}`;
  const got = ACHIEVEMENTS.filter((a) => a.done(progress)).length;
  $('#ach-count').textContent = `${got} of ${ACHIEVEMENTS.length}`;
  $('#achievements').innerHTML = ACHIEVEMENTS.map((a) => {
    const done = a.done(progress);
    return `<li class="ach card${done ? ' got' : ''}"><span class="ico" aria-hidden="true">${done ? a.icon : '🔒'}</span><b>${a.name}</b><small>${a.how}</small><span class="sr-only">${done ? 'unlocked' : 'locked'}</span></li>`;
  }).join('');
  $('#stats').innerHTML = `<thead><tr><th scope="col">Game</th><th scope="col">Played</th><th scope="col">Best</th><th scope="col">XP</th></tr></thead><tbody>${games
    .map((g) => {
      const p = progress[g.progressId];
      const gx = p ? xp({ [g.progressId]: p }) : 0;
      return `<tr><th scope="row">${g.name}</th><td class="num">${p?.played ?? 0}</td><td>${p?.best ?? '—'}</td><td class="num">${gx}</td></tr>`;
    })
    .join('')}</tbody>`;
}
$('#xp-rules').textContent = `+${XP_RULES.perGameTried} XP for each game you try, +${XP_RULES.perGamePlayed} per game or round played, +${XP_RULES.perStreakDay} per day of a daily-puzzle streak, +${XP_RULES.dailyToday} for a daily solved today.`;
$('#avatars').innerHTML = AVATARS.map((a) => `<button type="button" class="av" aria-pressed="${a === prof.avatar}" aria-label="Avatar ${a}">${a}</button>`).join('');
$('#avatars').addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest<HTMLButtonElement>('button');
  if (!b) return;
  prof.avatar = b.textContent!;
  store.set('arcade:profile', prof);
  $('#avatars').querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  sfx.click();
  render();
});
const nameInput = $<HTMLInputElement>('#name-input');
nameInput.value = prof.name;
nameInput.addEventListener('change', () => {
  prof.name = nameInput.value.trim().slice(0, 24) || 'Guest';
  store.set('arcade:profile', prof);
  render();
  toast('Name saved');
});
$('#export').addEventListener('click', () => {
  const data = { profile: prof, progress: store.get('arcade:progress', {}), exported: new Date().toISOString() };
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
  a.download = 'arcade-progress.json';
  a.click();
  URL.revokeObjectURL(a.href);
});
$<HTMLInputElement>('#import').addEventListener('change', async (e) => {
  const file = (e.target as HTMLInputElement).files?.[0];
  if (!file) return;
  try {
    const data = JSON.parse(await file.text()) as { profile?: typeof prof; progress?: Record<string, GameProgress> };
    if (!data.progress || typeof data.progress !== 'object') throw new Error('no progress');
    const cur = store.get<Record<string, GameProgress>>('arcade:progress', {});
    for (const [k, v] of Object.entries(data.progress)) {
      const c = cur[k] ?? {};
      cur[k] = { ...c, ...v, played: Math.max(c.played ?? 0, v.played ?? 0), streak: Math.max(c.streak ?? 0, v.streak ?? 0) };
    }
    store.set('arcade:progress', cur);
    if (data.profile) Object.assign(prof, data.profile), store.set('arcade:profile', prof);
    render();
    toast('Progress imported');
  } catch {
    toast('That file is not an arcade progress export');
  }
});
$('#account').innerHTML = accountsEnabled()
  ? '<button class="btn btn-primary" id="signin">Sign in to sync</button>'
  : '<p>You are playing as a guest: everything is saved in this browser. Use <b>Export</b> to move your progress to another device. Optional accounts with sync and global leaderboards are coming.</p>';
render();
