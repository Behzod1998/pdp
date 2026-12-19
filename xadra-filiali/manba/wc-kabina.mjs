// 3-qavat erkaklar hojatxonasi — kabinalar ish chizmasi (usta uchun), A3 landshaft (PDF va PNG).
// Reja, old ko'rinish (o'tish yo'lagidan), yon kesim, kesib olinadigan detallar ro'yxati. Ma'lumot — qavat3.mjs (KABINA, WC3).
//   node wc-kabina.mjs
import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { LOYIHA } from './model.mjs';
import { KABINA, WC3, DERAZA3 } from './qavat3.mjs';

const require = createRequire(import.meta.url);
let chromium;
try { ({ chromium } = require('playwright')); } catch {
  ({ chromium } = require(join(process.execPath, '../../lib/node_modules/playwright')));
}
const BU = dirname(fileURLToPath(import.meta.url));
const CHIQISH = join(BU, '..', 'chizma');

// ---------- asosiy o'lchamlar (mm) ----------
const XL = KABINA.xlar;                              // to'siqlar o'qi: 7600 … 10567, oxirgisi — sharqiy devor (11550)
const N = KABINA.soni, ESH = KABINA.eshik;
const YW = 300, YF = YW + KABINA.chuq;               // shimoliy devor ichki yuzi va kabinalar old chizig'i (1400)
const XS = WC3.kabinaSupa.x1;                        // supa boshlanishi (8600)
const SH = WC3.kabinaSupa.h, PH = WC3.supa.h;        // +0.30 (kabinalar supasi), +0.15 (o'tish supasi)
const OYOQ = 150, PAN = 1850;                        // to'siq ostidagi bo'shliq va panel balandligi (kabina polidan)
const kab = Array.from({ length: N }, (_, i) => {
  const x0 = XL[i], x1 = XL[i + 1], en = x1 - x0, yon = (en - ESH) / 2;
  return { n: i + 1, x0, x1, en, yon, pol: x0 >= XS ? SH : 0, jihoz: i === 0 ? 'unitaz' : 'chashagen' };
});
// tik to'siqlar (o'q, pastki va yuqori sathi — hojatxona polidan)
const tosiq = XL.slice(0, N).map((x, i) => {
  const chap = i > 0 ? kab[i - 1] : null, ong = kab[i];
  const yuqori = Math.max(ong.pol, chap?.pol ?? 0) + OYOQ + PAN;
  const past = Math.min(ong.pol, chap ? chap.pol : ong.pol) + OYOQ;
  return { x, past, yuqori, bal: yuqori - past };
});
const mm = v => Math.round(v);
const m2 = v => (v / 1e6).toFixed(2);

