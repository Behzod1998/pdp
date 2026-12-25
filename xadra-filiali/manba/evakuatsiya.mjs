// Evakuatsiya rejalari (yong'in xavfsizligi) — devorga osish uchun, har qavatga A3 landshaft (PDF va PNG).
// Tuzilishi GOST 34428-2018 / GOST R 12.2.143 (MDH) va ISO 23601 talablari bo'yicha: grafik qism (reja, evakuatsiya yo'llari —
// asosiy yashil yaxlit, zaxira — yashil punktir, «Siz shu yerdasiz», chiqishlar, o't o'chirgich, IPR, aptechka, telefon, elektr shiti),
// shartli belgilar, matn qismi (yong'in chiqqanda harakat tartibi, telefonlar), tasdiq va mas'ul shaxs imzosi.
// Yong'in uskunalari joyi: IPR, tablo — tizim chizmasidan (tizim-chizma.mjs); o't o'chirgichlar 2-qavatda — o'tish yo'lagida ZN1 eshigi oldida (buyurtmachi, 25.12); 1- va 3-qavatdagi joyi
// loyiha bo'yicha, haqiqiy joyi bilan solishtiriladi; aptechka — taklif. Tasdiq: PDP Academy direktori Behzodjon Boltaboyev (buyurtmachi), qolgan imzolar bo'sh.
// 2-qavatda 2 ta reja: kirish zalida va K1 koridori kirishida. Qo'shimcha: ZN1/ZN2 zinalari qayerdaligini ko'rsatuvchi rasm.
//   node evakuatsiya.mjs → ../chizma/Xadra_evakuatsiya_rejasi_<qavat>-qavat_v1.2.png va bitta PDF (3 bet)
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { LOYIHA, XONALAR, XONA_RAQAM } from './model.mjs';
import { rangsizSvg } from './rangsiz-reja.mjs';
import { rangsiz1Svg, rangsiz3Svg } from './rangsiz-13.mjs';

const BU = dirname(fileURLToPath(import.meta.url));
const CHIQISH = join(BU, '..', 'chizma');
const YASHIL = '#0a8f3c', QIZIL = '#d32f2f';

