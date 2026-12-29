// Generates /play/<id>/index.html for every game (SEO head, JSON-LD, article), the static pages'
// shared <head>, sitemap.xml, robots.txt and Open Graph images. Run before `vite build`.
import { mkdirSync, writeFileSync, readFileSync, existsSync } from 'node:fs';
import sharp from 'sharp';
import { games, SITE } from '../src/games.js';

const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
export const THEME_BOOT = `<script>document.documentElement.dataset.theme='dark';try{var t=JSON.parse(localStorage.getItem('arcade:theme')||'null');if(['dark','light'].indexOf(t)>=0)document.documentElement.dataset.theme=t}catch(e){}
for(const t of['pageswap','pagereveal'])addEventListener(t,e=>{const v=e.viewTransition;if(v)for(const p of[v.ready,v.finished,v.updateCallbackDone])p&&p.catch(()=>{})})</script>`;
const head = ({ title, description, path, image = 'og/arcade.png', extra = '' }) => `<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${SITE}${path}">
<link rel="icon" href="/arcade/icon.svg" type="image/svg+xml">
<meta property="og:type" content="website"><meta property="og:site_name" content="Krish's Arcade">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${SITE}${path}"><meta property="og:image" content="${SITE}${image}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0d0d0d">
${THEME_BOOT}${extra}`;

function ogSvg(title, sub, accent) {
  const t = esc(title);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0d0d0d"/><stop offset="1" stop-color="#1a1a1a"/></linearGradient></defs>
<rect width="1200" height="630" fill="url(#g)"/><circle cx="1040" cy="120" r="260" fill="${accent}" opacity="0.18"/><circle cx="1100" cy="560" r="180" fill="#4caf70" opacity="0.10"/>
<rect x="80" y="90" width="84" height="56" rx="16" fill="none" stroke="${accent}" stroke-width="8"/><circle cx="108" cy="118" r="8" fill="${accent}"/><path d="M134 118h18M143 109v18" stroke="${accent}" stroke-width="8" stroke-linecap="round"/>
<text x="186" y="132" font-family="Segoe UI, Arial, sans-serif" font-size="36" font-weight="700" fill="#c4c4c4">Krish's Arcade</text>
<text x="80" y="${t.length > 22 ? 330 : 350}" font-family="Segoe UI, Arial, sans-serif" font-size="${t.length > 22 ? 78 : 96}" font-weight="800" fill="#f0f0f0">${t}</text>
<text x="80" y="440" font-family="Segoe UI, Arial, sans-serif" font-size="34" fill="#c4c4c4">${esc(sub)}</text>
<text x="80" y="560" font-family="Segoe UI, Arial, sans-serif" font-size="28" fill="${accent}">Free · in your browser · no sign-up</text></svg>`;
}

mkdirSync('public/og', { recursive: true });
await sharp(Buffer.from(ogSvg("Krish's Arcade", `${games.length} free browser games, one place`, '#4caf70'))).png().toFile('public/og/arcade.png');

for (const g of games) {
  const dir = `play/${g.id}`;
  mkdirSync(dir, { recursive: true });
  await sharp(Buffer.from(ogSvg(g.name, g.tagline.length > 60 ? g.genre : g.tagline, g.accent))).png().toFile(`public/og/${g.id}.png`);
  const ld = { '@context': 'https://schema.org', '@type': 'VideoGame', name: g.name, description: g.description, url: `${SITE}play/${g.id}/`, genre: g.genre, gamePlatform: 'Web browser', applicationCategory: 'Game', operatingSystem: 'Any', isAccessibleForFree: true, author: { '@type': 'Person', name: 'Krish Soni' }, offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' } };
  const html = `<!doctype html>
<html lang="en">
<head>
${head({ title: `${g.name} — play free online | Krish's Arcade`, description: g.description, path: `play/${g.id}/`, image: `og/${g.id}.png`, extra: `\n<script type="application/ld+json">${JSON.stringify(ld)}</script>` })}
</head>
<body data-game="${g.id}" style="--game:${g.accent}">
<main class="wrap play">
  <div class="play-head">
    <div><p class="eyebrow">${esc(g.genre)}</p><h1>${esc(g.name)}</h1><p class="lede">${esc(g.tagline)}</p></div>
    <div class="play-tools"><span id="your-best" class="chip"></span><button class="btn" id="fullscreen" type="button">⛶ Full screen</button><a class="btn" href="${g.url}" target="_blank" rel="noopener">Open in new tab ↗</a></div>
  </div>
  <section id="stage" class="stage card" aria-label="${esc(g.name)}">
    <div class="frame"><button class="poster" type="button"><b>▶ Play ${esc(g.name)}</b></button></div>
  </section>
  <article class="article card">${g.article}
    <p class="src">Open source: <a href="https://github.com/${g.repo}">github.com/${g.repo}</a></p>
  </article>
  <section aria-labelledby="more-h"><h2 id="more-h">More games</h2><ul id="more" class="more"></ul></section>
</main>
<script type="module" src="/src/play.ts"></script>
</body>
</html>
`;
  writeFileSync(`${dir}/index.html`, html);
}

// static pages get their <head> injected between markers
for (const [file, meta] of Object.entries({
  'index.html': { title: "Krish's Arcade — free browser games: Connect 4, Ultimate Tic-Tac-Toe, stories and more", description: `Play ${games.length} free browser games — Connect 4 with a perfect solver, Ultimate Tic-Tac-Toe, Rock Paper Scissors Lizard Spock, 3D dice, interactive fiction and 2048. Daily puzzles, streaks and one profile across every game.`, path: '' },
  'leaderboards/index.html': { title: "Leaderboards — Krish's Arcade", description: 'Your best results in every game of the arcade.', path: 'leaderboards/' },
  'profile/index.html': { title: "Your profile — Krish's Arcade", description: 'XP, level, achievements and stats across every game.', path: 'profile/' },
  'about/index.html': { title: "About — Krish's Arcade", description: 'Who makes these games, how they are built, and how they are funded.', path: 'about/' },
  'privacy/index.html': { title: "Privacy — Krish's Arcade", description: 'What this site stores and sends: progress in your browser only, no cookies, no tracking.', path: 'privacy/' },
  'imprint/index.html': { title: "Imprint — Krish's Arcade", description: 'Impressum / legal notice.', path: 'imprint/' },
})) {
  if (!existsSync(file)) continue;
  const src = readFileSync(file, 'utf8');
  const out = src.replace(/<!-- head -->[\s\S]*?<!-- \/head -->/, `<!-- head -->\n${head(meta)}\n<!-- /head -->`);
  writeFileSync(file, out);
}

const urls = ['', 'leaderboards/', 'about/', ...games.map((g) => `play/${g.id}/`)];
writeFileSync('public/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${SITE}${u}</loc></url>`).join('\n')}\n</urlset>\n`);
writeFileSync('public/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE}sitemap.xml\n`);
console.log(`generated ${games.length} play pages, OG images, sitemap`);