// ---------- SVG yordamchilari ----------
const F = 'font-family="Liberation Sans, Arial, sans-serif"';
const C = '#222', K = '#777';
const txt = (x, y, s, fs, o = '') => `<text x="${x}" y="${y}" font-size="${fs}" ${F} text-anchor="middle" fill="${C}" ${o}>${s}</text>`;
function zanjir(nuqtalar, y, fs, yoz = (a, b) => mm(b - a), yuqori = true) {        // gorizontal o'lcham zanjiri
  const q = [`<line x1="${nuqtalar[0]}" y1="${y}" x2="${nuqtalar.at(-1)}" y2="${y}" stroke="${K}" stroke-width="${fs * .07}"/>`];
  for (const x of nuqtalar) q.push(`<line x1="${x}" y1="${y - fs * .6}" x2="${x}" y2="${y + fs * .6}" stroke="${K}" stroke-width="${fs * .07}"/>`,
    `<line x1="${x - fs * .3}" y1="${y + fs * .3}" x2="${x + fs * .3}" y2="${y - fs * .3}" stroke="${C}" stroke-width="${fs * .14}"/>`);
  for (let i = 1; i < nuqtalar.length; i++) q.push(txt((nuqtalar[i] + nuqtalar[i - 1]) / 2, yuqori ? y - fs * .35 : y + fs * 1.1, yoz(nuqtalar[i - 1], nuqtalar[i]), fs));
  return q.join('');
}
function tikZanjir(nuqtalar, x, fs, yoz = (a, b) => mm(b - a)) {                       // vertikal o'lcham zanjiri
  const q = [`<line x1="${x}" y1="${nuqtalar[0]}" x2="${x}" y2="${nuqtalar.at(-1)}" stroke="${K}" stroke-width="${fs * .07}"/>`];
  for (const y of nuqtalar) q.push(`<line x1="${x - fs * .6}" y1="${y}" x2="${x + fs * .6}" y2="${y}" stroke="${K}" stroke-width="${fs * .07}"/>`,
    `<line x1="${x - fs * .3}" y1="${y + fs * .3}" x2="${x + fs * .3}" y2="${y - fs * .3}" stroke="${C}" stroke-width="${fs * .14}"/>`);
  for (let i = 1; i < nuqtalar.length; i++) {
    const ym = (nuqtalar[i] + nuqtalar[i - 1]) / 2;
    q.push(`<text x="${x - fs * .35}" y="${ym}" font-size="${fs}" ${F} text-anchor="middle" fill="${C}" transform="rotate(-90 ${x - fs * .35} ${ym})">${yoz(nuqtalar[i - 1], nuqtalar[i])}</text>`);
  }
  return q.join('');
}
const sath = (x, y, s, fs, chapga = false) => `<path d="M${x},${y} l${-fs * .45},${-fs * .55} h${fs * .9} Z" fill="none" stroke="${C}" stroke-width="${fs * .08}"/>
  <line x1="${x}" y1="${y - fs * .55}" x2="${x + (chapga ? -1 : 1) * fs * 3.2}" y2="${y - fs * .55}" stroke="${C}" stroke-width="${fs * .06}"/>
  <text x="${x + (chapga ? -1 : 1) * fs * .6}" y="${y - fs * .75}" font-size="${fs}" ${F} fill="${C}" text-anchor="${chapga ? 'end' : 'start'}">${s}</text>`;