// ---------- belgilar (ISO 7010 / GOST 12.4.026 shakli, soddalashtirilgan) ----------
const BELGI = {
  chiqish: (s) => `<rect width="${s}" height="${s}" rx="${s * .06}" fill="${YASHIL}"/><rect x="${s * .14}" y="${s * .14}" width="${s * .34}" height="${s * .72}" fill="none" stroke="#fff" stroke-width="${s * .08}"/>
    <path d="M${s * .5},${s * .5} H${s * .8} M${s * .66},${s * .34} L${s * .84},${s * .5} L${s * .66},${s * .66}" fill="none" stroke="#fff" stroke-width="${s * .09}" stroke-linecap="round" stroke-linejoin="round"/>`,
  otochirgich: (s) => `<rect width="${s}" height="${s}" rx="${s * .06}" fill="${QIZIL}"/><rect x="${s * .36}" y="${s * .3}" width="${s * .28}" height="${s * .56}" rx="${s * .1}" fill="#fff"/>
    <path d="M${s * .5},${s * .3} V${s * .18} H${s * .72} L${s * .78},${s * .3}" fill="none" stroke="#fff" stroke-width="${s * .06}"/>`,
  ipr: (s) => `<rect width="${s}" height="${s}" rx="${s * .06}" fill="${QIZIL}"/><rect x="${s * .2}" y="${s * .2}" width="${s * .6}" height="${s * .6}" fill="none" stroke="#fff" stroke-width="${s * .07}"/><circle cx="${s * .5}" cy="${s * .5}" r="${s * .14}" fill="#fff"/>`,
  aptechka: (s) => `<rect width="${s}" height="${s}" rx="${s * .06}" fill="${YASHIL}"/><path d="M${s * .4},${s * .2} h${s * .2} v${s * .2} h${s * .2} v${s * .2} h${-s * .2} v${s * .2} h${-s * .2} v${-s * .2} h${-s * .2} v${-s * .2} h${s * .2} Z" fill="#fff"/>`,
  telefon: (s) => `<rect width="${s}" height="${s}" rx="${s * .06}" fill="${QIZIL}"/><text x="${s / 2}" y="${s * .64}" font-size="${s * .38}" font-weight="700" text-anchor="middle" fill="#fff" font-family="Liberation Sans, Arial">101</text>`,
  shit: (s) => `<path d="M${s / 2},${s * .06} L${s * .96},${s * .9} H${s * .04} Z" fill="#ffd400" stroke="#111" stroke-width="${s * .06}" stroke-linejoin="round"/><path d="M${s * .54},${s * .3} L${s * .4},${s * .58} H${s * .54} L${s * .46},${s * .8}" fill="none" stroke="#111" stroke-width="${s * .07}"/>`,
  ppk: (s) => `<rect width="${s}" height="${s}" rx="${s * .06}" fill="${QIZIL}"/><text x="${s / 2}" y="${s * .62}" font-size="${s * .3}" font-weight="700" text-anchor="middle" fill="#fff" font-family="Liberation Sans, Arial">PPK</text>`,
};
const NOMI = { chiqish: 'Evakuatsiya chiqishi (zina, tashqi eshik)', otochirgich: "O't o'chirgich", ipr: "Yong'in signalizatsiyasi tugmasi (IPR)",
  aptechka: 'Birinchi tibbiy yordam qutisi', telefon: "Telefon (yong'in xizmati — 101)", shit: 'Elektr shiti (tokni o\'chirish)', ppk: "Yong'in signalizatsiyasi pulti" };
const qoy = (tur, x, y, s) => `<g transform="translate(${x - s / 2} ${y - s / 2})">${BELGI[tur](s)}</g>`;
const T = (x, y, s, size, a = '') => `<text x="${x}" y="${y}" font-size="${size}" text-anchor="middle" font-family="Liberation Sans, Arial, sans-serif" paint-order="stroke" stroke="#fff" stroke-width="${size * .25}" stroke-linejoin="round" ${a}>${s}</text>`;

// yo'l: nuqtalar bo'ylab yashil chiziq va oxirida strelka; zaxira — punktir
function yol(p, w, zaxira = false) {
  const d = p.map(([x, y], i) => `${i ? 'L' : 'M'}${x},${y}`).join(' ');
  const [x1, y1] = p.at(-2), [x2, y2] = p.at(-1), a = Math.atan2(y2 - y1, x2 - x1), L = w * 3.2, B = w * 2;
  const uc = [x2 - Math.cos(a) * L, y2 - Math.sin(a) * L];
  return `<path d="${d}" fill="none" stroke="${YASHIL}" stroke-width="${w}" stroke-linejoin="round" ${zaxira ? `stroke-dasharray="${w * 2.2} ${w * 1.4}"` : ''}/>
    <path d="M${x2},${y2} L${uc[0] - Math.sin(a) * B},${uc[1] + Math.cos(a) * B} L${uc[0] + Math.sin(a) * B},${uc[1] - Math.cos(a) * B} Z" fill="${YASHIL}"/>`;
}
function sizShu(x, y, s, matnX, matnY) {
  return `<circle cx="${x}" cy="${y}" r="${s * .9}" fill="${QIZIL}" opacity=".18"/><circle cx="${x}" cy="${y}" r="${s * .5}" fill="${QIZIL}" stroke="#fff" stroke-width="${s * .12}"/>
    <line x1="${x}" y1="${y}" x2="${matnX}" y2="${matnY}" stroke="${QIZIL}" stroke-width="${s * .1}"/>
    <rect x="${matnX - s * 3.1}" y="${matnY - s * .75}" width="${s * 6.2}" height="${s * 1.1}" rx="${s * .2}" fill="${QIZIL}"/>
    <text x="${matnX}" y="${matnY}" font-size="${s * .6}" font-weight="700" text-anchor="middle" fill="#fff" font-family="Liberation Sans, Arial">SIZ SHU YERDASIZ</text>`;
}

