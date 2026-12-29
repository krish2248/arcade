// Shared page chrome for every hub page: header (nav, theme, mute), footer, analytics hook.
import '@fontsource-variable/space-grotesk';
import '@fontsource-variable/inter';
import './kit/arcade.css';
import './styles.css';
import { HUB_THEMES, initTheme, isMuted, setMuted, setTheme, sfx, onThemeChange } from './kit/kit';
import { track } from './analytics';

const BASE = import.meta.env.BASE_URL;

// Cross-document view transitions reject their promises when a navigation interrupts them;
// that is expected, so swallow it instead of surfacing an unhandled rejection.
type VT = { ready: Promise<unknown>; finished: Promise<unknown>; updateCallbackDone: Promise<unknown> };
const quiet = (e: Event) => {
  const vt = (e as Event & { viewTransition?: VT | null }).viewTransition;
  if (vt) for (const p of [vt.ready, vt.finished, vt.updateCallbackDone]) p?.catch(() => {});
};
addEventListener('pageswap', quiet);
addEventListener('pagereveal', quiet);
const NAV = [
  ['', 'Games'],
  ['leaderboards/', 'Leaderboards'],
  ['profile/', 'Profile'],
  ['about/', 'About'],
] as const;

export function mountShell(active: string): void {
  initTheme('arcade', 'dark');
  const header = document.createElement('header');
  header.className = 'site-head';
  header.innerHTML = `
    <a class="logo" href="${BASE}" aria-label="Krish's Arcade — home">
      <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true"><rect x="2" y="8" width="28" height="18" rx="6" fill="none" stroke="currentColor" stroke-width="2.5"/><circle cx="10" cy="17" r="2.4" fill="currentColor"/><path d="M20 15.5h6M23 12.5v6" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg>
      <span>Krish's <b>Arcade</b></span>
    </a>
    <nav aria-label="Main"><ul>${NAV.map(([href, label]) => `<li><a href="${BASE}${href}"${href === active ? ' aria-current="page"' : ''}>${label}</a></li>`).join('')}</ul></nav>
    <div class="head-tools">
      <label class="sr-only" for="theme-pick">Theme</label>
      <select id="theme-pick">${HUB_THEMES.map((t) => `<option value="${t.id}">${t.label}</option>`).join('')}</select>
      <button class="btn btn-ghost btn-icon" id="mute" type="button"></button>
    </div>`;
  document.body.prepend(header);
  const pick = header.querySelector<HTMLSelectElement>('#theme-pick')!;
  const cur = document.documentElement.dataset.theme ?? 'dark';
  pick.value = HUB_THEMES.some((t) => t.id === cur) ? cur : 'dark';
  pick.addEventListener('change', () => {
    const go = () => setTheme('arcade', pick.value);
    const d = document as Document & { startViewTransition?: (cb: () => void) => { finished: Promise<void>; ready: Promise<void> } };
    if (d.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) d.startViewTransition(go).ready.catch(() => {}); // rejects when a newer transition replaces it
    else go();
    track('theme_changed', { theme: pick.value });
  });
  onThemeChange((t) => (pick.value = t));
  const mute = header.querySelector<HTMLButtonElement>('#mute')!;
  const paint = () => {
    const m = isMuted();
    mute.setAttribute('aria-pressed', String(m));
    mute.setAttribute('aria-label', m ? 'Unmute sound' : 'Mute sound');
    mute.innerHTML = m
      ? '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 9h4l5-4v14l-5-4H4z"/><path d="M17 9l5 6M22 9l-5 6" stroke="currentColor" stroke-width="2"/></svg>'
      : '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  };
  paint();
  mute.addEventListener('click', () => {
    setMuted(!isMuted());
    paint();
    sfx.click();
  });

  const footer = document.createElement('footer');
  footer.className = 'site-foot';
  footer.innerHTML = `<p>Made by <a href="https://github.com/krish2248">Krish Soni</a>. Every game is open source.</p>
    <p><a href="${BASE}about/">About</a> · <a href="${BASE}privacy/">Privacy</a> · <a href="${BASE}imprint/">Imprint</a> · <a href="https://github.com/krish2248/arcade">Source</a></p>`;
  document.body.append(footer);
}
