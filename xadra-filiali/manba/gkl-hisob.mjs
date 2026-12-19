// 2-qavat — gips karton (GKL): buziladigan (qirqiladigan) va yangi qo'shiladigan devorlar chizmasi va ro'yxati, A3 (PDF va PNG).
// Balandlik — poldan shiftgacha 3.5 m (buyurtmachi). Hisob-kitob (Excel) — gkl-hisob.py shu ma'lumotdan (--json) yig'iladi.
//   B — buziladigan devor bo'laklari; G — yangi GKL devorlar (bo'shliqni yopish, ustunchalar, kladovka, doska qoplamasi),
//   raqamlari ish chizmasidagi (ish-chizma.mjs) G1… bilan bir xil; U — shisha devor va eshiklar ustidagi GKL (2.5–3.5 m);
//   KE — kladovka eshigi ustidagi GKL (2.1–3.5 m).
//   node gkl-hisob.mjs           → ../chizma/Xadra_2-qavat_GKL_v1.2.pdf / .png
//   node gkl-hisob.mjs --json    → ma'lumot (stdout)
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { LOYIHA, H, DEVORLAR, ESHIKLAR, KLADOVKA, XONALAR, XONA_RAQAM } from './model.mjs';
import { rangsizSvg, VB_RANGSIZ } from './rangsiz-reja.mjs';

const BU = dirname(fileURLToPath(import.meta.url));
const CHIQISH = join(BU, '..', 'chizma');
const SHISHA_H = 2500, ESHIK_H = 2100;        // shisha devor (va eshik ustidagi shisha) balandligi; kladovka eshigi
const uz = w => Math.max(w.x2 - w.x1, w.y2 - w.y1), qal = w => Math.min(w.x2 - w.x1, w.y2 - w.y1);
const gor = w => w.x2 - w.x1 >= w.y2 - w.y1;
const LINIYA = { 7700: 'K1 shimoliy devori', 9300: 'K1 janubiy devori', 15000: 'K2 shimoliy devori', 16600: 'K2 janubiy devori' };

// ---------- ro'yxatlar ----------
const B = DEVORLAR.filter(w => w.holat === 'buziladi').sort((a, b) => a.y1 - b.y1 || a.x1 - b.x1)
  .map((w, i) => ({ ...w, id: `B${i + 1}`, L: uz(w), t: qal(w), joy: w.izoh || '' }));
// ish-chizma.mjs dagi tartib (G1…): avval gorizontal, so'ng vertikal; y, x bo'yicha
const G = DEVORLAR.filter(w => w.holat === 'yangi' && !w.shisha)
  .sort((a, b) => (a.x2 - a.x1 > a.y2 - a.y1 ? 0 : 1) - (b.x2 - b.x1 > b.y2 - b.y1 ? 0 : 1) || a.y1 - b.y1 || a.x1 - b.x1)
  .map((w, i) => {
    const qop = /qoplama/.test(w.izoh);
    const joy = w.izoh === "bo'shliq yopiladi" ? `mavjud devordagi bo'shliqni yopish (x ${w.x1})` : w.izoh === 'kladovka' ? 'kladovka devori'
      : qop ? '4-xona doska devori qoplamasi (U6 bilan tekis)' : `ustuncha — ${LINIYA[w.y1] || ''}`.trim();
    return { ...w, id: `G${i + 1}`, L: uz(w), t: qal(w), tomon: qop ? 1 : 2, joy };
  });