// ---------- qavatlar ----------
const X = kod => XONALAR.find(r => r.kod === kod);
const mk = r => [(r.x1 + r.x2) / 2, (r.y1 + r.y2) / 2];

function qavat2(reja = 1) {     // reja 1 — kirish zalida (ZN2 yonida), reja 2 — K1 koridori kirishida (koworking tomondan)
  const s = 480, w = 120, q = [];
  // xonalardan eshikkacha qisqa strelkalar
  const ESH = { XZ1: [6900, 15000], XZ2: [15050, 15000], SR4: [18750, 15000], SR5: [18800, 16700], SR6: [12850, 16700], SR7: [6850, 16700],
    SR1: [11250, 7700], SR2: [17250, 7700], SR3: [18800, 7700], XZ3: [12800, 9300], XZ4: [9100, 9300] };
  for (const [kod, [ex, ey]] of Object.entries(ESH)) {
    const [cx, cy] = mk(X(kod)), ky = ey <= 9300 && ey >= 7700 ? 8250 : 15550;
    q.push(yol([[ex, cy + (ey > cy ? 900 : -900)], [ex, ky]], w * .8));
  }
  q.push(yol([[5000, 22600], [5000, 20300]], w * .8));                                                        // CEO → kirish zali
  // asosiy yo'llar: K1 va K2 → koworking → kirish zali → ZN2 zinasi
  q.push(yol([[20600, 8250], [5200, 8250], [5200, 18950], [3350, 19300]], w));      // koridor yozuvini yopmasligi uchun o'qdan biroz chetda
  q.push(yol([[20600, 15550], [5200, 15550]], w));
  // zaxira: koworkingning shimoliy qismidan o'tish yo'lagi (6) orqali ZN1 zinasiga
  q.push(yol([[4800, 8200], [4800, 5550], [3200, 5550], [1700, 5000]], w, true));
  // chiqishlar
  q.push(qoy('chiqish', 2300, 19300, s * 1.25), T(2300, 20300, 'ZN2 zinasi — 1-qavatga, chiqish', 230, 'font-weight="700" fill="#0a5f2a"'));
  q.push(qoy('chiqish', 1500, 3600, s * 1.25), T(1500, 2900, 'ZN1 zaxira zina — orqa eshikka', 230, 'font-weight="700" fill="#0a5f2a"'));
  // uskunalar: IPR (tizim chizmasi), o't o'chirgich (taklif), aptechka, elektr shiti
  [[3700, 18770], [3200, 4620], [12050, 8950], [12050, 16170]].forEach(([x, y]) => q.push(qoy('ipr', x, y, s)));     // IPR Q1–Q4 (tizim chizmasi), belgi yo'lni yopmasin
  // o't o'chirgichlar (buyurtmachi, 25.12): o'tish yo'lagida, ZN1 zinasi eshigidan oldin chap tomonda (g'arbga qaraganda — janubiy devor yonida)
  [[3450, 6050], [3950, 6050]].forEach(([x, y]) => q.push(qoy('otochirgich', x, y, s)));
  q.push(qoy('aptechka', 12750, 12850, s), qoy('shit', 5450, 5800, s));
  // xona raqamlari
  for (const [n, kod, nom] of XONA_RAQAM) { const [cx, cy] = mk(X(kod)); q.push(T(cx, cy + 120, `${n} · ${nom.replace(' (server xonasi)', '')}`, 340, 'font-weight="700" fill="#1d2733"')); }
  if (reja === 1) q.push(sizShu(4800, 19900, s, 9300, 18500));
  else q.push(sizShu(6350, 8950, s, 2975, 10300));
  const vb = { x1: -700, y1: -700, x2: 24600, y2: 25000 };
  const svg = rangsizSvg({ vb, xonaYozuv: false, olcham: false }).replace(/width="100%"/, 'width="100%" preserveAspectRatio="xMidYMid meet"');
  return { svg: svg.replace('</svg>', `${q.join('')}</svg>`), qavat: 2, reja, maydon: '617 m²', joy: reja === 1 ? "kirish zali, ZN2 zinasidan chiqishda" : 'K1 koridori kirishida, koworking tomondan',
    uskunalar: ['chiqish', 'otochirgich', 'ipr', 'aptechka', 'shit'] };
}

