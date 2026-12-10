// 2-qavat — xonalar raqami (eshik tablichkasi) uchun reja: tablichka yasaydigan va o'rnatadigan usta uchun, A3 landshaft (PDF va PNG).
// Raqamlash tartibi — buyurtmachi (10.12): kirish tomondagi koridorda (K2) chapdan — sotuv 1, admin 2, keyingi xona 3; so'ng soat
// strelkasi bo'yicha o'ng tomonga: oxirgi xona 4, keyingisi 5, koridor boshidagi 6; chap koridorda (K1) ko'cha tomondagi xonalar
// 7, 8, 9; ustozlar xonasi 10, call-markaz (server) 11 (tuzatish, 10.12); 3-qavatdagi o'quv xonasi — 12.
//   node xona-raqam.mjs
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { LOYIHA, XONALAR, ESHIKLAR } from './model.mjs';
import { rangsizSvg, VB_RANGSIZ } from './rangsiz-reja.mjs';
import { q3Svg } from './qavat3.mjs';

const require = createRequire(import.meta.url);
let chromium;
try { ({ chromium } = require('playwright')); } catch {
  ({ chromium } = require(join(process.execPath, '../../lib/node_modules/playwright')));
}
const BU = dirname(fileURLToPath(import.meta.url));
const CHIQISH = join(BU, '..', 'chizma');

// raqam → xona kodi (model.mjs), tablichkadagi nomi, qaysi koridor va tomoni
export const XONA_RAQAM = [
  [1, 'XZ1', "Offline sotuv bo'limi", 'K2', 'chap'],
  [2, 'XZ2', 'Administratsiya', 'K2', 'chap'],
  [3, 'SR4', "O'quv xonasi", 'K2', 'chap (oxirida)'],
  [4, 'SR5', "O'quv xonasi", 'K2', "o'ng (oxirida)"],
  [5, 'SR6', "O'quv xonasi", 'K2', "o'ng"],
  [6, 'SR7', "O'quv xonasi", 'K2', "o'ng (boshida)"],
  [7, 'SR1', "O'quv xonasi", 'K1', "chap (ko'cha tomoni)"],
  [8, 'SR2', "O'quv xonasi", 'K1', "chap (ko'cha tomoni)"],
  [9, 'SR3', "O'quv xonasi", 'K1', "chap (ko'cha tomoni, oxirida)"],
  [10, 'XZ3', 'Ustozlar xonasi', 'K1', "o'ng"],
  [11, 'XZ4', 'Call-markaz (server xonasi)', 'K1', "o'ng (boshida)"],
];
const X = kod => XONALAR.find(r => r.kod === kod);
const E = kod => ESHIKLAR.find(e => e.kod === kod);
const KOR = { K1: X('K1'), K2: X('K2') };

// eshik oldidagi belgi: koridor tomonida, eshik o'rtasida
function eshikNuqta(kod) {
  const e = E(kod), cx = (e.a + e.b) / 2;
  const k = [KOR.K1, KOR.K2].find(c => Math.abs(c.y1 - e.yuz) < 200 || Math.abs(c.y2 - e.yuz) < 200);
  const yuqorida = Math.abs(k.y1 - e.yuz) < 200;          // eshik koridorning shimoliy devorida
  return { x: cx, y: yuqorida ? k.y1 + 420 : k.y2 - 420, yuz: yuqorida ? k.y1 : k.y2 };
}

