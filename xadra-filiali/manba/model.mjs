// PDP Academy · Xadra filiali, 2-qavat — geometriya modeli.
//
// Barcha o'lchamlar mm. Koordinata boshi — ichki yuzaning yuqori-chap burchagi,
// X o'ngga, Y pastga (mavjud holat chizmasidagi kabi). O'lchamlar chizma fotosidan
// olingan: joyida o'lchanmaguncha taxminiy.

export const LOYIHA = {
  brend: 'PDP Academy',
  filial: 'Xadra filiali',
  qavat: '2-qavat',
  manzil: 'Toshkent sh., Xadra',
  versiya: 'v1.2',
  sana: '09.10.2026',
  sanaISO: '2026-10-09',
  umumiy: 617,       // chizmadagi "Umumiy maydoni"
  foydali: 557.74,   // chizmadagi "Foydali maydoni"
};

export const H = 3500; // poldan shiftgacha — buyurtmachi: bino balandligi 3.5 m
export const ICHKI = { x: 23900, y: 24400 };
export const DEVOR = { chap: 400, ong: 400, yuqori: 300, past: 300 };

// Ustunlar to'ri (ustun markazlari). Chetki o'qlar devor ichida.
export const OQLAR = {
  x: [['1', -200], ['2', 6050], ['3', 12050], ['4', 18050], ['5', 24100]],
  y: [['A', -200], ['B', 6300], ['C', 12300], ['D', 18450], ['E', 24600]],
};
const OX = Object.fromEntries(OQLAR.x), OY = Object.fromEntries(OQLAR.y);

// ---------- Standart (Beruniy) ----------
// Xadra filialidagi partalar — ikki kishilik, 140 × 60 sm (buyurtmachi ma'lumoti)
export const PARTA = { eni: 1400, chuq: 600, kishi: 2 };
export const STUL = { eni: 380, chuq: 420, oraliq: 20 };
// Beruniy standarti (solishtirish uchun): bir kishilik parta 69 × 50 sm, 2 + 2 + 2, 4 qator
export const STANDART = { parta: { eni: 690, chuq: 500 }, bloklar: [2, 2, 2], yolak: 600, doska: 2440, qadam: 1300, qatorlar: 4, oxirgi: 6840 };

// ---------- Ustunlar ----------
const ustun = (kod, ox, oy, holat = 'mavjud') => ({ kod, ox, oy, x: OX[ox], y: OY[oy], o: 400, holat });
export const USTUNLAR = [
  ustun('U1', '2', 'B'), ustun('U2', '3', 'B'), ustun('U3', '4', 'B'),
  ustun('U4', '2', 'C'), ustun('U5', '3', 'C'), ustun('U6', '4', 'C'),
  ustun('U7', '2', 'D'),
  ustun('U8', '3', 'D', 'taxminiy'), ustun('U9', '4', 'D', 'taxminiy'),
  // tashqi devorlardagi ustunlar (chizmada ko'ringanlari)
  ...[['1', 'A'], ['3', 'A'], ['4', 'A'], ['5', 'A'], ['1', 'E'], ['2', 'E'], ['3', 'E'], ['4', 'E'], ['5', 'E'],
    ['1', 'B'], ['1', 'C'], ['1', 'D'], ['5', 'B'], ['5', 'C'], ['5', 'D']].map(([a, b]) => ustun('', a, b)),
].map(u => {
  // tashqi ustunlar ichki yuzaga tekislanadi
  const r = { ...u, x1: u.x - 200, x2: u.x + 200, y1: u.y - 200, y2: u.y + 200 };
  if (u.ox === '1') { r.x1 = -400; r.x2 = 0; }
  if (u.ox === '5') { r.x1 = ICHKI.x; r.x2 = ICHKI.x + 400; }
  if (u.oy === 'A') { r.y1 = -400; r.y2 = 0; }
  if (u.oy === 'E') { r.y1 = ICHKI.y; r.y2 = ICHKI.y + 400; }
  r.ichki = !!u.kod;
  return r;
});

// ---------- Fasadlar yo'nalishi (buyurtmachi, 12.10) ----------
// Quyosh pastki (old, ko'cha) fasad tomondan chiqadi, tushda koworking tomonida (9:00–15:00), yuqori (orqa) fasad tomonga botadi.
export const FASAD_YON = { past: 'sharq', chap: 'janub', yuqori: "g'arb", ong: 'shimol' };

// ---------- Derazalar ----------
// devor: yuqori | past | chap; a..b — devor bo'ylab oraliq; tokcha/tepa — poldan, mm (berilmasa 900/2600 — taxminiy).
// Sinflarning ko'chaga qaragan fasadlari (buyurtmachi, 12.10) — to'liq oynali, ikki qavatli shisha (steklopaket),
// ustiga reklama plyonkasi tortiladi; oyna ustunlar orasida butun xona eni bo'ylab:
//   SR1–SR3 (yuqori, g'arb): pastida 1 m devor, ustida devor bor (tepasi ~3.1 m — taxminiy, joyida o'lchanadi);
//   SR5–SR7 (past, sharq): poldan shiftgacha oyna.
const VITRAJ_G = { tokcha: 1000, tepa: 3100, vitraj: true }, VITRAJ_S = { tokcha: 0, tepa: H, vitraj: true };
export const DERAZALAR = [
  { devor: 'yuqori', a: 900, b: 2100 },
  { devor: 'yuqori', a: 6250, b: 11850, ...VITRAJ_G },
  { devor: 'yuqori', a: 12250, b: 17850, ...VITRAJ_G },
  { devor: 'yuqori', a: 18250, b: ICHKI.x, ...VITRAJ_G },
  { devor: 'past', a: 1775, b: 4175 },
  { devor: 'past', a: 6250, b: 11850, ...VITRAJ_S },
  { devor: 'past', a: 12250, b: 17850, ...VITRAJ_S },
  { devor: 'past', a: 18250, b: ICHKI.x, ...VITRAJ_S },
  { devor: 'chap', a: 2400, b: 3600 },
  { devor: 'chap', a: 8100, b: 10500 },
  { devor: 'chap', a: 14175, b: 16575 },
  { devor: 'chap', a: 19250, b: 20450 },
  { devor: 'chap', a: 22300, b: 23600 },
].map(d => ({ tokcha: 900, tepa: 2600, ...d, yon: FASAD_YON[d.devor] })).map(d => {
  if (d.devor === 'yuqori') return { ...d, x1: d.a, x2: d.b, y1: -DEVOR.yuqori, y2: 0 };
  if (d.devor === 'past') return { ...d, x1: d.a, x2: d.b, y1: ICHKI.y, y2: ICHKI.y + DEVOR.past };
  return { ...d, x1: -DEVOR.chap, x2: 0, y1: d.a, y2: d.b };
});