function qavat1() {
  const s = 230, w = 55, q = [];
  q.push(yol([[1900, 900], [1300, 1600], [1300, 2700], [2900, 3300], [2900, 4500], [3600, 5600], [3600, 6800], [3600, 8600]], w));   // zinadan → evak. darvoza → tambur → ko'cha
  q.push(yol([[5300, 3900], [4900, 4600], [3900, 5400]], w * .8));                                                                      // resepshndan
  q.push(qoy('chiqish', 5000, 8350, s * 1.3), T(5000, 8850, "Tashqi eshik — ko'chaga", 130, 'font-weight="700" fill="#0a5f2a"'));
  q.push(qoy('ipr', 3150, 5800, s), qoy('otochirgich', 2650, 5800, s), qoy('aptechka', 5650, 3900, s), qoy('telefon', 5650, 4250, s), qoy('ppk', 6050, 2950, s));
  q.push(sizShu(2050, 5800, s, 1900, 7000));
  const svg = rangsiz1Svg({ olcham: false }).replace(/width="[^"]+mm" height="[^"]+mm"/, 'width="100%"');
  return { svg: svg.replace('</svg>', `${q.join('')}</svg>`), qavat: 1, maydon: '~40 m² (kirish zali va tambur)', joy: 'kirish zali, tambur eshigi oldida',
    uskunalar: ['chiqish', 'otochirgich', 'ipr', 'aptechka', 'telefon', 'ppk'] };
}

function qavat3() {
  const s = 280, w = 70, q = [];
  q.push(yol([[8800, 6500], [6400, 4850], [5200, 4850], [3700, 3600], [3500, 1200], [2600, 1000]], w));      // o'quv xonasidan → koridor → zina
  q.push(yol([[7200, 1900], [5300, 1900], [5300, 3500], [4000, 3500]], w * .8));                              // hojatxonadan (tambur orqali)
  q.push(qoy('chiqish', 1600, 2800, s * 1.3), T(1600, 5100, 'ZN1 zinasi — pastga, orqa eshikka', 150, 'font-weight="700" fill="#0a5f2a"'));
  q.push(qoy('ipr', 3300, 1650, s), qoy('otochirgich', 3300, 2150, s));
  q.push(T(8825, 7800, "12 · O'quv xonasi", 300, 'font-weight="700" fill="#1d2733"'), T(9300, 2250, 'Hojatxona', 240, 'font-weight="700" fill="#1d2733"'),
    T(4350, 4300, 'Koridor', 240, 'font-weight="700" fill="#1d2733"'), T(2300, 7500, 'Qozonxona', 200, 'fill="#555"'), T(3000, 10600, 'Yopiq xona', 200, 'fill="#555"'));
  q.push(sizShu(3300, 2900, s, 4300, 6300));
  const svg = rangsiz3Svg({ olcham: false, yozuv: false }).replace(/width="[^"]+mm" height="[^"]+mm"/, 'width="100%"');
  return { svg: svg.replace('</svg>', `${q.join('')}</svg>`), qavat: 3, maydon: '118 m²', joy: 'koridor, zinadan chiqishda',
    uskunalar: ['chiqish', 'otochirgich', 'ipr'] };
}