const svg = (vb, mashtab, ichi) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb.join(' ')}" width="${vb[2] / mashtab}mm" height="${vb[3] / mashtab}mm">
  <defs><pattern id="shtrix" width="80" height="80" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="80" stroke="#555" stroke-width="12"/></pattern>
  <pattern id="gisht" width="120" height="120" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="120" stroke="#b07a55" stroke-width="10"/></pattern></defs>${ichi}</svg>`;

// ---------- 1. reja (shimol tepada) ----------
function reja(M) {
  const q = [];
  const R = (x1, x2, y1, y2, a) => `<rect x="${x1}" y="${y1}" width="${x2 - x1}" height="${y2 - y1}" ${a}/>`;
  // pol zonalari
  q.push(R(6100, 11550, 300, 3150, 'fill="#fff"'));
  q.push(R(WC3.supa.x1, WC3.supa.x2, WC3.supa.y1, WC3.supa.y2, 'fill="#e3eef6"'));
  q.push(R(XS, 11550, YW, YF, 'fill="#cddfec"'));
  // devorlar
  const devor = 'fill="url(#shtrix)" stroke="#333" stroke-width="14"';
  q.push(R(5750, 11850, 0, 300, devor), R(11550, 11850, 0, 3400, devor), R(6100, 11550, 3150, 3400, devor));
  q.push(R(5750, 6100, 0, 1450, devor), R(5750, 6100, 2350, 3400, devor));
  for (const d of DERAZA3.filter(d => d.wc)) {      // derazalar
    if (d.y2 <= 300) q.push(R(d.x1, d.x2, 90, 210, 'fill="#fff" stroke="#333" stroke-width="10"'), `<line x1="${d.x1}" y1="150" x2="${d.x2}" y2="150" stroke="#333" stroke-width="10"/>`);
    else q.push(R(11640, 11760, d.y1, d.y2, 'fill="#fff" stroke="#333" stroke-width="10"'), `<line x1="11700" y1="${d.y1}" x2="11700" y2="${d.y2}" stroke="#333" stroke-width="10"/>`);
  }
  // kirish eshigi (koridorga ochiladi)
  q.push(`<line x1="5750" y1="1450" x2="4850" y2="1450" stroke="#6f6a63" stroke-width="16"/><path d="M4850,1450 A900,900 0 0 0 5750,2350" fill="none" stroke="#6f6a63" stroke-width="8" stroke-dasharray="40 30"/>`);
  // quyma rakovina, stoyak, taxorat lotogi
  q.push(R(WC3.quyma.x1, WC3.quyma.x2, WC3.quyma.y1, WC3.quyma.y2, 'rx="30" fill="#f7f6f2" stroke="#9aa3ad" stroke-width="12"'));
  WC3.rakovina.forEach(([x, y]) => q.push(`<ellipse cx="${x}" cy="${y + 40}" rx="190" ry="150" fill="#eef2f5" stroke="#b9c1ca" stroke-width="8"/>`));
  q.push(R(WC3.stoyak.x1, WC3.stoyak.x2, WC3.stoyak.y1, WC3.stoyak.y2, 'fill="#b8bfc6" stroke="#555" stroke-width="10"'));
  const tl = WC3.taxorat;
  q.push(R(tl.x1, tl.x2, tl.y1, tl.y2, 'fill="#d6dde3" stroke="#7d8a96" stroke-width="10"'), R(tl.x1 + tl.uch, tl.x2, tl.y1 + tl.lab, tl.y2, 'fill="#eef3f6" stroke="#9aa3ad" stroke-width="6"'));
  // jihozlar
  WC3.unitaz.forEach(([x, y]) => q.push(R(x - 190, x + 190, YW, YW + 170, 'rx="30" fill="#fff" stroke="#555" stroke-width="10"'), `<ellipse cx="${x}" cy="${y + 80}" rx="190" ry="260" fill="#fff" stroke="#555" stroke-width="10"/>`));
  WC3.chashagen.forEach(([x, y]) => q.push(R(x - 230, x + 230, y - 300, y + 300, 'rx="90" fill="#fff" stroke="#555" stroke-width="10"'), `<ellipse cx="${x}" cy="${y - 40}" rx="120" ry="170" fill="#eef2f5" stroke="#777" stroke-width="8"/>`));
  WC3.mustahab.forEach(([x, y]) => q.push(`<circle cx="${x - 40}" cy="${y}" r="45" fill="#cfd6dc" stroke="#555" stroke-width="8"/>`));
  // to'siqlar va old panellar (qalin, rangli — usta yasaydigan qism)
  const HPL = 'fill="#5d6b7a" stroke="#2b3138" stroke-width="6"';
  for (const t of tosiq) q.push(R(t.x - 20, t.x + 20, YW, YF, HPL));
  for (const k of kab) {
    q.push(R(k.x0, k.x0 + k.yon, YF - 40, YF, HPL), R(k.x1 - k.yon, k.x1, YF - 40, YF, HPL));
    const a = k.x0 + k.yon, b = k.x1 - k.yon;                 // eshik: ilgagi chapda (g'arbda), tashqariga (o'tishga) ochiladi
    q.push(`<rect x="${a}" y="${YF}" width="40" height="${ESH}" fill="#8e9baa" stroke="#2b3138" stroke-width="6"/>`,
      `<path d="M${a},${YF + ESH} A${ESH},${ESH} 0 0 0 ${b},${YF}" fill="none" stroke="#5d6b7a" stroke-width="8" stroke-dasharray="40 30"/>`);
    q.push(txt((k.x0 + k.x1) / 2, YW + 200, `K${k.n}`, 190, 'font-weight="700"'));
    q.push(txt((k.x0 + k.x1) / 2, 1250, k.jihoz, 120, 'fill="#444"'));
  }
  // yozuvlar
  q.push(txt(6840, 1150, 'quyma rakovina 1.50', 130), txt(10100, 2200, "o'tish (supa +0.15)", 140), txt(7000, 2200, 'pol ±0.00', 140));
  q.push(txt(10175, 2990, "taxorat lotogi", 120), txt(5925, 1900, 'kirish eshigi', 110, 'transform="rotate(-90 5925 1900)"'));
  q.push(sath(XS + 150, 1120, '+0.30', 120), sath(XS + 150, 1900, '+0.15', 120), sath(6400, 1900, '±0.00', 120));
  // o'lcham zanjirlari
  q.push(zanjir([6100, ...XL], -280, 150), zanjir([6100, XL[0], 11550], -620, 150, (a, b) => b - a === 1500 ? '1500 (rakovina zonasi)' : `${b - a} (4 kabina, to'siq o'qlari)`));
  q.push(tikZanjir([YW, YF, tl.y1, 3150], 12150, 150, (a, b) => ({ 1100: '1100 kabina', 1330: "1330 o'tish", 420: '420' })[b - a] ?? (b - a)));
  q.push(zanjir([6100, XS, 11550], 3650, 150, (a, b) => b - a === 2500 ? '2500 (eshikdan supagacha)' : `${b - a} supa`, false));
  q.push(zanjir(kab.flatMap(k => [k.x0, k.x0 + k.yon, k.x1 - k.yon]).concat(11550), YF + ESH + 250, 110, (a, b) => mm(b - a), false));
  return svg([5300, -900, 7250, 4850], M, q.join(''));
}

// ---------- 2. old ko'rinish (o'tish yo'lagidan, shimolga qarab) ----------
function old(M) {
  const q = [], Z = z => -z;
  const R = (x1, x2, z1, z2, a) => `<rect x="${x1}" y="${Z(z2)}" width="${x2 - x1}" height="${z2 - z1}" ${a}/>`;
  // devor (orqa fon), supa yuzlari
  q.push(R(7580, 11550, 0, 2600, 'fill="#f4f2ee"'));
  q.push(R(11550, 11750, -150, 2600, 'fill="url(#shtrix)" stroke="#333" stroke-width="10"'));
  q.push(R(7300, 11750, -150, 0, 'fill="url(#shtrix)" stroke="none"'));
  q.push(R(XS, 11550, 0, PH, 'fill="#e3eef6" stroke="#7d8a96" stroke-width="8"'), R(XS, 11550, PH, SH, 'fill="url(#gisht)" stroke="#b07a55" stroke-width="8"'));
  q.push(`<line x1="7300" y1="0" x2="11550" y2="0" stroke="#333" stroke-width="12"/>`);
  q.push(R(7300, 7580, 700, 850, 'fill="#f7f6f2" stroke="#9aa3ad" stroke-width="8"'));        // quyma rakovina uchi
  const HPL = 'fill="#7b8896" stroke="#2b3138" stroke-width="8"', ESHR = 'fill="#a3afbb" stroke="#2b3138" stroke-width="8"';
  for (const k of kab) {
    const z1 = k.pol + OYOQ, z2 = k.pol + OYOQ + PAN, a = k.x0 + k.yon, b = k.x1 - k.yon;
    q.push(R(k.x0 + 20, a, z1, z2, HPL), R(b, k.x1 - (k.n === N ? 0 : 20), z1, z2, HPL), R(a + 4, b - 4, z1, z2, ESHR));
    q.push(R(b - 110, b - 60, z1 + 950, z1 + 1050, 'fill="#c9ccce" stroke="#555" stroke-width="5"'));                 // qulf (band/bo'sh)
    [z1 + 200, z2 - 200].forEach(z => q.push(R(a + 4, a + 34, z - 50, z + 50, 'fill="#c9ccce" stroke="#555" stroke-width="5"')));   // petlyalar
    q.push(txt((a + b) / 2, Z(z1 + 1400), `K${k.n}`, 170, 'font-weight="700" fill="#fff"'), txt((a + b) / 2, Z(z1 + 1200), k.jihoz, 110, 'fill="#fff"'));
    [k.x0 + k.yon / 2, k.x1 - k.yon / 2].forEach(x => q.push(R(x - 18, x + 18, k.pol, z1, 'fill="#c9ccce" stroke="#555" stroke-width="5"')));   // oyoqchalar
  }
  for (const t of tosiq) q.push(R(t.x - 20, t.x + 20, t.past, t.yuqori, 'fill="#2b3138"'));
  // yuqori xrom quvur
  q.push(R(XL[0], XS, 1985, 2015, 'fill="#c9ccce" stroke="#555" stroke-width="5"'), R(XS, 11550, SH + 1985, SH + 2015, 'fill="#c9ccce" stroke="#555" stroke-width="5"'));
  // o'lchamlar
  q.push(zanjir(kab.flatMap(k => [k.x0, k.x0 + k.yon, k.x1 - k.yon]).concat(11550), Z(-420), 120, (a, b) => mm(b - a), false));
  q.push(tikZanjir([0, OYOQ, OYOQ + PAN].map(Z), 7380, 120, (a, b) => mm(Math.abs(b - a))));
  q.push(tikZanjir([0, SH, SH + OYOQ, SH + OYOQ + PAN].map(Z), 11900, 110, (a, b) => mm(Math.abs(b - a))));
  q.push(sath(7700, 0, '±0.00', 110), sath(XS + 60, Z(PH), '+0.15', 110), sath(XS + 60, Z(SH), '+0.30', 110));
  q.push(sath(XL[0] + 60, Z(2000), '+2.00', 110), sath(11450, Z(SH + 2000), '+2.30', 110, true));
  return svg([7050, -2650, 5000, 3250], M, q.join(''));
}

// ---------- 3. yon kesim (K3 orqali, sharqqa qarab) ----------
function kesim(M) {
  const q = [], Z = z => -z, k = kab[2];
  const R = (y1, y2, z1, z2, a) => `<rect x="${y1}" y="${Z(z2)}" width="${y2 - y1}" height="${z2 - z1}" ${a}/>`;
  q.push(R(0, YW, -150, 3000, 'fill="url(#shtrix)" stroke="#333" stroke-width="10"'));                            // shimoliy devor
  const der = 'fill="#fff" stroke="#333" stroke-width="8"';
  q.push(R(90, 210, 1850, 2550, der), `<line x1="150" y1="${Z(1850)}" x2="150" y2="${Z(2550)}" stroke="#333" stroke-width="8"/>`);
  q.push(R(YW, 2100, -150, 0, 'fill="url(#shtrix)"'), `<line x1="${YW}" y1="0" x2="2100" y2="0" stroke="#333" stroke-width="12"/>`);
  q.push(R(YW, YF, 0, SH, 'fill="url(#gisht)" stroke="#b07a55" stroke-width="8"'), R(YF, 2100, 0, PH, 'fill="#e3eef6" stroke="#7d8a96" stroke-width="8"'));
  q.push(R(YW + 120, YW + 720, SH - 60, SH, 'fill="#fff" stroke="#555" stroke-width="8"'));                       // chashagen (supaga botirilgan)
  q.push(R(YW + 20, YF - 40, SH + OYOQ, SH + OYOQ + PAN, 'fill="#7b8896" stroke="#2b3138" stroke-width="8"'));   // to'siq (yon ko'rinish)
  q.push(R(YW, YW + 20, SH + OYOQ + 100, SH + OYOQ + 400, 'fill="#c9ccce" stroke="#555" stroke-width="5"'), R(YW, YW + 20, SH + 1300, SH + 1600, 'fill="#c9ccce" stroke="#555" stroke-width="5"'));  // devorga burchak
  q.push(R(YF - 40, YF, SH + OYOQ, SH + OYOQ + PAN, 'fill="#2b3138"'), R(YF - 80, YF - 44, SH, SH + OYOQ, 'fill="#c9ccce" stroke="#555" stroke-width="5"'));
  q.push(`<circle cx="${YF - 20}" cy="${Z(SH + 2000)}" r="20" fill="#c9ccce" stroke="#555" stroke-width="5"/>`);
  q.push(`<path d="M${YF},${Z(SH + OYOQ + PAN)} L${YF + ESH * .5},${Z(SH + OYOQ + PAN)} L${YF + ESH * .5},${Z(SH + OYOQ)} L${YF},${Z(SH + OYOQ)}" fill="none" stroke="#5d6b7a" stroke-width="8" stroke-dasharray="40 30"/>`);
  q.push(txt(YF + 165, Z(SH + 1100), 'eshik', 85, 'fill="#5d6b7a"'), txt(YF + 165, Z(SH + 990), 'tashqa-', 85, 'fill="#5d6b7a"'), txt(YF + 165, Z(SH + 880), 'riga', 85, 'fill="#5d6b7a"'));
  q.push(R(YW, YW + 60, SH + 700, SH + 900, 'fill="#cfd6dc" stroke="#555" stroke-width="5"'));                    // mustahab (taxminiy)
  q.push(zanjir([YW, YF], Z(-380), 110, () => '1100', false), tikZanjir([SH, SH + OYOQ, SH + OYOQ + PAN].map(Z), 1950, 110, (a, b) => mm(Math.abs(b - a))));
  q.push(sath(YW + 150, Z(SH), '+0.30', 100), sath(YF + 120, Z(PH), '+0.15', 100), txt(820, Z(2620), 'deraza tokchasi +1.85', 90), `<line x1="220" y1="${Z(1850)}" x2="420" y2="${Z(2580)}" stroke="#555" stroke-width="6"/>`);
  return svg([-150, -2700, 2250, 3250], M, q.join(''));
}

// ---------- detallar ro'yxati ----------
const satr = [];
for (const t of tosiq.map(t => ({ ...t, chuq: KABINA.chuq - 40 })))  satr.push([`Yon to'siq (x = ${(t.x / 1000).toFixed(2)})`, 1, `${t.chuq} × ${t.bal}`, t.chuq * t.bal, t.past === OYOQ && t.yuqori > OYOQ + PAN ? 'pastki poldan, supa yonidan; tepasi +2.30' : (t.past > OYOQ ? 'supada (+0.30)' : 'pastki polda')]);
const yonlar = {};
for (const k of kab) { const w = mm(k.yon); yonlar[w] = (yonlar[w] || 0) + 2; }
for (const [w, n] of Object.entries(yonlar)) satr.push([`Old panel (eshik yonida)`, n, `${w} × ${PAN}`, n * w * PAN, w == mm(kab[0].yon) ? 'K1' : 'K2–K4']);
satr.push(['Eshik', N, `${ESH - 8} × ${PAN}`, N * (ESH - 8) * PAN, "tashqariga ochiladi, ilgagi chapda"]);
const jamiM2 = satr.reduce((s, r) => s + r[3], 0);

