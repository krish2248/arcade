import { defineConfig } from 'vite';
import { readdirSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const pages: Record<string, string> = { home: resolve(__dirname, 'index.html') };
for (const p of ['leaderboards', 'profile', 'about', 'privacy', 'imprint']) pages[p] = resolve(__dirname, `${p}/index.html`);
if (existsSync('play')) for (const g of readdirSync('play')) pages[`play-${g}`] = resolve(__dirname, `play/${g}/index.html`);

export default defineConfig({
  base: '/arcade/',
  build: { rollupOptions: { input: pages }, target: 'es2022' },
});