// ---------- Devorlar ----------
// holat: tashqi | mavjud (saqlanadi) | yangi | buziladi
const d = (x1, x2, y1, y2, holat, izoh = '') => ({ x1, x2, y1, y2, holat, izoh });
const sh = (x1, x2, y1, y2) => ({ ...d(x1, x2, y1, y2, 'yangi', 'shisha devor'), shisha: true });
// Koridor oxiri (buyurtmachi va founder, 16.10): K1 va K2 4-xona orqali uning o'rtasigacha davom etadi; u yerda koridor
// ko'ndalang GKL devor bilan yopiladi, orqasi — kladovka (ombor). Kanalli konditsioner kladovka shifti ustida, devorga taqalib
// turadi (kladovka uni shovqindan ajratadi): havoni koridor bo'ylab to'g'ri kanal bilan beradi, tashqi havo (30%) — 3-xonaning
// ko'cha tomonidan (vent-chizma.mjs). 3-, 4-, 5-xonaning koridor tomoni kladovkagacha shisha.
export const KLADOVKA = { x: 21000, t: 100, eshik: 800 };   // ko'ndalang devor yuzi (koridor tomoni), qalinligi, eshik eni
const KX = KLADOVKA.x;

const tashqi = [
  d(-DEVOR.chap, ICHKI.x + DEVOR.ong, -DEVOR.yuqori, 0, 'tashqi'),
  d(-DEVOR.chap, ICHKI.x + DEVOR.ong, ICHKI.y, ICHKI.y + DEVOR.past, 'tashqi'),
  d(-DEVOR.chap, 0, 0, ICHKI.y, 'tashqi'),
  d(ICHKI.x, ICHKI.x + DEVOR.ong, 0, ICHKI.y, 'tashqi'),
];

// O'zgarmaydigan blok: ZN1 zinasi va sanuzel bloki (2–6), ZN2 zinasi, 12-xona.
const qotgan = [
  d(3000, 3100, 0, 5300, 'mavjud'), d(3000, 3100, 6100, 6300, 'mavjud'),
  d(4350, 4450, 0, 3850, 'mavjud'),
  d(3100, 3350, 1600, 1700, 'mavjud'), d(3950, 4800, 1600, 1700, 'mavjud'), d(5400, 5900, 1600, 1700, 'mavjud'),
  d(3100, 3500, 3850, 3950, 'mavjud'), d(4150, 4750, 3850, 3950, 'mavjud'), d(5400, 5900, 3850, 3950, 'mavjud'),
  d(5900, 6250, 0, 6300, 'mavjud'),
  d(0, 4450, 6300, 6500, 'mavjud'), d(5150, 6250, 6300, 6500, 'mavjud'),
  // ZN2 zinasi bilan koworking orasidagi devor buziladi (buyurtmachi, 14.10) — o'rniga zina panjarasi (PANJARA)
  d(0, 3650, 18350, 18450, 'buziladi', 'ZN2 to\'sig\'i — o\'rniga zina panjarasi'),
  d(0, 4550, 21250, 21450, 'mavjud'), d(5450, 5950, 21250, 21450, 'mavjud'),
];