// ---------- varaq ----------
const CSS = `
@page { size: 420mm 297mm; margin: 0 }
* { box-sizing: border-box; margin: 0; padding: 0 }
body { font-family: 'Liberation Sans', Arial, sans-serif; color: #111; }
.varaq { width: 420mm; height: 297mm; padding: 6mm 8mm; background: #fff; overflow: hidden; display: grid; grid-template-rows: 24mm 1fr 15mm; border: 1.2mm solid ${YASHIL}; }
header { display: grid; grid-template-columns: 1fr 92mm; align-items: start; border-bottom: .5mm solid ${YASHIL}; padding-bottom: 2mm; }
header h1 { font-size: 30pt; color: ${YASHIL}; letter-spacing: .5mm; line-height: 1; } header h1 small { font-size: 13pt; color: #333; letter-spacing: 0; }
header .obyekt { font-size: 11pt; margin-top: 1.5mm; font-weight: 700; }
.tasdiq { font-size: 8pt; line-height: 1.7; } .tasdiq b { font-size: 9pt; }
.asosiy { display: grid; grid-template-columns: 1fr 112mm; gap: 6mm; padding-top: 3mm; min-height: 0; }
.reja { display: flex; align-items: center; justify-content: center; min-height: 0; } .reja svg { max-height: 236mm; max-width: 100%; }
h2 { font-size: 10.5pt; color: #fff; background: ${YASHIL}; padding: .8mm 2mm; margin: 0 0 1.5mm; } h2.q { background: ${QIZIL}; }
.belgilar { display: grid; grid-template-columns: 11mm 1fr; gap: 1.3mm 2.5mm; align-items: center; font-size: 8.4pt; margin-bottom: 3mm; } .belgilar svg { display: block; }
ol { font-size: 8.6pt; line-height: 1.38; padding-left: 4.5mm; margin-bottom: 3mm; } ol li { margin-bottom: .8mm; } ol b { color: ${QIZIL}; }
.tel { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5mm; margin-bottom: 2mm; } .tel div { border: .4mm solid ${QIZIL}; border-radius: 1mm; padding: 1mm 2mm; font-size: 8pt; }
.tel b { display: block; font-size: 16pt; color: ${QIZIL}; }
footer { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 6mm; align-items: end; font-size: 8pt; border-top: .4mm solid #999; padding-top: 2mm; }
footer span { display: inline-block; border-bottom: .3mm solid #111; width: 45mm; }
`;
const ikon = (tur, mm = 9) => `<svg viewBox="0 0 100 100" width="${mm}mm" height="${mm}mm">${BELGI[tur](100)}</svg>`;
const chiziq = (zaxira) => `<svg viewBox="0 0 110 40" width="11mm" height="4mm">${yol([[5, 20], [105, 20]], 9, zaxira)}</svg>`;
const varaq = (Q) => `<section class="varaq">
  <header>
    <div><h1>EVAKUATSIYA REJASI${Q.reja ? ` <small>· ${Q.reja}-reja</small>` : ''}</h1>
      <div class="obyekt">${LOYIHA.brend} · ${LOYIHA.filial} — ${Q.qavat}-qavat (${Q.maydon})</div></div>
    <div class="tasdiq"><b>TASDIQLAYMAN</b><br>${LOYIHA.brend} direktori<br>
      <span style="display:inline-block;border-bottom:.3mm solid #111;width:30mm"></span> <b>Behzodjon Boltaboyev</b><br>«____» ______________ 2026-y.</div>
  </header>
  <div class="asosiy">
    <div class="reja">${Q.svg}</div>
    <div>
      <h2>SHARTLI BELGILAR</h2>
      <div class="belgilar">
        <div>${(() => `<svg viewBox="0 0 100 100" width="9mm" height="9mm"><circle cx="50" cy="50" r="30" fill="${QIZIL}" stroke="#fff" stroke-width="8"/></svg>`)()}</div><div><b>Siz shu yerdasiz</b> (${Q.joy})</div>
        <div>${chiziq(false)}</div><div>Asosiy evakuatsiya yo'li</div>
        ${Q.qavat === 2 ? `<div>${chiziq(true)}</div><div>Zaxira evakuatsiya yo'li</div>` : ''}
        ${Q.uskunalar.map(t => `<div>${ikon(t)}</div><div>${NOMI[t]}</div>`).join('')}
      </div>
      <h2 class="q">YONG'IN CHIQQANDA HARAKAT TARTIBI</h2>
      <ol>
        <li><b>101</b> ga qo'ng'iroq qiling: manzil, nima yonayotgani, ismingiz.</li>
        <li>Yaqin <b>IPR tugmasini</b> bosing (signalizatsiya va sirena yoqiladi).</li>
        <li>Odamlarni <b>yashil strelka</b> bo'yicha zinaga va tashqariga olib chiqing. Vahima qilmang, o'quvchilarni sanab chiqing.</li>
        <li>Tutun bo'lsa — engashib yuring, og'iz-burunni ho'l mato bilan yoping. Eshiklarni ortingizdan yoping.</li>
        <li>Xavfsiz bo'lsa — yong'inni <b>o't o'chirgich</b> bilan o'chirishga harakat qiling; elektr shitida tokni o'chiring.</li>
        <li>Yig'ilish joyi — <b>bino oldi</b> (ko'cha tomoni). O't o'chiruvchilarni kutib oling, binoda qolganlar haqida ayting.</li>
      </ol>
      <div class="tel"><div>Yong'in xizmati<b>101</b></div><div>Tez yordam<b>103</b></div><div>Militsiya<b>102</b></div><div>Yagona xizmat<b>112</b></div></div>
    </div>
  </div>
  <footer>
    <div>Rejani tuzdi: <span></span></div>
    <div>Yong'in xavfsizligi uchun mas'ul: <span></span></div>
    <div style="text-align:right">${LOYIHA.versiya} · ${new Date().toISOString().slice(0, 10)}</div>
  </footer>
