// Small animated SVG previews for the game cards (CSS-animated, paused under reduced motion).
export const previews: Record<string, string> = {
  connect4: `<svg viewBox="0 0 140 100" aria-hidden="true"><rect x="10" y="14" width="120" height="82" rx="8" class="pv-board"/>${[0, 1, 2, 3, 4, 5, 6]
    .map((c) => [0, 1, 2, 3, 4].map((r) => `<circle cx="${22 + c * 16}" cy="${26 + r * 16}" r="6" class="pv-hole"/>`).join(''))
    .join('')}<circle cx="70" cy="90" r="6" class="pv-p1 pv-drop1"/><circle cx="86" cy="90" r="6" class="pv-p2 pv-drop2"/><circle cx="70" cy="74" r="6" class="pv-p1 pv-drop3"/><circle cx="54" cy="90" r="6" class="pv-p2 pv-drop4"/></svg>`,
  ttt: `<svg viewBox="0 0 140 100" aria-hidden="true"><g class="pv-grid">${[0, 1, 2]
    .map((i) => `<rect x="${24 + i * 32}" y="4" width="28" height="28" rx="4"/><rect x="${24 + i * 32}" y="36" width="28" height="28" rx="4"/><rect x="${24 + i * 32}" y="68" width="28" height="28" rx="4"/>`)
    .join('')}</g><rect x="56" y="36" width="28" height="28" rx="4" class="pv-active"/><path d="M62 42l16 16M78 42L62 58" class="pv-x pv-draw1"/><circle cx="102" cy="18" r="8" class="pv-o pv-draw2"/><path d="M30 74l16 16M46 74L30 90" class="pv-x pv-draw3"/></svg>`,
  rpsls: `<svg viewBox="0 0 140 100" aria-hidden="true"><g class="pv-cycle" font-size="34" text-anchor="middle"><text x="70" y="64" class="c1">✊</text><text x="70" y="64" class="c2">✋</text><text x="70" y="64" class="c3">✌️</text><text x="70" y="64" class="c4">🦎</text><text x="70" y="64" class="c5">🖖</text></g><path d="M20 84h100" class="pv-meter"/><path d="M20 84h70" class="pv-meter-fill"/></svg>`,
  dice: `<svg viewBox="0 0 140 100" aria-hidden="true"><g class="pv-die"><path d="M70 10l34 20v40L70 90 36 70V30z" class="pv-d20"/><path d="M70 10l-16 34h32zM36 30l18 14M104 30L86 44M54 44l16 30 16-30M36 70l18-26M104 70L86 44M70 90V74" class="pv-edges"/><text x="70" y="64" text-anchor="middle" class="pv-num">20</text></g></svg>`,
  story: `<svg viewBox="0 0 140 100" aria-hidden="true"><rect x="16" y="12" width="108" height="76" rx="6" class="pv-page"/><path d="M28 30h84M28 42h70M28 54h78" class="pv-line pv-type"/><rect x="28" y="64" width="40" height="14" rx="4" class="pv-choice c1"/><rect x="72" y="64" width="40" height="14" rx="4" class="pv-choice c2"/></svg>`,
  '2048': `<svg viewBox="0 0 140 100" aria-hidden="true"><rect x="30" y="6" width="80" height="88" rx="8" class="pv-board"/>${[0, 1, 2, 3]
    .map((r) => [0, 1, 2, 3].map((c) => `<rect x="${35 + c * 18.5}" y="${12 + r * 20}" width="16" height="17" rx="3" class="pv-cell"/>`).join(''))
    .join('')}<g class="pv-slide"><rect x="35" y="72" width="16" height="17" rx="3" class="pv-tile"/><text x="43" y="84" text-anchor="middle" class="pv-tnum">2</text></g><rect x="90.5" y="72" width="16" height="17" rx="3" class="pv-tile pv-merge"/><text x="98.5" y="84" text-anchor="middle" class="pv-tnum pv-merge">4</text></svg>`,
};