// Yangi bo'linish (buyurtmachi namunasi bo'yicha):
// yuqori qator 1–3-xona | K1 koridori | xizmat xonalari 1–4 va 4-xona | K2 koridori | pastki qator 7–5-xona;
// chap qanotda koworking / tadbirlar zali.
const ichki = [
  // 2-o'q (B) — koworking va asosiy blok orasida; K1 va K2 uchun ochiq
  d(5950, 6250, 6500, 7400, 'mavjud'), d(5950, 6250, 7400, 7800, 'yangi', 'bo\'shliq yopiladi'),
  d(5950, 6250, 9300, 10000, 'yangi', 'bo\'shliq yopiladi'), d(5950, 6250, 10000, 12100, 'mavjud'),
  d(5950, 6250, 12500, 15100, 'mavjud'), d(5950, 6150, 15100, 16200, 'buziladi', 'K2 koridori'),
  d(5950, 6150, 16600, 18250, 'yangi', 'bo\'shliq yopiladi'), d(5950, 6150, 18650, 21250, 'yangi', 'bo\'shliq yopiladi'),
  d(5950, 6150, 21250, ICHKI.y, 'mavjud'),
  // eski o'rta devor (C o'qi): xizmat xonalari zonasida QOLADI (buyurtmachi, 14.10) — XZ1–XZ4 shu devor bilan 2 qatorga
  // bo'linadi (K1 tomonda XZ4, XZ3; K2 tomonda XZ1, XZ2 — sotuv va admin yonma-yon); 4-xona ichidagi bo'laklari buziladi
  d(6250, 11850, 12200, 12400, 'mavjud', 'eski o\'rta devor — qoladi'), d(12250, 17850, 12200, 12400, 'mavjud', 'eski o\'rta devor — qoladi'),
  d(18250, 19000, 12200, 12400, 'buziladi', 'eski o\'rta devor'), d(20500, ICHKI.x, 12200, 12400, 'buziladi', 'eski o\'rta devor'),
  d(0, 4200, 12200, 12400, 'buziladi', '7 va 11-xonalar orasidagi devor'),
  // 3-o'q (C)
  d(11950, 12150, 0, 7700, 'mavjud'), d(11950, 12150, 9400, 10300, 'yangi', 'bo\'shliq yopiladi'),
  d(11950, 12150, 10300, 12100, 'mavjud'), d(11950, 12150, 12500, 15000, 'mavjud'),
  d(11950, 12150, 15100, 16600, 'buziladi', 'K2 koridori'), d(11950, 12150, 16700, 18850, 'mavjud'),
  d(11950, 12150, 18850, 21600, 'yangi', 'bo\'shliq yopiladi'), d(11950, 12150, 21600, ICHKI.y, 'mavjud'),
  // 4-o'q (D)
  d(17950, 18150, 0, 7700, 'mavjud'), d(17950, 18150, 7800, 7900, 'buziladi', 'K1 koridori'),
  d(17950, 18150, 9400, 10400, 'yangi', 'bo\'shliq yopiladi'), d(17950, 18150, 10400, 12100, 'mavjud'),
  d(17950, 18150, 12500, 15000, 'mavjud'), d(17950, 18150, 15100, 16600, 'buziladi', 'K2 koridori'),
  d(17950, 18150, 16700, 18850, 'mavjud'), d(17950, 18150, 18850, 21600, 'yangi', 'bo\'shliq yopiladi'),
  d(17950, 18150, 21600, ICHKI.y, 'mavjud'),
  // Sinflarning koridor tomonidagi devorlari — shisha; eshik yonidagi ustunchalar (kesaklar) va
  // mavjud devor uchlari kar qoladi.
  // K1 shimoliy devori — eshiklar bilan (1, 2-xona eshigi doska tomonda, 3-xonaniki orqada)
  sh(6250, 10750, 7700, 7800), d(11750, 12150, 7700, 7800, 'yangi'), sh(12150, 16750, 7700, 7800),
  d(17750, 18300, 7700, 7800, 'yangi'), sh(19300, KX, 7700, 7800), d(KX, ICHKI.x, 7700, 7800, 'yangi', 'kladovka'),
  // K1 janubiy devori: XZ4 (call-markaz) va XZ3 (ustozlar) oldi — shisha, eshiklari bilan (XZ4 eshigi o'rtada);
  // 3-o'qdagi mavjud devor uchi va 4-xonaning devorlari GKL
  sh(6250, 8600, 9300, 9400), sh(9600, 11950, 9300, 9400), d(11950, 12150, 9300, 9400, 'yangi'),
  sh(12150, 12300, 9300, 9400), sh(13300, 17950, 9300, 9400), d(17950, 18150, 9300, 9400, 'yangi'),
  sh(18150, KX, 9300, 9400), d(KX, ICHKI.x, 9300, 9400, 'yangi', 'kladovka'),
  // 4-xona doska devori (17.10): U6 ustuni bilan tekis GKL qoplama, 100 mm (ustun ikki tomonida)
  d(18150, 18250, 9400, 12100, 'yangi', 'doska devori qoplamasi'), d(18150, 18250, 12500, 15000, 'yangi', 'doska devori qoplamasi'),
  // K2 shimoliy devori: XZ1 (offline sotuv) va XZ2 (admin) oldi — shisha; XZ2 eshigi o'rtada (14.10), XZ1 eshigi g'arbiy
  // chetda — koworking tomonda (buyurtmachi, 18.10), oldida 150 mm GKL ustuncha
  d(6250, 6400, 15000, 15100, 'yangi'), sh(7400, 11950, 15000, 15100), d(11950, 12150, 15000, 15100, 'yangi'),
  sh(12150, 14550, 15000, 15100), sh(15550, 17950, 15000, 15100), d(17950, 18250, 15000, 15100, 'yangi'),
  // 4-xona: eshik K2 shimoliy devorida (orqa tomonda); devori kladovkagacha shisha
  sh(19250, KX, 15000, 15100), d(KX, ICHKI.x, 15000, 15100, 'yangi', 'kladovka'),
  // K2 janubiy devori (5–7-xonalar) — eshiklar bilan
  d(6150, 6350, 16600, 16700, 'yangi'), sh(7350, 11950, 16600, 16700), d(11950, 12350, 16600, 16700, 'yangi'),
  sh(13350, 17950, 16600, 16700), d(17950, 18300, 16600, 16700, 'yangi'), sh(19300, KX, 16600, 16700), d(KX, ICHKI.x, 16600, 16700, 'yangi', 'kladovka'),
  // kladovkalar: koridor oxiridagi ko'ndalang devor, o'rtasida eshik (logoli variantda — yashirin, devor bilan bir xil qoplama)
  ...[[7800, 9300], [15100, 16600]].flatMap(([y1, y2]) => {
    const m = (y1 + y2) / 2, h = KLADOVKA.eshik / 2;
    return [d(KX, KX + KLADOVKA.t, y1, m - h, 'yangi', 'kladovka'), d(KX, KX + KLADOVKA.t, m + h, y2, 'yangi', 'kladovka')];
  }),
];

export const DEVORLAR = [...tashqi, ...qotgan, ...ichki];

// Zina panjarasi (perila): kirish qismida ZN2 zinasi koworkingga ochiladi — devor o'rniga zina tuynugi chetida metall
// panjara (buyurtmachi, 14.10). y — panjara o'qi (tuynuk cheti), bal — balandligi, mm.
export const PANJARA = [
  { kod: 'P1', x1: 0, x2: 3650, y: 18450, bal: 1100, izoh: "ZN2 zinasi — koworking tomoni (devor o'rniga)" },
];

// ---------- Koridorlar: logotip devori va doskalar ----------
// Ikkala koridor (K1, K2) oxirida 4-xonaning devori GKL; markazida yorituvchi (ichidan yoritilgan) PDP Academy logotipi —
// koridor boshidan (koworkingdan) to'g'ri qaraganda ko'rinadi. Logotip design.pdp.uz dan (asosiy, to'q fon uchun).
// Buyurtmachi (15.10, Jahon School namunasi): devor pardozi — markazda marmar ko'rinishli panel (1.0 m, logotip ~0.9 m,
// och fon uchun), ikki yonida 250 mm mox polosalari va yashil LED; shiftdan devorga egilib tushadigan yog'och reykali
// kanopi (~2.4 m); koridor shiftida ko'ndalang chiziqli chiroqlar va chetlarida yashil LED — 3D (blender2.py, KOR_OXIR).
// en — logotip eni, bal — balandligi, z — markazi poldan, mm.
// 16.10: koridor oxiri endi kladovkaning ko'ndalang devori (x = KLADOVKA.x). Buyurtmachi: ikki variant — logoli (marmar
// panel, mox, reykalar; kladovka eshigi yashirin, panel bilan bir xil) va logosiz (oddiy oq devor, oddiy eshik).
// Logoli variantda kladovka eshigi (800) — yashirin, bargi marmar panel bilan bir xil qoplangan (dastasiz, bosib ochiladi);
// logotip shu barg markazida, eni 0.7 m — barg chegarasidan chiqmaydi.
export const KORIDOR_LOGO = [['K1', 7800, 9300], ['K2', 15100, 16600]].map(([koridor, y1, y2]) => ({
  koridor, x: KX, y1, y2, en: 700, bal: 205, z: 1650, panel: { en: 1500, z1: 0, z2: H },
}));
export const KORIDOR_OXIRI_VARIANT = ['logoli', 'logosiz'];
// E'lonlar doskasi va e'tirof doskasi (faxriylar, oy o'quvchisi nomzodlari). Buyurtmachi (14.10): xizmat xonalarining
// oldi shisha — koridorlarda kar devor qolmadi, doskalar koworkingning shimoliy (mavjud) devoriga ko'chirildi:
// K1 koridoriga kirishda va koworkingdan ko'rinadi. y — devor yuzi, yon — xona qaysi tomonda (−1: yuqorida, +1: pastda); z1..z2 — balandlik.
export const DOSKALAR = [
  { kod: 'E1', tur: 'elon', koridor: 'KW', x1: 300, x2: 2100, y: 6500, yon: +1, z1: 950, z2: 1950 },
  { kod: 'T1', tur: 'etirof', koridor: 'KW', x1: 2450, x2: 4250, y: 6500, yon: +1, z1: 950, z2: 1950 },
];
export const DOSKA_NOMI = { elon: "E'lonlar", etirof: "E'tirof doskasi" };