const CSS = `
@page { size: 420mm 297mm; margin: 0 }
* { box-sizing: border-box; margin: 0; padding: 0 }
body { font-family: 'Liberation Sans', Arial, sans-serif; color: #222; }
.varaq { width: 420mm; height: 297mm; padding: 6mm 7mm; background: #fff; overflow: hidden; }
header { display: flex; justify-content: space-between; align-items: flex-end; height: 11mm; }
header .brend { font-size: 8pt; color: #6b6b6b; font-weight: 700; }
header h1 { font-size: 15pt; color: #1f1f1f; }
header .ong { text-align: right; font-size: 7.2pt; color: #555; }
.asosiy { display: grid; grid-template-columns: 250mm 1fr; gap: 5mm; margin-top: 1.5mm; }
h2 { font-size: 9.5pt; color: #1f1f1f; margin: .8mm 0 .6mm; } h2 small { font-weight: 400; color: #666; font-size: 7pt; }
svg { display: block; }
.past { display: grid; grid-template-columns: auto auto; gap: 4mm; align-items: start; }
table { width: 100%; border-collapse: collapse; font-size: 7.2pt; margin-top: 1mm; }
td, th { padding: .6mm .9mm; border-bottom: .2mm solid #ddd; text-align: left; vertical-align: top; }
th { background: #f1f0ed; } td.r { text-align: right; white-space: nowrap; } tr.jami td { font-weight: 700; border-top: .3mm solid #999; }
.izoh { font-size: 7.1pt; color: #333; line-height: 1.42; } .izoh p { margin-bottom: 1.1mm; } .izoh b { color: #1f1f1f; }
.render img { width: 100%; border-radius: 1mm; display: block; margin-top: 1.5mm; }
`;