</section>`;

function zinalarRasm() {
  const q = [];
  const belgi = (r, rang, matn, mx, my) => `<rect x="${r.x1}" y="${r.y1}" width="${r.x2 - r.x1}" height="${r.y2 - r.y1}" fill="${rang}" fill-opacity=".45" stroke="${rang}" stroke-width="90"/>` +
    `<rect x="${mx - 3300}" y="${my - 520}" width="6600" height="760" rx="120" fill="${rang}"/><text x="${mx}" y="${my}" font-size="430" font-weight="700" text-anchor="middle" fill="#fff" font-family="Liberation Sans, Arial">${matn}</text>`;
  q.push(belgi({ x1: 0, y1: 0, x2: 3000, y2: 6300 }, '#e65100', 'ZN1 — ZAXIRA ZINA', 9000, 5600), belgi({ x1: 0, y1: 18450, x2: 3650, y2: 21250 }, '#1565c0', 'ZN2 — ASOSIY ZINA (kirish)', 9800, 19600));
  q.push(`<line x1="3000" y1="4800" x2="5700" y2="5500" stroke="#e65100" stroke-width="60"/>`, `<line x1="3650" y1="19600" x2="6500" y2="19600" stroke="#1565c0" stroke-width="60"/>`);
  q.push(yol([[4800, 8200], [4800, 5550], [3200, 5550], [1700, 5000]], 130, true));
  for (const [n, kod, nom] of XONA_RAQAM) { const [cx, cy] = mk(X(kod)); if (n === 6) continue; q.push(T(cx, cy + 120, `${n} · ${nom.replace(' (server xonasi)', '')}`, 320, 'font-weight="700" fill="#1d2733"')); }
  const svg = rangsizSvg({ vb: { x1: -700, y1: -700, x2: 24600, y2: 25000 }, xonaYozuv: false, olcham: false });
  return `<section class="varaq" style="grid-template-rows:20mm 1fr 0">
  <header><div><h1 style="font-size:24pt">2-QAVAT ZINALARI: ZN1 VA ZN2</h1><div class="obyekt">${LOYIHA.brend} · ${LOYIHA.filial} — qaysi zina qayerda</div></div><div></div></header>
  <div class="asosiy"><div class="reja">${svg.replace('</svg>', `${q.join('')}</svg>`)}</div>
    <div style="font-size:10pt;line-height:1.5">
      <h2 style="background:#e65100">ZN1 — ZAXIRA ZINA</h2>
      <p>Binoning <b>shimoli-g'arbiy burchagida</b> (rejada chap yuqorida), ayollar hojatxonasi yonida. Koworkingning shimoliy devoridagi eshikdan
        <b>o'tish yo'lagiga</b>, undan chapdagi eshik orqali zinaga chiqiladi. Shu zina <b>3-qavatga</b> (o'quv xonasi va erkaklar hojatxonasi) ham olib chiqadi.</p>
      <p style="margin-top:2mm">Pastda — binoning <b>orqa tomonidagi eshikka</b> chiqadi: favqulodda vaziyatlar uchun qo'shimcha zaxira zina va eshik. O't o'chirgichlar — o'tish yo'lagida, zinaga kirishdan oldin chap tomonda.</p>
      <h2 style="background:#1565c0;margin-top:5mm">ZN2 — ASOSIY ZINA</h2>
      <p>Binoning <b>janubi-g'arbiy qismida</b>, kirish zali yonida — 1-qavatdagi turniket va resepshn bilan bog'langan zina. Hamma kunda shu zinadan kiradi; evakuatsiyaning asosiy yo'li ham shu.</p>
    </div></div><footer></footer></section>`;
}

const QAVATLAR = [qavat1(), qavat2(1), qavat2(2), qavat3()];
const html = `<!doctype html><html lang="uz"><head><meta charset="utf-8"><title>Evakuatsiya rejasi</title><style>${CSS}</style></head><body>${QAVATLAR.map(varaq).join('')}</body></html>`;
const htmlZina = `<!doctype html><html lang="uz"><head><meta charset="utf-8"><title>Zinalar</title><style>${CSS}</style></head><body>${zinalarRasm()}</body></html>`;

const require = createRequire(import.meta.url);
let chromium;
try { ({ chromium } = require('playwright')); } catch { ({ chromium } = require(join(process.execPath, '../../lib/node_modules/playwright'))); }
const brauzer = await chromium.launch();
const p = await brauzer.newPage({ viewport: { width: 1587, height: 1123 }, deviceScaleFactor: 2 });
await p.setContent(html, { waitUntil: 'load' });
await p.pdf({ path: join(CHIQISH, `Xadra_evakuatsiya_rejalari_${LOYIHA.versiya}.pdf`), width: '420mm', height: '297mm', printBackground: true, preferCSSPageSize: true });
const vs = await p.$$('section.varaq');
for (let i = 0; i < vs.length; i++) await vs[i].screenshot({ path: join(CHIQISH, `Xadra_evakuatsiya_rejasi_${QAVATLAR[i].qavat}-qavat${QAVATLAR[i].reja ? `_${QAVATLAR[i].reja}-reja` : ''}_${LOYIHA.versiya}.png`) });
await p.setContent(htmlZina, { waitUntil: 'load' });
await (await p.$('section.varaq')).screenshot({ path: join(CHIQISH, `Xadra_2-qavat_zinalar_ZN1_ZN2_${LOYIHA.versiya}.png`) });
await brauzer.close();
console.log('tayyor: evakuatsiya rejalari', QAVATLAR.map(q => q.qavat).join(', '));