// ---------- Eshiklar ----------
// devor: 'h' (gorizontal devorda, a..b bo'yicha X) yoki 'v' (vertikal devorda, a..b bo'yicha Y).
// yuz — eshik polotnosi ochiladigan tomondagi devor yuzasi koordinatasi; yon: +1/-1 ochilish yo'nalishi.
// ilgak: 'a' | 'b' — qaysi uchida ilgak. Yangi eshiklarning hammasi shisha (buyurtmachi).
const e = (kod, devor, a, b, yuz, yon, ilgak, holat = 'yangi') => ({ kod, devor, a, b, yuz, yon, ilgak, holat, en: b - a, shisha: holat === 'yangi' });
// Founder (16.10): koridor eshiklari 1 m, yonga suriladigan (Damas eshigi kabi) — barg xona ichida, devor bo'ylab
// suriladi (park: 'a' — x kichik tomonga, 'b' — katta tomonga); ilgak yo'q. yuz — xona tomonidagi devor yuzi, yon — xona tomoni.
const se = (kod, a, yuz, yon, park) => ({ ...e(kod, 'h', a, a + 1000, yuz, yon, park), surma: true, park });
export const SURMA = { barg: 40, oraliq: 15, ustma: 30 };   // barg qalinligi, devordan oraliq, ochiq o'rin chetiga kirishi, mm
// suriladigan barg (rejada): yopiq yoki ochiq holat — to'rtburchak
export const surmaBarg = (e, ochiq = false) => {
  const s = e.park === 'a' ? -1 : 1, d = ochiq ? s * e.en : 0;
  const y1 = e.yuz + e.yon * SURMA.oraliq, y2 = e.yuz + e.yon * (SURMA.oraliq + SURMA.barg);
  return { x1: e.a - SURMA.ustma + d, x2: e.b + SURMA.ustma + d, y1: Math.min(y1, y2), y2: Math.max(y1, y2) };
};
export const ESHIKLAR = [
  se('SR1', 10750, 7700, -1, 'a'),
  se('SR2', 16750, 7700, -1, 'a'),
  se('SR3', 18300, 7700, -1, 'b'),
  se('SR4', 18250, 15000, -1, 'b'),
  se('SR5', 18300, 16700, +1, 'b'),
  se('SR6', 12350, 16700, +1, 'b'),
  se('SR7', 6350, 16700, +1, 'b'),
  // XZ2 (admin) — K2 tomonda, old tomonining o'rtasida (buyurtmachi, 14.10); XZ1 (sotuv) — g'arbiy chetda, koworking tomonda (18.10);
  // XZ3 — joyida; XZ4 (call-markaz) — K1 tomonda, o'rtada
  se('XZ1', 6400, 15000, -1, 'b'),
  se('XZ2', 14550, 15000, -1, 'b'),
  se('XZ3', 12300, 9400, +1, 'b'),
  se('XZ4', 8600, 9400, +1, 'b'),
  // kladovka eshiklari (koridor oxirida, 800, kladovka ichiga ochiladi; logoli variantda yashirin)
  ...[['KL1', 8150], ['KL2', 15450]].map(([kod, a]) => ({ ...e(kod, 'v', a, a + KLADOVKA.eshik, KX + KLADOVKA.t, +1, 'a'), shisha: false, kladovka: true })),
  e('X12', 'h', 4550, 5450, 21250, -1, 'b', 'mavjud'),
  e('SU6', 'h', 4450, 5150, 6500, +1, 'a', 'mavjud'),
  e('ZN1', 'v', 5300, 6100, 3100, +1, 'b', 'mavjud'),
  e('SU2', 'h', 3350, 3950, 1700, +1, 'a', 'mavjud'),
  e('SU3', 'h', 4800, 5400, 1700, +1, 'b', 'mavjud'),
  e('SU4', 'h', 3500, 4150, 3950, +1, 'a', 'mavjud'),
  e('SU5', 'h', 4750, 5400, 3950, +1, 'b', 'mavjud'),
];

// ---------- Zinalar ----------
export const ZINALAR = [
  { kod: 'ZN1', x1: 0, y1: 0, x2: 3000, y2: 6300,
    marshlar: [{ x1: 150, x2: 1450, y1: 1300, y2: 4400, yo: 'y' }, { x1: 1550, x2: 2850, y1: 1300, y2: 4400, yo: 'y' }],
    strelka: { x: 2200, y1: 1600, y2: 4200, matn: 'pastga' } },
  { kod: 'ZN2', x1: 0, y1: 18450, x2: 3650, y2: 21250,
    marshlar: [{ x1: 1500, x2: 3650, y1: 18550, y2: 19850, yo: 'x' }, { x1: 150, x2: 1400, y1: 19950, y2: 21150, yo: 'y' }],
    strelka: { x: 700, y1: 20150, y2: 21000, matn: '1-qavat' } },
];