function reja() {
  const q = [];
  const T = (x, y, s, size, a = '') => `<text x="${x}" y="${y}" font-size="${size}" text-anchor="middle" font-family="Liberation Sans, Arial, sans-serif" ${a}>${s}</text>`;
  // aylanish yo'nalishi (tartib): K2 bo'ylab sharqqa, so'ng K1 bo'ylab
  const strelka = (x1, y, x2) => `<line x1="${x1}" y1="${y}" x2="${x2 - Math.sign(x2 - x1) * 300}" y2="${y}" stroke="#d6452f" stroke-width="45" stroke-dasharray="180 120" opacity=".55"/>
    <path d="M${x2 - Math.sign(x2 - x1) * 380},${y - 170} L${x2},${y} L${x2 - Math.sign(x2 - x1) * 380},${y + 170} Z" fill="#d6452f" opacity=".55"/>`;
  q.push(strelka(6600, 15850, 19600), strelka(6600, 8550, 19600));
  for (const [n, kod, nom] of XONA_RAQAM) {
    const x = X(kod), cx = (x.x1 + x.x2) / 2, cy = (x.y1 + x.y2) / 2, e = eshikNuqta(kod);
    q.push(`<circle cx="${cx}" cy="${cy - 250}" r="900" fill="#1f1f1f"/>`, T(cx, cy + 50, n, 1050, 'font-weight="700" fill="#fff"'),
      T(cx, cy + 1150, nom, 360, 'font-weight="700" fill="#1f1f1f" paint-order="stroke" stroke="#fff" stroke-width="80"'));
    q.push(`<line x1="${e.x}" y1="${e.yuz}" x2="${e.x}" y2="${e.y}" stroke="#d6452f" stroke-width="30"/>`,
      `<circle cx="${e.x}" cy="${e.y}" r="330" fill="#d6452f" stroke="#fff" stroke-width="50"/>`, T(e.x, e.y + 135, n, 380, 'font-weight="700" fill="#fff"'));
  }
  return rangsizSvg({ vb: VB_RANGSIZ, xonaYozuv: false }).replace('</svg>', `${q.join('')}</svg>`);
}

const CSS = `
@page { size: 420mm 297mm; margin: 0 }
* { box-sizing: border-box; margin: 0; padding: 0 }
body { font-family: 'Liberation Sans', Arial, sans-serif; color: #222; }
.varaq { width: 420mm; height: 297mm; padding: 6mm 7mm; background: #fff; overflow: hidden; }
header { display: flex; justify-content: space-between; align-items: flex-end; height: 11mm; border-bottom: .3mm solid #222; padding-bottom: 1mm; }
header .brend { font-size: 8pt; color: #6b6b6b; font-weight: 700; } header h1 { font-size: 15pt; color: #1f1f1f; }
header .ong { text-align: right; font-size: 7.2pt; color: #555; }
.asosiy { display: grid; grid-template-columns: 262mm 1fr; gap: 6mm; margin-top: 2mm; }
.reja svg { display: block; width: 262mm; height: auto; }
h2 { font-size: 10pt; margin: 1mm 0 1.2mm; }
table { width: 100%; border-collapse: collapse; font-size: 8pt; }
td, th { padding: .9mm 1mm; border-bottom: .2mm solid #ccc; text-align: left; vertical-align: top; } th { background: #f1f0ed; font-size: 7.4pt; }
td.n { width: 10mm; } td.n b { display: inline-block; width: 7mm; height: 7mm; line-height: 7mm; border-radius: 50%; background: #1f1f1f; color: #fff; text-align: center; font-size: 9pt; }
.izoh { font-size: 7.6pt; line-height: 1.45; color: #333; margin-top: 3mm; } .izoh p { margin-bottom: 1.4mm; } .izoh b { color: #1f1f1f; }
.q3 { margin-top: 2mm; width: 58mm; float: right; margin-left: 3mm; } .q3 h2 { font-size: 8.5pt; } .q3 svg { display: block; border: .3mm solid #ccc; }
.belgi { display: inline-block; width: 4.4mm; height: 4.4mm; line-height: 4.4mm; border-radius: 50%; background: #d6452f; color: #fff; font-size: 6.5pt; font-weight: 700; text-align: center; vertical-align: middle; }
`;

const qatorlar = [];
for (const r of XONA_RAQAM) {
  const x = X(r[1]);
  qatorlar.push(`<tr><td class="n"><b>${r[0]}</b></td><td><b>${r[2]}</b></td><td>${r[3]} koridori, ${r[4]}</td><td>${((x.x2 - x.x1) / 1000).toFixed(2)} × ${((x.y2 - x.y1) / 1000).toFixed(2)}</td></tr>`);
}

qatorlar.push(`<tr><td class="n"><b>12</b></td><td><b>O'quv xonasi</b></td><td>3-qavat, koridordan (zinadan chiqib o'ngda)</td><td>5.45 × 8.60</td></tr>`);

