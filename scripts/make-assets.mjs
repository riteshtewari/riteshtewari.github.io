// Generates two files from the built site using headless Microsoft Edge (or Chrome):
//   public/cv/Ritesh-Chandra-Tewari-CV.pdf  ← printed from the /cv page (no phone numbers)
//   public/og.png                          ← 1200×630 social preview card from /og
//
// Usage (from the website folder):
//   1. npm run build
//   2. npx astro preview --port 4321      (leave it running in another terminal)
//   3. node scripts/make-assets.mjs
//   4. npm run build                      (so the new files are copied into dist/)
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const BASE = process.env.SITE_PREVIEW ?? 'http://127.0.0.1:4321';
const browsers = [
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
];
const browser = browsers.find((b) => existsSync(b));
if (!browser) throw new Error('No Edge/Chrome found — set the path in scripts/make-assets.mjs');

const res = await fetch(`${BASE}/cv/`).catch(() => null);
if (!res?.ok) throw new Error(`Preview server not reachable at ${BASE}. Run "npx astro preview --port 4321" first.`);

const profileDir = mkdtempSync(join(tmpdir(), 'site-assets-'));
const common = ['--headless=new', '--disable-gpu', '--hide-scrollbars', `--user-data-dir=${profileDir}`, '--force-color-profile=srgb', '--virtual-time-budget=6000'];

const pdf = resolve('public/cv/Ritesh-Chandra-Tewari-CV.pdf');
mkdirSync(resolve('public/cv'), { recursive: true });
execFileSync(browser, [...common, '--no-pdf-header-footer', `--print-to-pdf=${pdf}`, `${BASE}/cv/`], { stdio: 'ignore' });
console.log('CV PDF  →', pdf, `${Math.round(statSync(pdf).size / 1024)} KB`);

const og = resolve('public/og.png');
execFileSync(browser, [...common, '--window-size=1200,630', '--force-device-scale-factor=1', `--screenshot=${og}`, `${BASE}/og/`], { stdio: 'ignore' });
console.log('OG card →', og, `${Math.round(statSync(og).size / 1024)} KB`);

rmSync(profileDir, { recursive: true, force: true });