// ---------- Xonalar ----------
// doska: 'yuqori' (y1 devori) | 'past' (y2 devori) | 'chap' (x1 devori) | 'ong' (x2 devori)
// deraza: xonaning derazali devori. Doska derazaga qarama-qarshi emas, yon devorda —
// deraza o'quvchilarning chap tomonida qoladi, yorug'lik doska va proyektor ekraniga tushmaydi.
// SR1–SR7 = namunadagi 1–7-xona (yuqori qator 1–3, o'ngda 4, pastki qator o'ngdan chapga 5–7).
// Yon devordagi doska uchun to'r: 7.70 m devor bo'ylab 4 ta ikki kishilik parta (oralarida 60 sm yo'lak),
// 5.70–5.80 m chuqurlikda 3 qator. Deraza tomonda devorgacha 20 sm (radiator), qolgani koridor tomonda.
const YON_TOR = { bloklar: [1, 1, 1, 1], yolak: 600, doska: 1850, qadam: 1300, qatorlar: 3, oynaChekka: 200 };
export const XONALAR = [
  { kod: 'SR1', nomi: 'Study Room 1', tur: 'sinf', x1: 6250, y1: 0, x2: 11950, y2: 7700, doska: 'ong', deraza: 'yuqori', eshik: 'SR1', eskiRaqam: '8', koridor: 'K1', sinf: YON_TOR },
  { kod: 'SR2', nomi: 'Study Room 2', tur: 'sinf', x1: 12150, y1: 0, x2: 17950, y2: 7700, doska: 'ong', deraza: 'yuqori', eshik: 'SR2', eskiRaqam: '9', koridor: 'K1', sinf: YON_TOR },
  // 3-xona eshigi K1 da (koridor 16.10 dan 4-xona o'rtasigacha davom etadi). Buyurtmachi (09.10): doska va ustoz joyi kirish tomonida —
  // chap (2-xona bilan umumiy) devorda; eshik doska oldidagi bo'sh zonaga ochiladi, 4 + 4 + 4 parta sig'adi.
  // Deraza bu xonada o'quvchilarning o'ng tomonida qoladi.
  { kod: 'SR3', nomi: 'Study Room 3', tur: 'sinf', x1: 18150, y1: 0, x2: ICHKI.x, y2: 7700, doska: 'chap', deraza: 'yuqori', eshik: 'SR3', eskiRaqam: '10', koridor: 'K1', sinf: YON_TOR },
  // 4-xona (16.10): koridorlar uning orqali davom etgani uchun kichraydi — to'rtburchak 5.75 × 5.6 m. Doska o'ng asosiy (tashqi)
  // devorda; 5.6 m devor bo'ylab 3 ta ikki kishilik parta (oralarida 60 sm yo'lak), 3 qator — 18 o'rin.
  // 4-xona (17.10): doska eshik tomonida — g'arbiy devorda; U6 ustuni devordan 100 mm chiqadi, shuning uchun doska devori
  // ustun bilan tekis GKL qoplanadi (doskaOfset); doska → 1-parta 1.8 m (orqa bo'sh zona saqlanishi uchun)
  { kod: 'SR4', nomi: 'Study Room 4', tur: 'sinf', x1: 18150, y1: 9400, x2: ICHKI.x, y2: 15000, doska: 'chap', doskaOfset: 100, eshik: 'SR4', eskiRaqam: '10 va 15 (o\'rta qism)', koridor: 'K2',
    sinf: { ...YON_TOR, bloklar: [1, 1, 1], doska: 1800 } },
  { kod: 'SR5', nomi: 'Study Room 5', tur: 'sinf', x1: 18150, y1: 16700, x2: ICHKI.x, y2: ICHKI.y, doska: 'chap', deraza: 'past', eshik: 'SR5', eskiRaqam: '15', koridor: 'K2', sinf: YON_TOR },
  { kod: 'SR6', nomi: 'Study Room 6', tur: 'sinf', x1: 12150, y1: 16700, x2: 17950, y2: ICHKI.y, doska: 'chap', deraza: 'past', eshik: 'SR6', eskiRaqam: '14', koridor: 'K2', sinf: YON_TOR },
  { kod: 'SR7', nomi: 'Study Room 7', tur: 'sinf', x1: 6150, y1: 16700, x2: 11950, y2: ICHKI.y, doska: 'chap', deraza: 'past', eshik: 'SR7', eskiRaqam: '13', koridor: 'K2', sinf: YON_TOR },
  // Xizmat xonalari (buyurtmachi, 14.10): eski o'rta devor qoladi — 2 × 2 xona, oldi shisha, har biriga eshik
  { kod: 'XZ1', nomi: 'Offline sotuv bo\'limi', qisqa: 'sotuv', tur: 'xizmat', x1: 6250, y1: 12400, x2: 11950, y2: 15000, eshik: 'XZ1', eskiRaqam: '13', odam: 6 },
  { kod: 'XZ2', nomi: 'Admin', qisqa: 'admin', tur: 'xizmat', x1: 12150, y1: 12400, x2: 17950, y2: 15000, eshik: 'XZ2', eskiRaqam: '14', odam: 4 },
  { kod: 'XZ3', nomi: 'Ustozlar xonasi', qisqa: 'ustozlar', odam: 9, tur: 'xizmat', x1: 12150, y1: 9400, x2: 17950, y2: 12200, eshik: 'XZ3', eskiRaqam: '9' },
  { kod: 'XZ4', nomi: 'Call-markaz va online sotuv', qisqa: 'call-markaz', odam: 5, tur: 'xizmat', x1: 6250, y1: 9400, x2: 11950, y2: 12200, eshik: 'XZ4', eskiRaqam: '8' },
  { kod: 'KW', nomi: 'Koworking / Tadbirlar zali', tur: 'koworking', x1: 0, y1: 6500, x2: 5950, y2: 18350, eskiRaqam: '7, 11' },
  { kod: 'X12', nomi: 'CEO xonasi', qisqa: 'CEO', odam: 5, tur: 'ofis', x1: 0, y1: 21450, x2: 5950, y2: ICHKI.y, eshik: 'X12', eskiRaqam: '12', qotgan: true },
  { kod: 'K1', nomi: 'Koridor 1500', tur: 'koridor', x1: 5950, y1: 7800, x2: KX, y2: 9300 },
  { kod: 'K2', nomi: 'Koridor 1500', tur: 'koridor', x1: 5950, y1: 15100, x2: KX, y2: 16600 },
  { kod: 'KL1', nomi: 'Kladovka (K1 oxiri; ustida konditsioner KK1)', qisqa: 'kladovka', tur: 'kladovka', x1: KX + KLADOVKA.t, y1: 7800, x2: ICHKI.x, y2: 9300, eshik: 'KL1' },
  { kod: 'KL2', nomi: 'Kladovka (K2 oxiri; ustida konditsioner KK2)', qisqa: 'kladovka', tur: 'kladovka', x1: KX + KLADOVKA.t, y1: 15100, x2: ICHKI.x, y2: 16600, eshik: 'KL2' },
  { kod: 'ZL', nomi: 'Kirish zali', tur: 'koridor', x1: 3650, y1: 18350, x2: 5950, y2: 21250 },
  { kod: 'ZN1', nomi: 'Zina 1 (zaxira)', tur: 'zina', x1: 0, y1: 0, x2: 3000, y2: 6300, qotgan: true, chizmaMaydon: 18.79 },
  { kod: 'ZN2', nomi: 'Zina 2 (asosiy)', tur: 'zina', x1: 0, y1: 18450, x2: 3650, y2: 21250, qotgan: true },
  { kod: '2', nomi: 'Ayollar WC — 1-kabina', tur: 'sanuzel', x1: 3100, y1: 0, x2: 4350, y2: 1600, qotgan: true, chizmaMaydon: 2.00 },
  { kod: '3', nomi: 'Ayollar WC — 2-kabina', tur: 'sanuzel', x1: 4450, y1: 0, x2: 5900, y2: 1600, qotgan: true, chizmaMaydon: 2.24 },
  { kod: '4', nomi: 'Ayollar WC — 1-tambur', tur: 'sanuzel', x1: 3100, y1: 1700, x2: 4350, y2: 3850, qotgan: true, chizmaMaydon: 2.68 },
  { kod: '5', nomi: 'Ayollar WC — 2-tambur', tur: 'sanuzel', x1: 4450, y1: 1700, x2: 5900, y2: 3850, qotgan: true, chizmaMaydon: 3.01 },
  { kod: '6', nomi: "O'tish yo'lagi (ZN1 — 3-qavatga)", tur: 'sanuzel', x1: 3100, y1: 3950, x2: 5900, y2: 6300, qotgan: true, chizmaMaydon: 6.54 },
];