// shisha ustidagi GKL: har koridor chizig'ida shisha bo'laklari + shu chiziqdagi eshiklar (eshik ustida ham 2.5 m gacha shisha)
const U = Object.entries(LINIYA).map(([y, nom], i) => {
  y = +y;
  const sh = DEVORLAR.filter(w => w.shisha && (w.y1 === y || w.y2 === y + 100 && w.y1 === y));
  const esh = ESHIKLAR.filter(e => e.holat === 'yangi' && e.surma && (e.yuz === y || e.yuz === y + 100 || e.yuz === y - 100 || Math.abs(e.yuz - y) <= 100));
  const shL = sh.reduce((s, w) => s + uz(w), 0), eL = esh.reduce((s, e) => s + e.en, 0);
  return { id: `U${i + 1}`, joy: `${nom}: shisha ${(shL / 1000).toFixed(2)} m + ${esh.length} eshik`, L: shL + eL, z1: SHISHA_H, t: 100, tomon: 2, sh, esh };
});
const KE = ESHIKLAR.filter(e => e.kladovka).map((e, i) => ({ id: `KE${i + 1}`, joy: `${e.kod} eshigi ustida`, L: e.en, z1: ESHIK_H, t: KLADOVKA.t, tomon: 2, e }));
export const GKL_MALUMOT = {
  H, SHISHA_H, ESHIK_H,
  B: B.map(w => ({ id: w.id, joy: w.joy, L: w.L, t: w.t })),
  G: G.map(w => ({ id: w.id, joy: w.joy, L: w.L, t: w.t, tomon: w.tomon, z1: 0 })),
  U: [...U, ...KE].map(w => ({ id: w.id, joy: w.joy, L: w.L, t: w.t, tomon: w.tomon, z1: w.z1 })),
};
if (process.argv.includes('--json')) { console.log(JSON.stringify(GKL_MALUMOT)); process.exit(0); }

// ---------- chizma ----------
const m2 = v => v.toFixed(2);
const T = (x, y, s, size, a = '') => `<text x="${x}" y="${y}" font-size="${size}" text-anchor="middle" font-family="Liberation Sans, Arial, sans-serif" paint-order="stroke" stroke="#fff" stroke-width="${size * .28}" stroke-linejoin="round" ${a}>${s}</text>`;
const R = (r, a) => `<rect x="${r.x1}" y="${r.y1}" width="${r.x2 - r.x1}" height="${r.y2 - r.y1}" ${a}/>`;
function reja() {
  const q = [`<defs><pattern id="buzx" width="140" height="140" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="140" stroke="#c62828" stroke-width="40"/></pattern></defs>`];
  // shisha ustidagi GKL — koridor chizig'ida ko'k punktir
  for (const u of U) {
    for (const w of u.sh) q.push(R({ x1: w.x1, x2: w.x2, y1: w.y1 - 60, y2: w.y2 + 60 }, 'fill="none" stroke="#1f6fb2" stroke-width="40" stroke-dasharray="160 90"'));
    for (const e of u.esh) q.push(R({ x1: e.a, x2: e.b, y1: Math.min(e.yuz, e.yuz + 100 * Math.sign(e.yon)) - 60, y2: Math.max(e.yuz, e.yuz + 100 * Math.sign(e.yon)) + 60 }, 'fill="none" stroke="#1f6fb2" stroke-width="40" stroke-dasharray="160 90"'));
  }
  // buziladigan — qizil
  const yozuv = (w, id, rang, i) => {
    const cx = (w.x1 + w.x2) / 2, cy = (w.y1 + w.y2) / 2;
    const [dx, dy] = gor(w) ? [0, (i % 2 ? 1 : -1) * 520] : [(i % 2 ? 1 : -1) * 620, 0];
    return `<line x1="${cx}" y1="${cy}" x2="${cx + dx * .7}" y2="${cy + dy * .7}" stroke="${rang}" stroke-width="18"/>` + T(cx + dx, cy + dy + 110, id, 330, `font-weight="700" fill="${rang}"`);
  };
  B.forEach((w, i) => q.push(R(w, 'fill="url(#buzx)" stroke="#c62828" stroke-width="30" stroke-dasharray="120 70"'), yozuv(w, w.id, '#c62828', i)));
  G.forEach((w, i) => q.push(R(w, 'fill="#e8913a" stroke="#a85a12" stroke-width="16"'), yozuv(w, w.id, '#a85a12', i)));
  U.forEach(u => { const w = u.sh[0]; q.push(T(9100, u.sh[0].y1 + (u.sh[0].y1 === 7700 || u.sh[0].y1 === 15000 ? -330 : 560), `${u.id} — shisha ustida GKL`, 260, 'font-weight="700" fill="#1f6fb2"')); });
  KE.forEach(k => q.push(T(KLADOVKA.x - 650, (k.e.a + k.e.b) / 2 + 100, k.id, 280, 'font-weight="700" fill="#1f6fb2"')));
  // xonalar — tablichka raqamlari bilan (10.12)
  for (const [n, kod, nom] of XONA_RAQAM) {
    const x = XONALAR.find(r => r.kod === kod), cx = (x.x1 + x.x2) / 2, cy = (x.y1 + x.y2) / 2;
    q.push(T(cx, cy + 50, `${n} · ${nom.replace(' (server xonasi)', '')}`, 340, 'font-weight="700" fill="#1d2733"'));
  }
  return rangsizSvg({ vb: VB_RANGSIZ, xonaYozuv: false }).replace('</svg>', `${q.join('')}</svg>`);
}

