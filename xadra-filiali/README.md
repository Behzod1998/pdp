# PDP Academy — Xadra filiali (1, 2 va 3-qavat)

Yangi joyni jihozlash loyihasi. Founder namunalari tartibida tayyorlangan: Beruniy filiali jihozlash rejasi va Quyluq filiali xonalar izohi. Barcha qavatlar bitta albomda.

## Hujjatlar (`chizma/`)

| Fayl | Mazmuni |
|---|---|
| **`Xadra_filiali_loyiha_albomi_v1.2.pdf`** | **Hammasi bitta PDF'da:** muqova va mundarija, 1-qavat (reja va 3D), 2-qavat (taqdimot rejasi, chizmalar, vitechka va kanalli konditsioner, 3D, xonalar izohi), 3-qavat (reja va 3D), xarajatlar xulosasi |
| `Xadra_1-qavat_reja_v1.2.pdf` / `.png` | A3, 1:50: kirish zali — mavjud zina, turniketlar (kirish va chiqish), evakuatsiya darvozasi, o'ng devor bo'ylab L shaklidagi resepshn, logotiplar, mehmonlar joyi |
| `Xadra_1-qavat_reja_rangsiz_v1.2.pdf` / `.png` | A3, 1:50: 1-qavat rangsiz (oq-qora), mebelsiz — devorlar, zina, turniket chizig'i, resepshn stoykasi, o'lchamlar |
| `Xadra_1-qavat_3D_v1.2.pdf` | A3: 1-qavatning Blender 3D ko'rinishlari — umumiy, eshikdan kirganda, resepshn |
| `Xadra_2-qavat_taqdimot_reja_v1.2.pdf` / `.png` | A3 portret, namuna formatida (`manba/namuna-format.webp`): rangli reja, koworking zalining ikki rejimi, havo aylanishi, xonalar maydonlari |
| `Xadra_2-qavat_reja_mebelsiz_v1.2.pdf` / `.png` | A3 portret: taqdimot uslubidagi reja, stol-stullarsiz — xona nomi, ichki o'lchami va maydoni, xonalar jadvali |
| `Xadra_2-qavat_reja_rangsiz_v1.2.pdf` / `.png` | A3 portret, 1:100: rangsiz (oq-qora) reja — xonalarga bo'linishi, mebelsiz: mavjud devor qora, yangi GKL shtrix, shisha qo'sh chiziq, suriladigan eshiklar, o'lcham zanjirlari, jadval |
| `PDP_Academy_-_Chizma_-_Xadra_filiali_2-qavat_v1.2.pdf` | A3, 1:100, 2 varaq: 1 — mavjud holat va o'zgarishlar, 2 — jihozlash rejasi (16.10 dan eski HVAC varaqlari o'rniga — vitechka va kanalli konditsioner chizmasi) |
| `Xadra_2-qavat_3D_v1.2.pdf` | A3, 4 varaq: 2-qavatning Blender 3D ko'rinishlari — umumiy, K1 va K2 koridorlari, koridor oxiri (marmar panelda logotip, mox, egilgan reykalar); 16.10 o'zgarishlari — koridor oxiri logoli va logosiz, 4-xona (doska eshik tomonida), suriladigan eshik ichkaridan va koridordan (founder tanlovi katakchalari bilan); e'lon va e'tirof doskalari, sotuv va admin xonalari, sinf, koworking; koworking sahnasi (XZ1 devori) — tomoshabin tomonidan va kundalik rejimda |
| `Xadra_2-qavat_shisha_devorlar_tasdiq_v1.2.pdf` / `-1…7.png` | **Koridor shisha devorlari — founder tasdig'i uchun** (A3, 7 bet, 15.10): 1 — A va B yonma-yon; 2–4 — A (profilli: har ~1.5 m da tik profil), 5–7 — B (tik profilsiz: profil faqat atrofida, oynalar yonma-yon shaffof chok bilan, 10–12 mm toblangan). Har variant: K1 va K2 — to'g'ridan, chap va o'ng devor qiya, eshik (1 m, suriladigan) yaqindan; tepadan 2 ta. Mat plyonkada yangi logo (bir rangli to'q, oynada 700, eshikda 520 mm); tasdiq katakchalari: A / B, eshik, plyonka va logo. Renderlar: `chizma/3d/Xadra_2-qavat_3D_[B_]15…22-*.jpg` (`blender2.py --variant B`) |
| `Xadra_2-qavat_koworking-sahna_v1.2.pdf` / `.png`, `_LED.png` | A3, 2 varaq (27.11): koworking sahna devori — logotipli interaktiv joy 5.90 × 3.50 m: fasad (o'lchamlar, B — PRAZA 677, T — taroq), 3D to'g'ridan, qiya, logotip yaqindan; 2-varaq — logotip LED bilan (`manba/blender-sahna.py`, `manba/sahna-varaq.mjs`) |
| `Xadra_evakuatsiya_rejalari_v1.2.pdf`, `Xadra_evakuatsiya_rejasi_*.png`, `Xadra_2-qavat_zinalar_ZN1_ZN2_v1.2.png` | **Yong'in inspektori uchun** (A3, 25.12): evakuatsiya rejalari — 1-qavat, 2-qavat (2 ta: kirish zali va K1 kirishi), 3-qavat; tasdiq — PDP Academy direktori B. Boltaboyev; ZN1 — orqa tomondagi favqulodda eshikka — devorga osiladi (GOST 34428 / ISO 23601 tuzilishi): yo'llar, «Siz shu yerdasiz», chiqishlar, IPR, o't o'chirgich (taklif), harakat tartibi, telefonlar, tasdiq (`manba/evakuatsiya.mjs`) |
| `Xadra_2-qavat_GKL_v1.2.pdf` / `.png` | A3 (19.12): gips karton — buziladigan devorlar (B1–B8), yangi GKL devorlar (G1–G28, ish chizmasidagi raqamlar), shisha va eshik ustidagi GKL (U1–U4, KE1–2), 3.5 m balandlikda yuzalar; hisob — `hisob/Xadra_2-qavat_GKL_hisob_v1.2.xlsx` (`manba/gkl-hisob.mjs`, `gkl-hisob.py`) |
| `Xadra_2-qavat_xona_raqamlari_v1.2.pdf` / `.png` | **Tablichka ustasi uchun** (A3, 10.12): xonalar raqami buyurtmachi tartibida (2-qavat K2: 1–6, K1: 7–9, ustozlar 10, call-markaz 11; 3-qavat o'quv xonasi 12), har eshik oldida belgi, ro'yxat (`manba/xona-raqam.mjs`) |
| `Xadra_2-qavat_xonalar_izoh_v1.2.pdf` | A4, 12 bet: umumiy ko'rsatkichlar, 3D (sxematik), har bir xona, havo almashinuvi, butun qavat masalalari, tasdiqlash uchun savollar |
| `Xadra_2-qavat_ish_chizmasi_v1.2.pdf` / `-1.png`, `-2.png` | **Ustalar uchun ish chizmasi** (A3, 2 varaq): 1 — butun qavat 1:100: devor turlari (mavjud, yangi GKL, shisha, buziladigan), o'qlar, xonalarning ichki o'lchamlari, bo'shliqlarni yopish joylari o'lcham zanjirlari bilan, joyida tekshiriladiganlar; 2 — K1, K2 va XZ1–XZ4, 1:50: har bir shisha bo'lagi (S1–S16), eshik (E1–E13: 11 ta 1 m suriladigan, 2 ta kladovka) va GKL bo'lagi zanjirda, eshiklar va shisha devorlar jadvali, shisha devorning tipik yoyilmasi (suriladigan eshik bilan) (`manba/ish-chizma.mjs`) |
| `Xadra_2-qavat_vitechka_konditsioner_v1.2.pdf` / `-1.png`, `-2.png` | **Vitechka va kanalli konditsioner (16.10)**, A3, 2 varaq, 1:100: 1 — vitechka so'rish kanallari (fasadlar bo'ylab, XZ xonalarida o'rta devor yonida; magistral 2-xona, ustozlar, admin va 6-xona markazidan, VV1 2-xona fasadida — 19.10), 18 ta panjara (V1–V18), kanal kesimlari, VV1 ventilyatori (3 000 m³/soat); 2 — KK1, KK2 kanalli konditsioner kladovka shifti ustida (tashqi devor yonida), koridor magistrallari, 18 ta diffuzor (D1–D18), 30% tashqi havo 3-xonaning ko'cha tomonidan, qaytish panjarasi koridor shiftida, kesishuvlar, quvvat va CO₂ tekshiruvi, o'lcham zanjirlari (`manba/vent-chizma.mjs`) |
| `Xadra_tizim_kamera_v1.2.pdf` / `-1.png`, `-2.png` | **Kamera kuzatuvi (18.10)**, A3, 2 varaq: 24 ta IP kamera (2-qavat 20, 3-qavat 3, 1-qavat 1) — buyurtmachi belgilagan joylar, har biriga alohida Cat6 lotok bo'ylab call-markazdagi shkafgacha (NVR, PoE switch), uzunliklar, lotokdagi kabellar soni, stoyaklar S1/S2, tuzilma sxemasi (`manba/tizim-chizma.mjs`) |
| `Xadra_tizim_internet_v1.2.pdf` / `-1.png`, `-2.png` | **Internet va Wi-Fi (18.10)**: 16 ta ikki portli RJ-45 (poldan 30 sm), 6 ta Wi-Fi nuqtasi (shiftda, PoE), kabel yo'llari va uzunliklari, shkaf jihozlari, tuzilma sxemasi |
| `Xadra_tizim_pojarniy_v1.2.pdf` / `-1.png`, `-2.png` | **Yong'in signalizatsiyasi (18.10)**: 53 ta adressiz datchik (buyurtmachi 50 + kladovkalar 2 + 3-qavat tamburi 1), 5 shleyf, pult (PPK) 1-qavat resepshnda; me'yor bo'yicha IPR (6), sirena (6), «CHIQISH» tablolari (7), avariya chiroqlari (13); kabel uzunliklari, tuzilma sxemasi |
| `Xadra_tizim_elektr_v1.2.pdf` / `-1…-3.png` | **Elektr (18.10)**, 3 varaq: rozetkalar (78 + 7 ta doska rozetkasi 1.6 m) va KK1, KK2, VV1 kuch liniyalari; yoritish (3D dagi chiroqlar, 13 vyklyuchatel); shit guruhlari (har sinfga alohida difavtomat), bir chiziqli sxema, 1-qavat resepshn rozetkalari; kabellar VVGng-LS 3×2.5 / 3×1.5 / 5×4 |
| `Xadra_2-qavat_taklif_koridor-davomi_v1.2.png` | 16.10 taklif eskizi (tasdiq uchun yuborilgan): koridorlar 4-xona orqali davom etadi, kladovka, 1 m suriladigan eshiklar. Keyingi aniqlik: tashqi havo — 3-xona ko'cha tomonidan, konditsioner — tashqi devor yonida |
| `Xadra_3-qavat_reja_v1.2.pdf` / `.png` | A3, 1:50: 5-xona (o'quv, 24 o'rin) va 2-xona (erkaklar hojatxonasi); 1, 3, 4-xonalar o'zgarmaydi |
| `Xadra_3-qavat_WC_kabinalar_ish_chizmasi_v1.2.pdf` / `.png` | **Usta uchun** (A3, 09.12): erkaklar hojatxonasi kabinalari — reja 1:30 (to'siq o'qlari, eshiklar, supa sathlari), old ko'rinish, yon kesim, kesib olinadigan detallar va furnitura ro'yxati (`manba/wc-kabina.mjs`) |
| `Xadra_3-qavat_reja_rangsiz_v1.2.pdf` / `.png` | A3, 1:50: 3-qavat rangsiz (oq-qora), mebelsiz — xonalar o'lchami va maydoni, hojatxona jihozlari kontur bilan |
| `Xadra_3-qavat_3D_v1.2.pdf` / `.png` | A3: 3-qavatning Blender 3D ko'rinishlari — umumiy, 5-xona doska tomonga, hojatxona ichidan |
| `Xadra_3-qavat_WC_panellar_v1.2.pdf` / `.png` | A3: 3-qavat erkaklar hojatxonasi — 3 xil plastik marmar devor paneli, har biri 3 ko'rinishda; 2-bet — kabina eshiklari yopiq (`_yopiq` PNG) (03.11) |
| `Xadra_xarajatlar_xulosa_v1.2.pdf` | A3: xarajatlar — turlar, qavatlar va xonalar bo'yicha jami |
| `Xadra_xarajatlar_fazalar_v1.2.pdf` / `.png` | A3: xarajatlar fazalar bo'yicha (F0 tayyorgarlik va buyurtmalar → F1 buzish → F2 qora ishlar va tarmoqlar → F3 pardoz → F4 o'rnatish → F5 mebel, brending, ishga tushirish): haftalik grafik, sanalar, har fazada to'lanadigan xarajatlar (avans/qoldiq), oylik pul oqimi |
| `3d/` | Alohida 3D rasmlar (JPG) va Blender fayllari: `Xadra_1-qavat.blend`, `Xadra_2-qavat.blend`, `Xadra_3-qavat.blend` (Blender 4.2, kameralar bilan, logotip rasmlari faylga qadalgan) |
| `../hisob/Xadra_xarajatlar_v1.2.xlsx` | Xarajatlar (Excel), 1, 2 va 3-qavat: yakuniy, fazalar (boshlanish sanasi bitta katakda — o'zgartirilsa, barcha sanalar, haftalik grafik va oylik pul oqimi qayta hisoblanadi; xarajatlarning fazalarga ulushi — ko'k, o'zgartirish mumkin), xonalar bo'yicha, batafsil hisob, narxlar varag'i (so'mdagi narxlar kurs bo'yicha). Narxi noma'lum qismlar (sotuv va admin mebeli, doskalar, koworking sahnasi, koridor oxiri dekori, resepshn, 1-qavat logotiplari, kanalli konditsionerlar, diffuzor va panjaralar, suriladigan eshik mexanizmlari, kladovka eshiklari) — to'q sariq fonda, taxminiy. Narx yoki balandlik o'zgarsa, formulalar qayta hisoblaydi |

## Asosiy yechim

### 1-qavat — kirish zali
- **Zina mavjud holicha** (video bo'yicha): pastki marsh shimoliy devor bo'ylab sharqqa, sharqiy maydoncha, yuqori marsh uning oldidan g'arbga — 2-qavatga.
- **Turniket chizig'i** zal bo'ylab (buyurtmachi sxemasi): o'ngda kirish (resepshn yonida), chaprog'ida chiqish; chapda evakuatsiya darvozasi (90 sm, chiqishga ochiladi), qolgani to'siq. Turniketlar buyurtmachida mavjud.
- **Resepshn** o'ng devor bo'ylab L shaklida: 1.8 m stoyka zalga qaragan, qolgani past to'siq panellari; xodim turniketdan o'tgan zonadan kiradi.
- **Logotiplar** (design.pdp.uz): xodim orqasidagi devorda ichidan yoritilgan katta logotip, stoyka panelida ikkinchisi. Mehmonlar uchun divan.

### 2-qavat
Xonalarga bo'linish buyurtmachi yuborgan namuna (`manba/namuna-format.webp`) bo'yicha qilingan. O'lchamlar real chizmadan olingan.

- **Talab:** 22–24 o'rinli 6 ta xona, 18–20 o'rinli 1 ta xona, 4 kishilik admin/sotuv xonasi (15–20 m²). Ikkala zina va ular yonidagi kichik xonalar o'zgarmaydi.
- **Yuqori qator:** 1, 2, 3-xona (SR1–SR3), 5.70–5.80 × 7.70 m, har biri 24 o'rin. 3-xonada doska va ustoz joyi kirish tomonida — 2-xona bilan umumiy devorda (buyurtmachi, 09.10); deraza bu xonada o'quvchilarning o'ng tomonida.
- **Pastki qator:** 7, 6, 5-xona (SR7–SR5), har biri 24 o'rin.
- **Doska yon devorda:** deraza o'quvchilarning chap tomonida, yorug'lik doskaga tushmaydi. Partalar ikki kishilik, 140 × 60 sm; qatorda 4 parta, 3 qator.
- **O'rta qator:** XZ1 — offline sotuv, XZ2 — admin (K2 tomoni shisha), XZ3 — ustozlar xonasi, XZ4 — call-markaz (K1 tomoni shisha). O'ngda 4-xona (SR4) — sinf, derazasiz.
- **4-xona (16.10–17.10):** koridorlar uning o'rtasigacha davom etgani uchun kichraydi — 5.75 × 5.60 m, 3 × 3 parta, 18 o'rin. Doska eshik tomonida — g'arbiy devorda (U6 ustuni 10 sm chiqadi, doska devori ustun bilan tekis GKL qoplanadi, 100 mm), o'qituvchi stoli eshikdan uzoq chetda. Koridor tomoni kladovkagacha shisha.
- **Koridorlar (K1, K2, 1.5 m):** yorug' va zamonaviy — har 1.2 m da ko'ndalang chiziqli chiroqlar, shift chetlarida yashil LED, och devor va pol. **16.10:** K1 va K2 4-xona orqali kladovkagacha (x = 21.0 m) davom etadi; oxirida kladovkaning ko'ndalang GKL devori, o'rtasida 800 mm eshik (KL1, KL2 — 4.2 m², ombor; shifti ustida konditsioner). Koridor oxiri ikki variantda: **logoli** (Jahon School namunasi uslubida) — marmar ko'rinishli panel, logotip (0.7 m) kladovkaning yashirin eshigi bargida, ikki yonida mox polosalari va yashil LED, tepasida shiftdan devorga egilib tushadigan yog'och reykali kanopi (taxminiy ~$1 350 har koridorga + yashirin eshik); **logosiz** — oddiy oq devor va oddiy eshik. E'lonlar va e'tirof doskalari — koworkingning shimoliy devorida.
- **Shisha devorlar:** sinflarning koridor tomonidagi devorlari shisha (2.5 m, ustida 1 m GKL), 1.0–1.6 m da matli polosa; 3-, 4-, 5-xonada kladovkagacha.
- **Eshiklar (founder, 16.10):** 11 ta koridor eshigi shisha, 1 m, yonga suriladigan (Damas eshigi kabi) — barg xona ichida, devor bo'ylab suriladi: koridorga ochilmaydi va evakuatsiya yo'lini to'smaydi; tepada qopqoqli rels, soft-close.
- **Sotuv va admin xonalari:** mebel va interyer (brend devor, bambuk panel) — narxi taxminiy. **18.10:** sotuv (XZ1) eshigi g'arbiy chetga — koworking tomonga ko'chdi; call-markazda (XZ4) g'arbiy burchakdagi stol o'rnida kamera va internet uchun tarmoq shkafi (600 × 600, 18U) — 4 + 1 ish o'rni.
- **Past tokli va elektr (18.10):** kamera (24), internet (16 RJ-45, 6 Wi-Fi), yong'in signalizatsiyasi (53 datchik, pult 1-qavat resepshnda) va elektr (rozetka, yoritish, kuch liniyalari; mavjud shit 6-xonada, kirishda o'ngda) — alohida chizmalar `Xadra_tizim_*`; 3-qavat elektri mavjud.
- **Tashqi havo kanali (18.10):** 3-xona ko'cha tomonidan (sharqiy burchak, oyna ustidan) sharqiy (tashqi) devor bo'ylab — konditsioner bilan devor orasidan KK1 va KK2 ning orqasiga; 3- va 4-xonada GKL qutida.
- **Vitechka (19.10):** so'rish magistrali o'rtadagi xonalar — 2-xona, ustozlar (XZ3), admin (XZ2) va 6-xona markazidan o'tadi; VV1 va chiqish 2-xona fasadida (tashqi havo olish joyidan ~8.5 m — me'yorga mos). Yon xonalardan fasadlar bo'ylab va o'rta devor yonidan tarmoqlar oldingidek keladi; 4-xona panjaralari XZ3 dagi tarmoq davomida, 5-xona panjaralari fasad bo'ylab. Konditsioner va tashqi havo kanali o'zgarmadi (18.10 holati).
- **Konditsioner va ventilyatsiya (16.10):** 2 ta kanalli konditsioner (KK1, KK2) koridor oxiridagi kladovka shifti ustida, tashqi devorga iloji boricha yaqin — kladovka shovqinni to'sadi. Havo koridor bo'ylab to'g'ri magistral kanal bilan xonalarga: sinfga 2, XZ xonalariga 1 diffuzor (jami 18). Tashqi havo 30% — 3-xonaning ko'cha tomonidan; qaytish havosi koridor shiftidagi panjaradan (logoli variantda reykalar ortida). Vitechka — alohida so'rish tarmog'i: 18 panjara deraza tomonda, VV1 3 000 m³/soat; chiqishni tomga o'tkazish tavsiya qilinadi. Hisob: har blokka ~37 kW (~130 000 BTU) kerak, 96 000 BTU issiq kunda ~24 kW beradi — yetmaydi; 30% tashqi havoda to'la sinfda CO₂ ~1 450–1 850 ppm — tanaffusda shamollatish yoki tashqi havoni 45–50% ga oshirish tavsiya. Avvalgi taklif (2 ta rekuperator va 11 ta split) bekor qilindi; Excel yangi tizim bo'yicha (narxlar taxminiy). Koworking va CEO xonasida konditsioner mavjud.
- **Xizmat xonalari** (buyurtmachi, 14.10): eski o'rta devor (C o'qi) buzilmaydi — XZ1–XZ4 2 × 2: K2 tomonda XZ1 offline sotuv (5.70 × 2.60) va XZ2 admin (5.80 × 2.60) — yonma-yon, K1 tomonda XZ4 call-markaz (5.70 × 2.80) va XZ3 ustozlar (5.80 × 2.80). Har birining koridor tomoni shisha, eshigi bilan; XZ1 va XZ2 eshiklari o'rtada. E'lon va e'tirof doskalari koworkingning shimoliy devoriga ko'chirildi (bittadan).
- **Kirish qismi** (buyurtmachi, 14.10): ZN2 zinasi bilan koworking orasidagi devor buziladi — o'rniga metall zina panjarasi P1 (3.65 m, h 1.1 m); koworking shkafi olib tashlandi. Buzishdan oldin yong'in xavfsizligi bo'yicha kelishiladi.
- **Oynali fasad** (buyurtmachi, 12.10): sinflarning ko'chaga qaragan tomoni to'liq oynali, ikki qavatli shisha, ustiga reklama plyonkasi tortiladi. SR1–SR3 — g'arb (quyosh botadi): oyna ~1.0–3.1 m, pastida 1 m devor, ustida devor bor. SR5–SR7 — sharq (quyosh chiqadi): oyna poldan shiftgacha. Koworking — janub. Oynali sinflarning issiqlik yuklamasi kanalli konditsioner quvvat tekshiruviga kiritilgan (vent-chizma, 2-varaq).
- **Koworking / tadbirlar zali:** 70.5 m², kundalik ~35, tadbirda 68 o'rin (stullar sahnaga qaragan). CEO xonasi — 12-xona.
- **Koworking sahnasi** (buyurtmachi, 09.10; uslub — Najot Ta'lim sahnasi va AI namunasi): XZ1 xonasining koworkingga qaragan devori, 5.8 × 3.5 m — GKL karkas, markazda grafit panel, ichidan yoritilgan PDP Academy logotipi (~1.7 m) va 86" ekran, yonlarida yog'och reykalar va tik yashil LED, shiftda trek shina va 7 ta spot, devorga osilgan kolonkalar, ko'chma minbar. Podiumsiz (vinil pol, bir sathda) — o'tish yo'lagi bo'sh qoladi. 3D: tomoshabin tomonidan (tadbir rejimi) va kundalik rejim. Narxi taxminiy (~$3,410).
- **Ayollar hojatxonasi** (2–5-xonalar, devorlari o'zgarmaydi): 6-xona xo'jalik emas — koworkingdan ZN1 zinasiga (3-qavatga) o'tish yo'lagi. Shuning uchun 2 ta kabina eng ichkarida (2 va 3-xona, unitaz), oldida tambur (4 va 5-xona, rakovina): har biriga ikki eshik orqali kiriladi, yo'lakdan eshik ochilganda faqat tambur ko'rinadi.
- **Jami:** 7 xona, 162 o'rin. Avtomatik tekshiruv: to'qnashuv 0.

### 3-qavat
- 5-xona — o'quv xonasi, 24 o'rin, bambuk panel 3 devorda (2.5 m), interaktiv doska.
- 2-xona — erkaklar hojatxonasi: 2 rakovina, 4 kabina (1 unitaz, 3 chashagen), taxorat joyi.
- **18.10:** koridorda yangi GKL devor (x 4.6 m, 2.85 m uzunlikda) — zinadan chiqqan odamga hojatxona (tahoratxona) eshigi ochiq qolsa ham ichi ko'rinmaydi; eshik oldida 1.05 m tambur.

## Taxminlar (joyida o'lchanadi)

- Balandlik 3.5 m (buyurtmachi: bino balandligi).
- Derazalar joyi, devor qalinliklari, U8 va U9 ustunlari (2-qavat).
- 1-qavat: ustunlar va zina o'lchamlari foto va videodan.

## Qayta yig'ish

O'lcham yoki talab o'zgarsa, `manba/model.mjs` (2-qavat), `manba/qavat1.mjs`, `manba/qavat3.mjs` tahrirlanadi. Keyin:

```sh
cd manba
npm install             # three.js, pdf-lib
node build.mjs          # chizma/ ichidagi rejalar, chizmalar va izoh (PDF, PNG); --png — boshqa varaqlarning rasmi ham
python3 xarajatlar.py   # hisob/ ichidagi xarajatlar jadvali (openpyxl kerak), so'ng LibreOffice bilan qayta hisoblanadi

# 3D (Blender 4.2; bpy moduli: pip install bpy==4.2.0, Python 3.11). --tez — tez sinov
node logo-png.mjs                                   # logotip teksturalari (design.pdp.uz SVG → PNG)
node blender1-malumot.mjs > 1qavat.json && python blender1.py 1qavat.json ../chizma/3d
node blender2-malumot.mjs > 2qavat.json && python blender2.py 2qavat.json ../chizma/3d
python blender2.py 2qavat.json ../chizma/3d --logosiz --faqat logo,k1,k2      # koridor oxiri logosiz varianti
python blender2.py 2qavat.json ../chizma/3d --variant B --faqat k1,k2,k1_chap   # shisha devor B varianti
node blender3-malumot.mjs > 3qavat.json && python blender3.py 3qavat.json ../chizma/3d
# panel variantlari: ... --faqat wc1,wc2,wc3 --panel 1   (2, 3 ham)
node evakuatsiya.mjs                                 # evakuatsiya rejalari (1–3-qavat)
node gkl-hisob.mjs && python3 gkl-hisob.py              # 2-qavat GKL chizmasi va hisobi (keyin recalc)
node xona-raqam.mjs                                  # 2-qavat xona raqamlari (tablichka)
node wc-kabina.mjs                                   # 3-qavat WC kabinalar ish chizmasi (usta uchun)
python blender-sahna.py - ../chizma/3d && node sahna-varaq.mjs   # 2-qavat koworking sahna devori (alohida sahna va A3 varaq)

node albom.mjs          # 3D varaqlar, xarajatlar xulosasi va bitta albom PDF
```

Playwright Chromium bilan o'rnatilgan bo'lishi kerak. Generator avval tekshiruvni bajaradi: partalar, devorlar, ustunlar, eshiklar va doskalar orasidagi to'qnashuvlar.

| Fayl | Vazifasi |
|---|---|
| `model.mjs` | 2-qavat geometriyasi: devorlar (mavjud / yangi / buziladi, logotip devorlari), ustunlar, derazalar, eshiklar, xonalar, parta to'ri, koridor logotiplari va doskalari |
| `tekshiruv.mjs` | xona ko'rsatkichlari, havo hisobi, avtomatik tekshiruv, evakuatsiya yo'li |
| `reja-svg.mjs`, `varaqlar.mjs`, `izoh.mjs` | 2-qavat chizmalari (SVG), A3 varaqlar va A4 izoh |
| `eshik-svg.mjs`, `ish-chizma.mjs`, `vent-chizma.mjs` | suriladigan eshik belgisi; ustalar uchun ish chizmasi; vitechka va kanalli konditsioner kanallari rejasi |
| `tizim-chizma.mjs` | past tokli va elektr tizimlari: qurilmalar joyi, lotoklar grafi, kabel yo'li va uzunligi (eng yaqin lotokka, lotok bo'ylab shkaf/pult/shitgacha, qavatlar orasida stoyak), 4 ta PDF; `tizimXulosa()` — Excel uchun miqdorlar |
| `render-svg.mjs`, `taqdimot.mjs` | taqdimot uslubidagi rangli reja va A3 portret varaq |
| `sahna3d.html`, `sahna3d.mjs` | izohdagi sxematik 3D (three.js) |
| `qavat1.mjs` | 1-qavat: geometriya, zina, turniketlar, resepshn, logotiplar, A3 varaq |
| `qavat3.mjs` | 3-qavat: geometriya, 5-xona partalari, hojatxona jihozlari, A3 varaq |
| `blender_umumiy.py` | Blender kutubxonasi: materiallar, devor/deraza/eshik, mebel, logotip va doskalar, chiroqlar, kamera, render |
| `blender1*.`, `blender2*.`, `blender3*.` | har bir qavatning geometriya JSON'i va Blender sahnasi |
| `logo/`, `logo-png.mjs` | PDP Academy logotiplari (design.pdp.uz) va Blender teksturalari |
| `zayavka-reja.py` | Zayavkalar rejasi (ochilish 06.12.2026): Z00–Z14 — har biri kompaniya zayavka shaklida, muddat va holat kuzatuvi → `hisob/Xadra_zayavkalar_reja_v1.2.xlsx` (asosiy jadvaldan; avval asosiy jadvalni recalc) |
| `hojatxona-xarajat.py` | 3-qavat erkaklar hojatxonasi — alohida xarajatlar (zayavka 30.10, santexnika, hajm tekshiruvi) → `hisob/Xadra_3-qavat_hojatxona_xarajatlar_v1.2.xlsx`; zayavka rasmi — `hisob/zayavkalar/` |
| `teksturalar-taroq.py`, `blender-sahna.py`, `sahna-varaq.mjs` | koworking sahna devori: taroq teksturasi (namuna rasmidan), alohida Blender sahnasi, A3 varaq |
| `teksturalar/`, `teksturalar-panel.py` | hojatxona devor paneli teksturalari (buyurtmachi rasmlaridan); `blender3.py --panel 1|2|3` |
| `qavat3-3d.mjs`, `albom.mjs` | 3D varaqlar (A3), xarajatlar xulosasi va loyiha albomi |
| `xarajat-malumot.mjs`, `xarajatlar.py`, `xarajat-xulosa.py` | xarajatlar jadvali (Excel, formulalar bilan) va albom uchun xulosa |
