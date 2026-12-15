// Content regression check for the public site. No dependencies: `node tests/content-check.mjs [rootDir]`.
// Fails (exit 1) if retired facts, placeholders or unconfirmed claims reappear on public pages,
// if a confirmed owner fact goes missing, or if an internal link / #anchor points nowhere.
// Facts source: owner confirmations relayed 2026-12-13 (see docs/memory/site-facts.md).
import { readFileSync, existsSync } from 'node:fs';
import { join, resolve } from 'node:path';

const root = resolve(process.argv[2] || '.');
const PUBLIC = ['index', 'the-estate', 'villas', 'villa-caritas', 'villa-gaudium', 'experiences', 'gallery', 'booking', 'enquiry', 'contact', '404'].map(p => p + '.html');
const INDEXABLE = PUBLIC.filter(f => f !== '404.html');
const SHIPPED_EXTRA = ['site.js', 'enquiry.js', 'enquiry.php', 'sitemap.xml'];

const failures = [];
const fail = (msg) => failures.push(msg);
const read = (f) => readFileSync(join(root, f), 'utf8');

const files = {};
for (const f of [...PUBLIC, ...SHIPPED_EXTRA]) {
  if (!existsSync(join(root, f))) { fail(`missing file: ${f}`); continue; }
  files[f] = read(f);
}

