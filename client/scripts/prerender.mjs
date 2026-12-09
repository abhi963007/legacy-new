// Static pre-rendering: writes a full HTML file (content + per-page meta) for every route.
import fs from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');

const siteUrl = (() => {
  const m = fs.readFileSync(path.join(dist, 'index.html'), 'utf-8').match(/rel="canonical" href="([^"]+?)\/?"/);
  return m ? m[1] : 'https://anandahomes.co.in';
})();
const apartments = JSON.parse(fs.readFileSync(path.join(root, 'src/data/apartments.json'), 'utf-8'));
const BRAND = 'The Legacey by Ananda Homes';
const HOME_DESC =
  'An 18.1-acre, 12-tower G+22 luxury gated community with two 1 Lakh+ sft clubhouses in Manikonda, Hyderabad. TS RERA No: P02400008615.';

const pages = [
  { url: '/', title: `${BRAND} — Luxury Residences in Manikonda, Hyderabad`, desc: `${BRAND} — ${HOME_DESC}` },
  { url: '/apartments', title: `2, 2.5 & 3 BHK Residences — ${BRAND}`, desc: `Explore ${apartments.length} residences — 2, 2.5 and 3 BHK homes across 12 towers at ${BRAND}, Manikonda, Hyderabad.` },
  { url: '/contact', title: `Contact & Site Visit — ${BRAND}`, desc: `Book a site visit or call the sales team for ${BRAND}, Manikonda, Hyderabad. RERA P02400008615.` },
  ...apartments.map((a) => ({
    url: `/apartments/${a.id}`,
    title: `${a.typeLabel} ${a.id} — ${a.interiorArea} — ${BRAND}`,
    desc: `${a.description} ${a.interiorArea}, ${a.block}.`,
    image: a.cardImage,
  })),
];

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf-8');
const { render } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);

const setMeta = (html, re, replacement) => (re.test(html) ? html.replace(re, replacement) : html);

for (const page of pages) {
  const full = siteUrl + (page.url === '/' ? '/' : page.url);
  let html = template;
  html = setMeta(html, /<title>[\s\S]*?<\/title>/, `<title>${esc(page.title)}</title>`);
  html = setMeta(html, /(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${esc(page.desc)}$2`);
  html = setMeta(html, /(<meta property="og:title" content=")[^"]*(")/, `$1${esc(page.title)}$2`);
  html = setMeta(html, /(<meta\s+property="og:description"\s+content=")[^"]*(")/, `$1${esc(page.desc)}$2`);
  html = setMeta(html, /(<meta property="og:url" content=")[^"]*(")/, `$1${full}$2`);
  html = setMeta(html, /(<link rel="canonical" href=")[^"]*(")/, `$1${full}$2`);
  html = html.replace('<div id="root"></div>', `<div id="root">${render(page.url)}</div>`);
  const out = page.url === '/' ? path.join(dist, 'index.html') : path.join(dist, page.url, 'index.html');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
}
fs.rmSync(ssrDir, { recursive: true, force: true });
console.log(`Pre-rendered ${pages.length} pages`);