// ---------- Ayollar hojatxonasi (2–5-xonalar, devorlari o'zgarmaydi) ----------
// Buyurtmachi (09.10): 6-xona xo'jalik emas — koworkingdan ZN1 zinasiga (3-qavatga) o'tish yo'lagi, odamlar o'tib-qaytadi.
// Shuning uchun hojatxona 2 ta kabina, eng ichkarida (2 va 3-xona, unitaz); oldida tambur (4 va 5-xona, rakovina).
// Har biriga ikki eshik orqali kiriladi: yo'lakdan eshik ochilganda faqat tambur ko'rinadi, kabina eshigi yopiq turadi.
// unitaz: [x, y] — orqasi shimoliy devorda; rakovina: [x, y, burilish] — jo'mrak tomoni devorda.
export const AYOLLAR_WC = {
  kabinalar: ['2', '3'], tamburlar: ['4', '5'], yolak: '6',
  unitaz: [[3725, 290], [5175, 290]],
  rakovina: [[3310, 3260, -90], [5690, 3260, 90]],
};
export const wcJihozlari = () => [
  ...AYOLLAR_WC.unitaz.map(([x, y]) => ({ x1: x - 190, x2: x + 190, y1: y - 270, y2: y + 270, tur: 'unitaz' })),
  ...AYOLLAR_WC.rakovina.map(([x, y]) => ({ x1: x - 200, x2: x + 200, y1: y - 260, y2: y + 260, tur: 'rakovina' })),
];

// Xonaning to'rtburchak bo'laklari (4-xona L-shaklida)
export const bolaklar = x => x.bolaklar || [{ x1: x.x1, x2: x.x2, y1: x.y1, y2: x.y2 }];

// Mavjud holat chizmasidagi xonalar (1-varaq uchun)
export const ESKI_XONALAR = [
  ['1', 18.79, 1500, 3150], ['2', 2.00, 3725, 800], ['3', 2.24, 5175, 800], ['4', 2.68, 3725, 2775],
  ['5', 3.01, 5175, 2775], ['6', 6.54, 4500, 5100], ['7', 33.88, 2975, 9350], ['8', null, 9100, 6100],
  ['9', 70.56, 15050, 6100], ['10', 69.99, 21025, 6100], ['11', 52.48, 2975, 15400], ['12', 17.37, 2975, 22925],
  ['13', 69.40, 9050, 18900], ['14', 69.40, 15050, 18900], ['15', 68.84, 21025, 18900],
];

// ---------- Jihozlar ----------
// Sinfning lokal koordinatalari: u — doska devori bo'ylab, v — doskadan xona ichiga.
// G(u, v) → nuqta, R(u1, u2, v1, v2) → to'rtburchak, U(x, y) → { u, v }; f — o'quvchining qarash yo'nalishi.
export function lokal(x) {
  const t = x.doska, gor = t === 'yuqori' || t === 'past';
  const W = gor ? x.x2 - x.x1 : x.y2 - x.y1;
  const D = gor ? x.y2 - x.y1 : x.x2 - x.x1;
  const G = (u, v) => t === 'yuqori' ? { x: x.x1 + u, y: x.y1 + v }
    : t === 'past' ? { x: x.x1 + u, y: x.y2 - v }
    : t === 'chap' ? { x: x.x1 + v, y: x.y1 + u }
    : { x: x.x2 - v, y: x.y1 + u };
  const R = (u1, u2, v1, v2) => {
    const a = G(u1, v1), b = G(u2, v2);
    return { x1: Math.min(a.x, b.x), x2: Math.max(a.x, b.x), y1: Math.min(a.y, b.y), y2: Math.max(a.y, b.y) };
  };
  const U = (px, py) => t === 'yuqori' ? { u: px - x.x1, v: py - x.y1 }
    : t === 'past' ? { u: px - x.x1, v: x.y2 - py }
    : t === 'chap' ? { u: py - x.y1, v: px - x.x1 }
    : { u: py - x.y1, v: x.x2 - px };
  const T = r => {
    const a = U(r.x1, r.y1), b = U(r.x2, r.y2);
    return { u1: Math.min(a.u, b.u), u2: Math.max(a.u, b.u), v1: Math.min(a.v, b.v), v2: Math.max(a.v, b.v) };
  };
  const f = { yuqori: { x: 0, y: -1 }, past: { x: 0, y: 1 }, chap: { x: -1, y: 0 }, ong: { x: 1, y: 0 } }[t];
  return { W, D, G, R, U, T, f };
}

