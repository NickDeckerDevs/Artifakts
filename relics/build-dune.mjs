// Reads dune-audiobooks.md, updates its Summary section, and writes the book data into dune-collection.html.
// Usage: node build-dune.mjs      (all three files in the same folder, no packages needed)
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = dirname(fileURLToPath(import.meta.url));
const mdPath = join(dir, 'dune-audiobooks.md');
const htmlPath = join(dir, 'dune-collection.html');
let md = readFileSync(mdPath, 'utf8').replace(/\r\n/g, '\n');
let html = readFileSync(htmlPath, 'utf8');
const fail = (m) => { console.error('Not built: ' + m); process.exit(1); };

const section = md.split(/^## Books[ \t]*$/m)[1]?.split(/^## /m)[0];
if (!section) fail('no "## Books" section in the MD file.');

const form = md.split(/^## Gift form[ \t]*$/m)[1]?.split(/^## /m)[0] ?? '';
const formField = (k) => form.match(new RegExp(`^- ${k}:[ \\t]*(.+)$`, 'm'))?.[1].trim() ?? '';
const giftUrl = (title, asin) => {
  const message = formField('Message').replaceAll('{title}', () => title);
  if (message.length > 300) fail(`the gift message for "${title}" is over Audible's 300 characters.`);
  const q = [['giftAsin', asin], ['giftDeliveryType', formField('Email') && 'email'], ['giftRecipientEmail', formField('Email')], ['giftRecipient', formField('Recipient name')], ['giftMessage', message]];
  return 'https://www.audible.com/gift-title/create?' + q.filter(([, v]) => v).map(([k, v]) => `${k}=${encodeURIComponent(v)}`).join('&');
};

const need = ['Owned', 'Series', 'Author', 'Narrator', 'Length', 'ASIN', 'Story order', 'Written order', 'Published', 'When', 'Scene'];
const books = section.split(/^### /m).slice(1).map((block) => {
  const [title, ...rest] = block.split('\n');
  const f = {}, prose = [];
  for (const line of rest) {
    const m = line.match(/^- ([A-Za-z ]+?):\s*(.+)$/);
    if (m) f[m[1]] = m[2].trim(); else if (line.trim()) prose.push(line.trim());
  }
  const t = title.trim();
  for (const k of need) if (!f[k]) fail(`"${t}" has no ${k}.`);
  if (!/^(yes|no)$/i.test(f.Owned)) fail(`"${t}" has Owned: ${f.Owned}. Use yes or no.`);
  if (!/^[A-Z0-9]{10}$/.test(f.ASIN)) fail(`"${t}" has an ASIN that isn't 10 letters and digits.`);
  const len = f.Length.match(/^(\d+)h (\d+)m$/);
  if (!len) fail(`"${t}" has Length: ${f.Length}. Write it like 21h 02m.`);
  if (!/^(\d+|spans)$/.test(f['Story order'])) fail(`"${t}" needs a number or "spans" for Story order.`);
  if (!/^\d+$/.test(f['Written order'])) fail(`"${t}" needs a number for Written order.`);
  if (f['Gift priority'] && !/^\d+$/.test(f['Gift priority'])) fail(`"${t}" needs a number for Gift priority.`);
  if (!prose.length) fail(`"${t}" has no summary.`);
  return {
    title: t, owned: /^yes$/i.test(f.Owned), series: f.Series, author: f.Author, narrator: f.Narrator,
    length: f.Length, minutes: len[1] * 60 + +len[2], asin: f.ASIN,
    story: f['Story order'] === 'spans' ? null : +f['Story order'], written: +f['Written order'],
    gift: f['Gift priority'] ? +f['Gift priority'] : null,
    year: +f.Published, when: f.When, scene: f.Scene, summary: prose.join(' '), giftUrl: giftUrl(t, f.ASIN),
  };
});
for (const k of ['story', 'written', 'gift', 'asin']) {
  const seen = new Map();
  for (const b of books) {
    if (b[k] === null) continue;
    if (seen.has(b[k])) fail(`"${b.title}" and "${seen.get(b[k])}" share the same ${k} value (${b[k]}).`);
    seen.set(b[k], b.title);
  }
}

const time = (l) => { const m = l.reduce((a, b) => a + b.minutes, 0); return `${Math.floor(m / 60)}h ${String(m % 60).padStart(2, '0')}m`; };
const own = books.filter((b) => b.owned), miss = books.filter((b) => !b.owned).sort((a, b) => (a.gift ?? 1e3 + a.written) - (b.gift ?? 1e3 + b.written));
const list = (l, url) => l.length ? l.map((b) => `- [${b.title}](${url(b)}) (${b.series}), ${b.length}`).join('\n') : '- None';
const summary = `<!-- SUMMARY:START (written by build-dune.mjs, do not edit) -->
## Summary

I own ${own.length} of ${books.length} (${time(own)}). Missing ${miss.length} (${time(miss)}).

**Own**

${list(own, (b) => 'https://www.audible.com/webplayer?asin=' + b.asin)}

**Missing, in gift order**

${list(miss, (b) => 'https://nickdeckerdevs.github.io/Artifakts/relics/dune-collection.html?v=5#missing/gift/' + b.asin)}
<!-- SUMMARY:END -->`;
const sumRe = /<!-- SUMMARY:START[\s\S]*?<!-- SUMMARY:END -->/;
if (!sumRe.test(md)) fail('the SUMMARY markers are gone from the MD file.');

const dataRe = /(<script id="books" type="application\/json">)[\s\S]*?(<\/script>)/;
if (!dataRe.test(html)) fail('the book data tag is gone from the HTML file.');
const json = '[\n' + books.map((b) => JSON.stringify(b)).join(',\n').replace(/</g, '\\u003c') + '\n]';
writeFileSync(mdPath, md.replace(sumRe, () => summary));
writeFileSync(htmlPath, html.replace(dataRe, (_, a, z) => a + json + z));
console.log(`Built dune-collection.html: ${own.length} to listen to, ${miss.length} missing.`);