const RENDER = join(CHIQISH, '3d', 'Xadra_3-qavat_3D_WC-panel-4_profil-kumush_4-hojatxona-taxorat.jpg');
const html = async () => `<!doctype html><html lang="uz"><head><meta charset="utf-8"><title>WC kabinalar</title><style>${CSS}</style></head><body>
<section class="varaq">
  <header>
    <div><div class="brend">${LOYIHA.brend} · ${LOYIHA.filial}</div><h1>3-qavat erkaklar hojatxonasi — kabinalar ish chizmasi (usta uchun)</h1></div>
    <div class="ong">${LOYIHA.versiya} · 09.12.2026<br>O'lchamlar mm; to'siqlar o'qidan (o'rtasidan). Joyida tekshiriladi.</div>
  </header>
  <div class="asosiy">
    <div>
      <h2>1. Reja <small>— 1:30, shimol tepada (derazali devor). Kabina to'siqlari to'q rangda; eshiklar ochiq holatda (tashqariga, punktir)</small></h2>
      ${reja(30)}
      <div class="past">
        <div><h2>2. Old ko'rinish <small>— o'tishdan, 1:30</small></h2>${old(30)}</div>
        <div><h2>3. Yon kesim <small>— K3 orqali, 1:30</small></h2>${kesim(30)}</div>
      </div>
    </div>
    <div>
      <h2>Kesib olinadigan detallar <small>(panel qalinligi materialga qarab)</small></h2>
      <table><tr><th>Detal</th><th class="r">Soni</th><th class="r">O'lchami, mm</th><th class="r">m²</th><th>Izoh</th></tr>
        ${satr.map(r => `<tr><td>${r[0]}</td><td class="r">${r[1]}</td><td class="r">${r[2]}</td><td class="r">${m2(r[3])}</td><td>${r[4]}</td></tr>`).join('')}
        <tr class="jami"><td>Jami panel</td><td class="r">${satr.reduce((s, r) => s + r[1], 0)}</td><td></td><td class="r">${m2(jamiM2)}</td><td>kesish chiqindisi bilan ~${(jamiM2 / 1e6 * 1.15).toFixed(1)} m²</td></tr>
      </table>
      <table><tr><th>Furnitura</th><th class="r">Soni</th><th>Izoh</th></tr>
        <tr><td>Oyoqcha (xrom, h ${OYOQ})</td><td class="r">${N * 2 + tosiq.length}</td><td>har old panel va har to'siq oldida</td></tr>
        <tr><td>Yuqori quvur Ø25 (xrom)</td><td class="r">2</td><td>${((XS - XL[0]) / 1000).toFixed(2)} m (+2.00) va ${((11550 - XS) / 1000).toFixed(2)} m (+2.30), devordan devorgacha</td></tr>
        <tr><td>Devorga mahkamlash burchagi / U-profil</td><td class="r">${tosiq.length * 2}</td><td>har to'siqqa 2 ta, deraza tokchasidan (+1.85) pastda</td></tr>
        <tr><td>Petlya (o'zi yopiladigan)</td><td class="r">${N * 2}</td><td>har eshikka 2 ta</td></tr>
        <tr><td>Qulf «band/bo'sh» ko'rsatkichli</td><td class="r">${N}</td><td>ichkaridan</td></tr>
        <tr><td>Tutqich va kiyim ilgagi</td><td class="r">${N} + ${N}</td><td></td></tr>
      </table>
      <div class="izoh" style="margin-top:2mm">
        <p><b>Kabinalar:</b> shimoliy (derazali) devor bo'ylab ${N} ta, chuqurligi ${KABINA.chuq} mm (devordan old panelgacha). K1 — unitaz, pol ±0.00, eni ${kab[0].en};
          K2–K4 — chashagen, g'isht supada +0.30, eni ~${mm(kab[1].en)}. To'siq o'qlari: ${XL.slice(0, N).join(', ')} mm (g'arbiy devordan: ${XL.slice(0, N).map(x => x - 6100).join(', ')}), K4 ning o'ng tomoni — sharqiy devor.</p>
        <p><b>Balandlik:</b> panel ${PAN} mm, ostida ${OYOQ} mm bo'shliq (oyoqchalarda) — tepasi har kabina polidan +2.00. K1 va K2 orasidagi to'siq supa chetida turadi:
          pastki poldan ${OYOQ} dan +2.30 gacha (${tosiq[1].bal} mm). Yuqori quvur: K1 ustida +2.00, K2–K4 ustida +2.30.</p>
        <p><b>Eshik:</b> ${ESH} mm (teshik), ${N} ta, <b>tashqariga</b> (o'tish tomonga) ochiladi — ichkarida chashagen bor, ichkariga ochilsa tegadi; ilgagi chap tomonda (kirganda).
          O'tish ${WC3.taxorat.y1 - YF} mm — ochiq eshikdan keyin ~${WC3.taxorat.y1 - YF - ESH} mm qoladi.</p>
        <p><b>Joyida tekshiriladi:</b> xona o'lchamlari (5.45 × 2.85) va supa chegarasi (eshikdan 2.50 m); to'siqlar deraza oldiga to'g'ri keladi —
          deraza tokchasi +1.85, to'siq tepasi +2.30: to'siq devorga tokchadan pastda mahkamlanadi, oynaga tegmasin. Mustahab, unitaz va chashagen
          joyi santexnik bilan kelishiladi. Material: HPL (12 mm) yoki laminatlangan LDSP (16–18 mm) — usta taklifi bo'yicha; rangi kulrang.</p>
      </div>
      ${existsSync(RENDER) ? `<div class="render"><img src="data:image/jpeg;base64,${(await readFile(RENDER)).toString('base64')}"></div><div class="izoh">3D: eshikdan supaga — kabinalar (o'ngda) va taxorat lotogi.</div>` : ''}
    </div>
  </div>
</section></body></html>`;

const brauzer = await chromium.launch();
const p = await brauzer.newPage({ viewport: { width: 1587, height: 1123 }, deviceScaleFactor: 2 });
await p.setContent(await html(), { waitUntil: 'load' });
const nom = `Xadra_3-qavat_WC_kabinalar_ish_chizmasi_${LOYIHA.versiya}`;
await p.pdf({ path: join(CHIQISH, `${nom}.pdf`), width: '420mm', height: '297mm', printBackground: true, preferCSSPageSize: true });
await (await p.$('section.varaq')).screenshot({ path: join(CHIQISH, `${nom}.png`) });
await brauzer.close();
console.log('tayyor:', nom, '| tosiqlar', tosiq.map(t => `${t.x}:${t.past}-${t.yuqori}`).join(' '), '| panel m²', m2(jamiM2));