function joylash(xona) {
  const s = { ...STANDART, doskaEni: 3000, ...(xona.sinf || {}) };
  const { W, D, R: L, U } = lokal(xona);
  const o = xona.doskaOfset || 0;   // doska devori qoplamasi qalinligi (doska va jihozlar shuncha suriladi)
  const blokEni = s.bloklar.reduce((t, n) => t + n * PARTA.eni, 0) + (s.bloklar.length - 1) * s.yolak;
  let u0 = (W - blokEni) / 2;
  // derazali xonada deraza tomondagi chekka belgilangan (radiator uchun), qolgani qarama-qarshi tomonga
  if (s.oynaChekka != null && xona.deraza) {
    const ou = { yuqori: U((xona.x1 + xona.x2) / 2, xona.y1), past: U((xona.x1 + xona.x2) / 2, xona.y2), chap: U(xona.x1, (xona.y1 + xona.y2) / 2) }[xona.deraza].u;
    u0 = ou < W / 2 ? s.oynaChekka : W - blokEni - s.oynaChekka;
  }
  const orinEni = PARTA.eni / PARTA.kishi;   // bitta o'quvchiga parta eni
  const partalar = [], stullar = [];
  const sxema = s.sxema || Array.from({ length: s.qatorlar }, () => s.bloklar);
  s.qatorlar = sxema.length;
  sxema.forEach((qator, q) => {
    const v = o + s.doska + q * s.qadam;
    let u = u0;
    s.bloklar.forEach((n, bi) => {
      for (let i = 0; i < n; i++) {
        if (i < qator[bi]) {
          partalar.push({ ...L(u, u + PARTA.eni, v, v + PARTA.chuq), qator: q + 1, blok: bi });
          const sv = v + PARTA.chuq + STUL.oraliq;
          for (let k = 0; k < PARTA.kishi; k++) {
            const su = u + k * orinEni + (orinEni - STUL.eni) / 2;
            stullar.push({ ...L(su, su + STUL.eni, sv, sv + STUL.chuq), qator: q + 1 });
          }
        }
        u += PARTA.eni;
      }
      u += s.yolak;
    });
  });
  const dc = W / 2;
  const doska = { ...L(dc - s.doskaEni / 2, dc + s.doskaEni / 2, o, o + 60) };
  // o'qituvchi stoli — doska oldida, eshikdan uzoq chetda
  const esh = ESHIKLAR.find(x => x.kod === xona.eshik);
  const em = esh.devor === 'h' ? U((esh.a + esh.b) / 2, esh.yuz) : U(esh.yuz, (esh.a + esh.b) / 2);
  const tu = em.u < W / 2 ? W - 150 - 1200 : 150;
  const ustozStoli = L(tu, tu + 1200, o + 700, o + 1300);
  const ustozStuli = L(tu + 375, tu + 825, o + 220, o + 670);
  return { s, W, D, blokEni, u0, orinEni, partalar, stullar, doska, ustozStoli, ustozStuli };
}

export function sinflar() {
  return XONALAR.filter(x => x.tur === 'sinf').map(x => ({ ...x, j: joylash(x) }));
}

// Admin XZ2 ga ko'chdi; 12-xona — CEO xonasi (jihozlari XIZMAT_JIHOZ da)
export const ADM_JIHOZ = { stol: [], stul: [] };

// Xizmat va ofis xonalari jihozlari. Stul: yon — stol/partaning qaysi tomonida turgani
// (n/s/w/e; o'tirgan odam stolga qaraydi), ofis — ofis kreslosi. Stol: monitor — qaysi chetida.
const r4 = (x1, x2, y1, y2, q = {}) => ({ x1, x2, y1, y2, ...q });
const st = (x1, x2, y1, y2, yon, ofis = false) => ({ x1, x2, y1, y2, yon, ofis });
export const XIZMAT_JIHOZ = [
  { kod: 'XZ1',   // offline sotuv (K2 tomoni, 5.7 × 2.6 m): 2 konsultant o'rta devorga orqa o'girib, oldida 2 tadan mijoz stuli; divan, shkaf.
    // 18.10: eshik g'arbiy chetda — divan g'arbiy devorning shimoliy qismiga, 1-stol sharqqa surildi (eshikdan o'tish bo'sh)
    stollar: [r4(7500, 8700, 12950, 13650, { monitor: 'yuqori' }), r4(10050, 11250, 12950, 13650, { monitor: 'yuqori' })],
    stullar: [st(7875, 8325, 12450, 12900, 'n', true), st(10425, 10875, 12450, 12900, 'n', true),
      st(7550, 8000, 13750, 14200, 's'), st(8200, 8650, 13750, 14200, 's'), st(10100, 10550, 13750, 14200, 's'), st(10750, 11200, 13750, 14200, 's')],
    shkaflar: [r4(11500, 11950, 12600, 14600)], divanlar: [r4(6250, 6700, 12450, 13650)], dumaloq: [] },
  { kod: 'XZ2',   // admin (K2 tomoni, sotuv yonida, 5.8 × 2.6 m): 2 ish o'rni — xodimlar o'rta devorga orqa o'girib, eshikka qaragan
    stollar: [r4(12800, 14000, 12950, 13650, { monitor: 'yuqori' }), r4(16100, 17300, 12950, 13650, { monitor: 'yuqori' })],
    stullar: [st(13175, 13625, 12450, 12900, 'n', true), st(16475, 16925, 12450, 12900, 'n', true),
      st(13175, 13625, 13750, 14200, 's'), st(16475, 16925, 13750, 14200, 's')],
    shkaflar: [r4(17500, 17950, 12550, 14750)], divanlar: [], dumaloq: [] },
  { kod: 'XZ3',   // ustozlar xonasi (K1 tomoni, 5.8 × 2.8 m): umumiy stol 3.2 × 0.8 m, 9 o'rin, lokerlar sharqiy devorda
    stollar: [r4(13900, 17100, 10400, 11200)],
    stullar: [...[14050, 14650, 15250, 15850, 16450].map(x => st(x, x + 450, 9900, 10350, 'n')),
      ...[14200, 14900, 15600, 16300].map(x => st(x, x + 450, 11250, 11700, 's'))],
    shkaflar: [r4(17500, 17950, 9600, 11900)], divanlar: [], dumaloq: [] },
  { kod: 'XZ4',   // call-markaz va online sotuv (K1 tomoni, 5.7 × 2.8 m): o'rta devor bo'ylab 4 ta (1.0 × 0.6 m), g'arbiy devorda 1 ta ish o'rni;
    // 18.10: g'arbiy burchakdagi 1-stol o'rnida — kamera (NVR), router va switch uchun pol shkafi 600 × 600 (18U), provayder kirishi
    stollar: [...[7350, 8350, 9350, 10350].map(x => r4(x, x + 1000, 11550, 12150, { monitor: 'past' })),
      r4(6250, 6850, 9600, 10800, { monitor: 'chap' })],
    stullar: [...[7350, 8350, 9350, 10350].map(x => st(x + 275, x + 725, 11050, 11500, 'n', true)),
      st(6900, 7350, 9975, 10425, 'e', true)],
    shkaflar: [], divanlar: [], dumaloq: [], tarmoqShkaf: [r4(6250, 6850, 11550, 12150, { bal: 1000 })] },
  { kod: 'X12',   // CEO xonasi: ish stoli, 2 mehmon stuli, 4 kishilik uchrashuv stoli
    stollar: [r4(800, 2400, 22500, 23300, { monitor: 'yuqori' })],
    stullar: [st(1375, 1825, 23400, 23850, 's', true), st(1050, 1500, 21950, 22400, 'n'), st(1700, 2150, 21950, 22400, 'n'),
      st(4175, 4625, 22150, 22600, 'n'), st(4175, 4625, 23600, 24050, 's'), st(3450, 3900, 22875, 23325, 'w'), st(4900, 5350, 22875, 23325, 'e')],
    shkaflar: [], divanlar: [], dumaloq: [{ cx: 4400, cy: 23100, r: 450, x1: 3950, x2: 4850, y1: 22650, y2: 23550 }] },
];
export const xizmatJihozlari = z => [...z.stollar, ...z.stullar, ...z.shkaflar, ...z.divanlar, ...z.dumaloq, ...(z.tarmoqShkaf || [])];