// 3-qavat: o'quv xonasi (5-xona) — 12; eshigi koridor tomonda (x = 5750…6100, y = 4400…5300)
function reja3() {
  const T = (x, y, s, size, a = '') => `<text x="${x}" y="${y}" font-size="${size}" text-anchor="middle" font-family="Liberation Sans, Arial, sans-serif" ${a}>${s}</text>`;
  const q = [`<circle cx="8825" cy="7300" r="1100" fill="#1f1f1f"/>`, T(8825, 7700, '12', 1200, 'font-weight="700" fill="#fff"'),
    T(8825, 9050, "O'quv xonasi", 480, 'font-weight="700" fill="#1f1f1f"'),
    `<line x1="5750" y1="4850" x2="5250" y2="4850" stroke="#d6452f" stroke-width="40"/>`, `<circle cx="5250" cy="4850" r="420" fill="#d6452f" stroke="#fff" stroke-width="60"/>`,
    T(5250, 5020, '12', 430, 'font-weight="700" fill="#fff"'), T(1600, 5300, 'Zinapoya', 380, 'font-weight="700" fill="#555"'), T(9300, 1900, 'Erkaklar WC', 380, 'font-weight="700" fill="#555"')];
  return q3Svg({ olcham: false, yozuv: false, vb: { x1: -200, y1: -200, x2: 12050, y2: 12500 } })
    .replace(/width="[^"]+mm" height="[^"]+mm"/, 'width="100%"').replace(/<\/svg>$/, `${q.join('')}</svg>`);
}

const html = () => `<!doctype html><html lang="uz"><head><meta charset="utf-8"><title>Xona raqamlari</title><style>${CSS}</style></head><body>
<section class="varaq">
  <header>
    <div><div class="brend">${LOYIHA.brend} · ${LOYIHA.filial}</div><h1>Xonalar raqami (eshik tablichkalari) — 2-qavat va 3-qavat</h1></div>
    <div class="ong">${LOYIHA.versiya} · 10.12.2026<br>Raqamlash tartibi — buyurtmachi ko'rsatmasi bo'yicha</div>
  </header>
  <div class="asosiy">
    <div class="reja">${reja()}</div>
    <div>
      <h2>Tablichkalar ro'yxati</h2>
      <table><tr><th>№</th><th>Xona (tablichkadagi nomi)</th><th>Joyi</th><th>Ichki o'lchami, m</th></tr>${qatorlar.join('')}</table>
      <div class="q3"><h2>3-qavat — 12-xona</h2>${reja3()}</div>
      <div class="izoh">
        <p><b>Rejada:</b> qora doira — xona raqami (xona o'rtasida); <span class="belgi">1</span> qizil doira — tablichka qo'yiladigan eshik (koridor tomonida).
          Qizil punktir strelka — raqamlash yo'nalishi.</p>
        <p><b>Tartib:</b> kirish tomondagi pastki koridorda (K2) chap tomondan boshlanadi: sotuv 1, admin 2, keyingi xona 3; so'ng soat strelkasi
          bo'yicha o'ng tomonga — oxirgi xona 4, keyingisi 5, koridor boshidagi xona 6. Keyin yuqori koridor (K1): chap qo'ldagi ko'cha tomondagi xonalar
          7, 8, 9; o'ng tomonda ustozlar xonasi 10 va call-markaz (server xonasi) 11. 3-qavatdagi o'quv xonasi — 12.</p>
        <p><b>Jami:</b> ${XONA_RAQAM.length + 1} ta tablichka (2-qavatda ${XONA_RAQAM.length}, 3-qavatda 1). Koworking, CEO xonasi, hojatxonalar va kladovkalar raqamlanmagan.</p>
        <p><b>Usta bilan kelishiladi:</b> tablichka o'lchami, materiali va dizayni; o'rnatish joyi — eshik yonida (shisha devorda yoki profilda), bir xil balandlikda.</p>
      </div>
    </div>
  </div>
</section></body></html>`;

const brauzer = await chromium.launch();
const p = await brauzer.newPage({ viewport: { width: 1587, height: 1123 }, deviceScaleFactor: 2 });
await p.setContent(html(), { waitUntil: 'load' });
const nom = `Xadra_2-qavat_xona_raqamlari_${LOYIHA.versiya}`;
await p.pdf({ path: join(CHIQISH, `${nom}.pdf`), width: '420mm', height: '297mm', printBackground: true, preferCSSPageSize: true });
await (await p.$('section.varaq')).screenshot({ path: join(CHIQISH, `${nom}.png`) });
await brauzer.close();
console.log('tayyor:', nom);