const satr = (w, h, rangli = '') => {
  const A = w.L / 1000 * h / 1000;
  return `<tr${rangli}><td><b>${w.id}</b></td><td>${w.joy}</td><td class="r">${(w.L / 1000).toFixed(2)}</td><td class="r">${w.t}</td><td class="r">${(h / 1000).toFixed(2)}</td><td class="r">${w.tomon ?? ''}</td><td class="r">${m2(A * (w.tomon ?? 1))}</td></tr>`;
};
const jamiB = B.reduce((s, w) => s + w.L * H / 1e6, 0);
const jamiG = G.reduce((s, w) => s + w.L * H / 1e6 * w.tomon, 0);
const jamiU = [...U, ...KE].reduce((s, w) => s + w.L * (H - w.z1) / 1e6 * w.tomon, 0);

const CSS = `
@page { size: 420mm 297mm; margin: 0 }
* { box-sizing: border-box; margin: 0; padding: 0 }
body { font-family: 'Liberation Sans', Arial, sans-serif; color: #222; }
.varaq { width: 420mm; height: 297mm; padding: 6mm 7mm; background: #fff; overflow: hidden; }
header { display: flex; justify-content: space-between; align-items: flex-end; height: 11mm; border-bottom: .3mm solid #222; padding-bottom: 1mm; }
header .brend { font-size: 8pt; color: #6b6b6b; font-weight: 700; } header h1 { font-size: 15pt; color: #1f1f1f; }
header .ong { text-align: right; font-size: 7.2pt; color: #555; }
.asosiy { display: grid; grid-template-columns: 236mm 1fr; gap: 5mm; margin-top: 2mm; }
.reja svg { display: block; width: 236mm; height: auto; }
h2 { font-size: 8.6pt; margin: 1.2mm 0 .6mm; }
table { width: 100%; border-collapse: collapse; font-size: 6.4pt; }
td, th { padding: .32mm .7mm; border-bottom: .15mm solid #ddd; text-align: left; vertical-align: top; } th { background: #f1f0ed; font-size: 6.2pt; }
td.r, th.r { text-align: right; white-space: nowrap; } tr.j td { font-weight: 700; border-top: .3mm solid #888; }
tr.b td:first-child { color: #c62828; } tr.g td:first-child { color: #a85a12; } tr.u td:first-child { color: #1f6fb2; }
.belgi { display: flex; gap: 5mm; font-size: 7pt; margin-top: 1.5mm; } .belgi i { display: inline-block; width: 7mm; height: 2.6mm; vertical-align: middle; margin-right: 1mm; }
.izoh { font-size: 6.8pt; line-height: 1.4; color: #333; margin-top: 1.5mm; } .izoh b { color: #1f1f1f; }
`;
const html = () => `<!doctype html><html lang="uz"><head><meta charset="utf-8"><title>GKL</title><style>${CSS}</style></head><body>
<section class="varaq">
  <header>
    <div><div class="brend">${LOYIHA.brend} · ${LOYIHA.filial}</div><h1>2-qavat — gips karton: buziladigan va yangi qo'shiladigan devorlar</h1></div>
    <div class="ong">${LOYIHA.versiya} · 19.12.2026<br>Balandlik — poldan shiftgacha ${(H / 1000).toFixed(1)} m. Hisob-kitob: hisob/Xadra_2-qavat_GKL_hisob_${LOYIHA.versiya}.xlsx</div>
  </header>
  <div class="asosiy">
    <div class="reja">${reja()}
      <div class="belgi"><span><i style="background:repeating-linear-gradient(45deg,#c62828 0 .6mm,#fff .6mm 1.4mm);border:.3mm dashed #c62828"></i>B — buziladi (qirqiladi)</span>
        <span><i style="background:#e8913a;border:.3mm solid #a85a12"></i>G — yangi GKL devor (poldan shiftgacha)</span>
        <span><i style="border:.5mm dashed #1f6fb2"></i>U — shisha va eshik ustidagi GKL (2.5–3.5 m)</span></div>
    </div>
    <div>
      <h2>B — buziladigan devorlar</h2>
      <table><tr><th>№</th><th>Joyi</th><th class="r">L, m</th><th class="r">t, mm</th><th class="r">h, m</th><th></th><th class="r">m²</th></tr>
        ${B.map(w => satr(w, H, ' class="b"')).join('')}<tr class="j"><td></td><td>Jami buziladi</td><td class="r">${(B.reduce((s, w) => s + w.L, 0) / 1000).toFixed(2)}</td><td></td><td></td><td></td><td class="r">${m2(jamiB)}</td></tr></table>
      <h2>G — yangi GKL devorlar <small>(m² — GKL yuzasi, tomonlar soni bilan)</small></h2>
      <table><tr><th>№</th><th>Joyi</th><th class="r">L, m</th><th class="r">t, mm</th><th class="r">h, m</th><th class="r">tomon</th><th class="r">m²</th></tr>
        ${G.map(w => satr(w, H, ' class="g"')).join('')}<tr class="j"><td></td><td>Jami G</td><td class="r">${(G.reduce((s, w) => s + w.L, 0) / 1000).toFixed(2)}</td><td></td><td></td><td></td><td class="r">${m2(jamiG)}</td></tr></table>
      <h2>U — shisha va eshik ustidagi GKL</h2>
      <table><tr><th>№</th><th>Joyi</th><th class="r">L, m</th><th class="r">t, mm</th><th class="r">h, m</th><th class="r">tomon</th><th class="r">m²</th></tr>
        ${[...U, ...KE].map(w => satr(w, H - w.z1, ' class="u"')).join('')}<tr class="j"><td></td><td>Jami U</td><td></td><td></td><td></td><td></td><td class="r">${m2(jamiU)}</td></tr>
        <tr class="j"><td></td><td>JAMI GKL yuzasi (G + U)</td><td></td><td></td><td></td><td></td><td class="r">${m2(jamiG + jamiU)}</td></tr></table>
      <div class="izoh"><b>Izoh:</b> GKL devor — metall profil 75 (PN pol va shiftga, PS tik — har 600 mm), ikki tomonida 12.5 mm GKL, ichida mineral paxta 50 mm;
        4-xona doska devori qoplamasi — bir tomoni. Mavjud qalin devordagi (200–300 mm) bo'shliqlar ham GKL bilan, devor qalinligida yopiladi.
        Material miqdori (list, profil, shurup, lenta, shpaklyovka) va narx — Excel hisobida. O'lchamlar loyiha bo'yicha, joyida tekshiriladi.</div>
    </div>
  </div>
</section></body></html>`;

const require = createRequire(import.meta.url);
let chromium;
try { ({ chromium } = require('playwright')); } catch { ({ chromium } = require(join(process.execPath, '../../lib/node_modules/playwright'))); }
const brauzer = await chromium.launch();
const p = await brauzer.newPage({ viewport: { width: 1587, height: 1123 }, deviceScaleFactor: 2 });
await p.setContent(html(), { waitUntil: 'load' });
const nom = `Xadra_2-qavat_GKL_${LOYIHA.versiya}`;
await p.pdf({ path: join(CHIQISH, `${nom}.pdf`), width: '420mm', height: '297mm', printBackground: true, preferCSSPageSize: true });
await (await p.$('section.varaq')).screenshot({ path: join(CHIQISH, `${nom}.png`) });
await brauzer.close();
console.log('tayyor:', nom, `| B ${B.length} (${m2(jamiB)} m²) | G ${G.length} (${m2(jamiG)} m²) | U ${m2(jamiU)} m²`, U.map(u => `${u.id}:${u.L}`).join(' '));