// Koworking / tadbirlar zali. O'ng tomonda (x 4300–5950) o'tish yo'lagi bo'sh qoladi:
// sanuzel eshigi, K1/K2 koridorlari va kirish zali shu yo'lak orqali bog'lanadi.
const stul4 = (cx, cy) => [
  { x1: cx - 225, x2: cx + 225, y1: cy - 950, y2: cy - 500, yon: 'n' }, { x1: cx - 225, x2: cx + 225, y1: cy + 500, y2: cy + 950, yon: 's' },
  { x1: cx - 950, x2: cx - 500, y1: cy - 225, y2: cy + 225, yon: 'w' }, { x1: cx + 500, x2: cx + 950, y1: cy - 225, y2: cy + 225, yon: 'e' },
];
export const KW_KUNDALIK = {
  stollar: [
    { x1: 900, x2: 3300, y1: 7400, y2: 8400 },
    { x1: 900, x2: 1900, y1: 10000, y2: 13200 },
  ],
  dumaloq: [[1150, 14800], [3250, 14800], [1150, 16800], [3250, 16800]].map(([cx, cy]) => ({ cx, cy, r: 450, x1: cx - 450, x2: cx + 450, y1: cy - 450, y2: cy + 450 })),
  stullar: [
    ...[1300, 2100, 2900].flatMap(cx => [{ x1: cx - 225, x2: cx + 225, y1: 6900, y2: 7350, yon: 'n' }, { x1: cx - 225, x2: cx + 225, y1: 8450, y2: 8900, yon: 's' }]),
    ...[10300, 11100, 11900, 12700].flatMap(y => [{ x1: 400, x2: 850, y1: y, y2: y + 450, yon: 'w' }, { x1: 1950, x2: 2400, y1: y, y2: y + 450, yon: 'e' }]),
    ...[[1150, 14800], [3250, 14800], [1150, 16800], [3250, 16800]].flatMap(([cx, cy]) => stul4(cx, cy)),
  ],
  divan: [{ x1: 3400, x2: 4250, y1: 10800, y2: 12800 }],
  kreslo: [{ x1: 2650, x2: 3350, y1: 9900, y2: 10600 }, { x1: 2650, x2: 3350, y1: 13000, y2: 13700 }],
  jurnal: [{ x1: 2750, x2: 3250, y1: 11300, y2: 12300 }],
  shkaf: [],   // 14.10: shkaf turgan devor buzildi (zina panjarasi) — shkaf olib tashlandi
};
// ---------- Koworking sahnasi ----------
// Buyurtmachi (09.10): xizmat xonalarining (14.10 dan — XZ2 va XZ1) koworkingga qaragan devori — koworking sahnasi. Uslub — buyurtmachi
// yuborgan namunalar (Najot Ta'lim sahnasi va AI varianti): devor oldida GKL karkas (100 mm, U4 ustuni bilan tekislanadi);
// markazda to'q grafit panel — tepasida ichidan yoritilgan PDP Academy logotipi, ostida 86" ekran (koworkingdagi ekran
// o'rniga); ikki yonida yog'och reykalar, chetlarida tik yashil LED chiziqlar; shiftda qora trek shina va spotlar;
// kolonkalar devorga osiladi (shtativ o'tish yo'lagini to'sadi), ko'chma minbar va o'simlik. Sahna maydoni podiumsiz —
// pol bilan bir sathda yog'och ko'rinishli vinil: koworkingning o'ng tomonidagi o'tish yo'lagi (K1, K2, kirish zali) bo'sh qoladi.
// logo/ekran: y — markaz, en — eni, z — balandlik (mm); ekranR — rejadagi to'rtburchagi; trek — shina (x, y1..y2, spotlar soni).
export const KW_SAHNA = {
  devor: { x1: 5850, x2: 5950, y1: 9300, y2: 15100 },
  panel: { y1: 10250, y2: 14150 },
  reyka: [{ y1: 9300, y2: 10250 }, { y1: 14150, y2: 15100 }],
  logo: { y: 12200, en: 1700, z: 2450 },
  ekran: { y: 12200, en: 1920, z1: 900, z2: 2000 },
  ekranR: { x1: 5790, x2: 5850, y1: 11240, y2: 13160 },
  pol: { x1: 4300, x2: 5850, y1: 9300, y2: 15100 },
  trek: { x: 4650, y1: 9600, y2: 14800, z: 3350, spot: 7 },
  kolonka: [9775, 14625],
  osimlik: [5600, 14650],
  minbar: { x1: 5350, x2: 5750, y1: 9500, y2: 9900 },
};
// Tadbirlar rejimi: stullar sahnaga qaragan — 4 qator × 17 stul (5 + 7 + 5, oralarida ikki yo'lak).
const TADBIR_Y = [7400, 10475, 14550].flatMap((y0, b) => Array.from({ length: b === 1 ? 7 : 5 }, (_, i) => y0 + i * 500));
export const KW_TADBIR = {
  stullar: [3550, 2650, 1750, 850].flatMap(x => TADBIR_Y.map(y => ({ x1: x, x2: x + 450, y1: y, y2: y + 450, yon: 'w' }))),
  ekran: KW_SAHNA.ekranR,
  minbar: KW_SAHNA.minbar,
};

export const maydon = r => (r.x2 - r.x1) * (r.y2 - r.y1) / 1e6;

// ---------- Xona raqamlari (eshik tablichkalari; buyurtmachi, 10.12) ----------
// raqam → xona kodi, tablichkadagi nomi, qaysi koridor va tomoni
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