// 1. Retired facts, placeholders and unconfirmed claims — must not appear anywhere shipped.
const BANNED = [
  [/Pax Ranch House/i, 'old brand name (now "Pax Ranch")'],
  [/Main House/i, 'old house name'],
  [/\bCottage\b/i, 'old house name'],
  [/Exclusive Use|Whole Estate|exclusive-use|exclusive use/i, 'Exclusive Use (owner: removed for now)'],
  [/722\s?000\s?000|254722000000|wa\.me\//i, 'placeholder phone / WhatsApp number'],
  [/\bchef\b|housekeep/i, 'unconfirmed staffing claim'],
  [/\bsleeps\b|up to \d+ guests/i, 'unconfirmed guest capacity'],
  [/\$\s?1,?450|\$\s?1,?050|\$\s?5,?800|\$\$\$/, 'old price'],
  [/Boran/i, 'wrong cattle breed (Ankole is confirmed)'],
  [/2,000 acres|one-acre|one acre/i, 'acreage other than the confirmed 30'],
  [/farmhouse/i, 'old "farmhouse" wording'],
  [/lorem/i, 'lorem ipsum'],
  [/East Africa Traveller|Safari Journal|Town (&amp;|&) Country/i, 'invented press names'],
  [/within 24 hours/i, 'unconfirmed response-time promise'],
  [/walking safari|day excursion|Lake Nakuru|Aberdare|Elmenteita|massage|yoga/i, 'unconfirmed experience'],
  [/Guest Journal, 2025/i, 'invented testimonial'],
  [/nl-form|newsletter/i, 'newsletter form with no backend'],
  [/pax-logo-transparent-500\.png|paxranch-logo\.png|pax-logo-\d+\.png|pax-badge\.svg/, 'old logo file (lettering reads "PAX RANCH HOUSE"); use images/logo/pax-ranch-logo.svg'],
];
for (const [f, src] of Object.entries(files)) {
  for (const [re, why] of BANNED) {
    const m = src.match(re);
    if (m) fail(`${f}: contains "${m[0]}" (${why})`);
  }
}

// 2. Links: nothing may point at retired or hidden pages; every internal link and #anchor must resolve.
const ids = {};
for (const f of PUBLIC) if (files[f]) ids[f] = new Set([...files[f].matchAll(/\sid="([^"]+)"/g)].map(m => m[1]));
for (const f of [...PUBLIC, 'sitemap.xml']) {
  const src = files[f];
  if (!src) continue;
  if (/(farmhouses|dining|journal)\.html/.test(src)) fail(`${f}: links to a retired/hidden page (farmhouses/dining/journal)`);
  for (const m of src.matchAll(/href="([^"#?:]+\.html)(\?[^"#]*)?(#[^"]*)?"/g)) {
    const target = m[1].replace(/^\//, '');   // 404.html uses root-relative links
    const frag = m[3];
    if (!PUBLIC.includes(target)) { fail(`${f}: link to non-public page ${target}`); continue; }
    if (frag && frag.length > 1 && ids[target] && !ids[target].has(frag.slice(1))) fail(`${f}: anchor ${target}${frag} has no matching id`);
  }
}

// 3. Confirmed owner facts must be present where guests look for them.
const REQUIRED = {
  'villas.html': ['Villa Caritas', 'Villa Gaudium', 'five bedrooms', 'en-suite master bedroom', 'private pool', 'fireplace', 'families and groups', 'USD 1,000', 'Serenitas', 'Bonitas', 'Fidelitas', 'Q1 2027', 'not yet available to book'],
  'index.html': ['Pax Ranch', 'thirty acres', 'Villa Caritas', 'Villa Gaudium', 'USD 1,000', 'Ankole', 'Horse riding', 'quad bik'],
  'the-estate.html': ['30-acre estate', 'Gilgil', 'Ankole', 'entrance'],
  'experiences.html': ['Horse riding', 'Quad biking', 'Ankole cattle'],
  'booking.html': ['USD 1,000', 'per villa, per night', 'by email', 'Kenyan shillings', 'US dollars'],
  'villa-caritas.html': ['<h1>Villa Caritas</h1>', 'five bedrooms', 'en-suite master bedroom', 'private pool', 'fireplace', 'families and groups', 'USD 1,000', 'Kenyan shillings', 'US dollars', 'enquiry.html?house=caritas', 'villa-gaudium.html', 'not yet available to book'],
  'villa-gaudium.html': ['<h1>Villa Gaudium</h1>', 'five bedrooms', 'en-suite master bedroom', 'private pool', 'fireplace', 'families and groups', 'USD 1,000', 'Kenyan shillings', 'US dollars', 'enquiry.html?house=gaudium', 'villa-caritas.html', 'not yet available to book'],
};
for (const [f, needles] of Object.entries(REQUIRED)) {
  const src = (files[f] || '').toLowerCase();
  for (const n of needles) if (!src.includes(n.toLowerCase())) fail(`${f}: missing confirmed fact "${n}"`);
}

// 3a. SEO basics on every indexable page (from the 2026-12-13 audit). Lengths are what Google
//     shows without truncation; the ranges are deliberately a little loose.
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"');
for (const f of INDEXABLE) {
  const src = files[f] || '';
  const title = decode((src.match(/<title>([^<]*)<\/title>/) || [, ''])[1]);
  if (title.length < 30 || title.length > 65) fail(`${f}: <title> is ${title.length} chars (want 30-65): "${title}"`);
  const desc = decode((src.match(/<meta name="description" content="([^"]*)"/) || [, ''])[1]);
  if (desc.length < 110 || desc.length > 165) fail(`${f}: meta description is ${desc.length} chars (want 110-165)`);
  const h1s = (src.match(/<h1[\s>]/g) || []).length;
  if (h1s !== 1) fail(`${f}: has ${h1s} <h1> elements (want exactly 1)`);
  const want = f === 'index.html' ? 'https://paxranch.com/' : `https://paxranch.com/${f}`;
  const canon = (src.match(/<link rel="canonical" href="([^"]*)"/) || [, ''])[1];
  if (canon !== want) fail(`${f}: canonical is "${canon}", want "${want}"`);
  const ogUrl = (src.match(/<meta property="og:url" content="([^"]*)"/) || [, ''])[1];
  if (ogUrl !== want) fail(`${f}: og:url "${ogUrl}" does not match the canonical`);
  if (!/name="robots" content="index, follow"/.test(src)) fail(`${f}: missing robots index,follow`);
  if (!/name="twitter:card" content="summary_large_image"/.test(src)) fail(`${f}: missing twitter:card`);
  const og = (src.match(/<meta property="og:image" content="https:\/\/paxranch\.com\/([^"]*)"/) || [, ''])[1];
  if (!og || !existsSync(join(root, og))) fail(`${f}: og:image "${og}" missing or not an existing local file`);
  if (/style="background-image/.test(src)) fail(`${f}: hero uses a CSS background image (LCP must be a real <img>)`);
}
// Structured data must parse; images need alt text and intrinsic size (CLS).
for (const f of PUBLIC) {
  const src = files[f] || '';
  for (const m of src.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(m[1]); } catch (e) { fail(`${f}: JSON-LD does not parse (${e.message})`); }
  }
  for (const m of src.matchAll(/<img\b[^>]*>/g)) {
    const tag = m[0];
    if (/id="lbImg"/.test(tag)) continue;   // lightbox placeholder, filled by JS
    if (!/\salt="/.test(tag)) fail(`${f}: <img> without alt: ${tag.slice(0, 80)}`);
    if (!/\swidth="\d+"/.test(tag) || !/\sheight="\d+"/.test(tag)) fail(`${f}: <img> without width/height: ${tag.slice(0, 80)}`);
    const srcAttr = (tag.match(/\ssrc="([^"]+)"/) || [, ''])[1].replace(/^\//, '');
    if (srcAttr && !existsSync(join(root, srcAttr))) fail(`${f}: <img> source does not exist: ${srcAttr}`);
  }
}
if (files['404.html'] && !/name="robots" content="noindex"/.test(files['404.html'])) fail('404.html: must be noindex');
if (!/ErrorDocument 404 \/404\.html/.test(existsSync(join(root, '.htaccess')) ? read('.htaccess') : '')) fail('.htaccess: missing ErrorDocument 404 /404.html');
const sm = files['sitemap.xml'] || '';
for (const f of INDEXABLE) {
  const loc = f === 'index.html' ? 'https://paxranch.com/' : `https://paxranch.com/${f}`;
  if (!sm.includes(`<loc>${loc}</loc>`)) fail(`sitemap.xml: missing ${loc}`);
}

// 3b. Every public page shows the owner-approved logo (v2, 2026-12-13) and its SVG favicon.
for (const f of PUBLIC) {
  const src = files[f] || '';
  if (!src.includes('images/logo/pax-ranch-logo.svg')) fail(`${f}: does not use the approved logo images/logo/pax-ranch-logo.svg`);
  if (!src.includes('images/logo/pax-ranch-favicon.svg')) fail(`${f}: missing the SVG favicon link`);
  for (const m of src.matchAll(/<img[^>]*pax-ranch-logo\.svg[^>]*>/g)) {
    if (!/alt="Pax Ranch"/.test(m[0])) fail(`${f}: logo <img> must have alt="Pax Ranch"`);
  }
}

// 4. The enquiry page's ?house= keys must each match a real radio option, or deep links silently preselect nothing.
const enq = files['enquiry.html'] || '';
const mapMatch = enq.match(/var map=\{([^}]*)\}/);
if (!mapMatch) fail('enquiry.html: ?house= map not found');
else {
  for (const [, key, val] of mapMatch[1].matchAll(/(\w+):'([^']+)'/g)) {
    if (!enq.includes(`type="radio" name="prop" value="${val}"`)) fail(`enquiry.html: ?house=${key} maps to "${val}" but no radio has that value`);
  }
}
for (const [f, src] of Object.entries(files)) {
  for (const m of src.matchAll(/enquiry\.html\?house=(\w+)/g)) {
    if (mapMatch && !new RegExp(`\\b${m[1]}:'`).test(mapMatch[1])) fail(`${f}: deep link ?house=${m[1]} is not a key the enquiry page knows`);
  }
}

// 5. Old Farmhouses URLs must keep working on the live (Apache) host.
const ht = existsSync(join(root, '.htaccess')) ? read('.htaccess') : '';
if (!/Redirect 301 \/farmhouses\.html \/villas\.html/.test(ht)) fail('.htaccess: missing 301 redirect from farmhouses.html to villas.html');

if (failures.length) {
  console.error(`content-check: ${failures.length} problem(s) in ${root}`);
  for (const f of failures) console.error('  - ' + f);
  process.exit(1);
}
console.log(`content-check: OK (${PUBLIC.length} public pages, ${BANNED.length} banned patterns, ${Object.values(REQUIRED).flat().length} required facts)`);
