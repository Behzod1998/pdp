# 2-qavat — gips karton (GKL) hisob-kitobi: buziladigan devorlar (B), yangi GKL devorlar (G), shisha va eshik ustidagi GKL (U),
# material miqdori (list, profil, shurup, lenta, shpaklyovka, mineral paxta) va narx. Balandlik — 3.5 m (buyurtmachi).
# Ma'lumot — gkl-hisob.mjs --json (model.mjs); chizma — chizma/Xadra_2-qavat_GKL_v1.2.pdf (raqamlar bir xil).
# Ishlatish: python3 gkl-hisob.py → ../hisob/Xadra_2-qavat_GKL_hisob_v1.2.xlsx (keyin recalc)
import json, os, subprocess
from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter
from openpyxl.workbook.defined_name import DefinedName

BU = os.path.dirname(os.path.abspath(__file__))
CHIQ = os.path.join(BU, '..', 'hisob', 'Xadra_2-qavat_GKL_hisob_v1.2.xlsx')
D = json.loads(subprocess.check_output(['node', 'gkl-hisob.mjs', '--json'], cwd=BU))

ingichka = Side(style='thin', color='BFBFBF')
CH = Border(left=ingichka, right=ingichka, top=ingichka, bottom=ingichka)
SARLAVHA = PatternFill('solid', fgColor='1F3864'); BOLIM = PatternFill('solid', fgColor='D9E1F2')
JAMI = PatternFill('solid', fgColor='FFF2CC'); KIRIT = PatternFill('solid', fgColor='E2EFDA'); TAXMIN = PatternFill('solid', fgColor='FCE4D6')
OQ = Font(color='FFFFFF', bold=True); QALIN = Font(bold=True); KOK = Font(color='0000FF')
WRAP = Alignment(wrap_text=True, vertical='top'); MARKAZ = Alignment(horizontal='center', vertical='top', wrap_text=True)
wb = Workbook()


def ustunlar(ws, k):
    for i, v in enumerate(k, 1): ws.column_dimensions[get_column_letter(i)].width = v


def bosh(ws, r, nomlar):
    for i, n in enumerate(nomlar, 1):
        c = ws.cell(r, i, n); c.fill, c.font, c.alignment, c.border = SARLAVHA, OQ, MARKAZ, CH


def katak(ws, r, c, v, fmt=None, font=None, fill=None, al=WRAP):
    x = ws.cell(r, c, v); x.border, x.alignment = CH, al
    if fmt: x.number_format = fmt
    if font: x.font = font
    if fill: x.fill = fill
    return x


# ---------------- Xulosa: kiritiladigan qiymatlar ----------------
xs = wb.active; xs.title = 'Xulosa'
ustunlar(xs, [46, 14, 12, 62])
xs['A1'] = "2-qavat — gips karton (GKL): buzish va yangi devorlar hisobi"; xs['A1'].font = Font(bold=True, size=13)
xs['A2'] = ("Chizma: chizma/Xadra_2-qavat_GKL_v1.2.pdf (B, G, U raqamlari bir xil). Yashil kataklar — kiritiladigan qiymatlar; "
            "o'zgartirilsa, butun hisob qayta hisoblanadi.")
xs['A2'].alignment = WRAP; xs.merge_cells('A2:D2'); xs.row_dimensions[2].height = 30
bosh(xs, 4, ["Ko'rsatkich", 'Qiymat', 'Birlik', 'Manba / izoh'])
P = {}
PARAM = [
    ('H', "Devor balandligi (poldan shiftgacha)", D['H'] / 1000, 'm', "Buyurtmachi: 3.5 m"),
    ('Hsh', "Shisha devor balandligi (ustida GKL)", D['SHISHA_H'] / 1000, 'm', "Loyiha: shisha 2.5 m gacha, ustida GKL"),
    ('Kurs', "Dollar kursi", 11900, "so'm/$", "Asosiy xarajatlar jadvali (buyurtmachi)"),
    ('NarxGKL', "GKL devor narxi (bir tomoni, 1 m²)", 12, '$/m²', "Asosiy xarajatlar jadvali (buyurtmachi): devorning har tomoni alohida"),
    ('NarxBuz', "Devor buzish narxi", 50000, "so'm/m²", "Asosiy xarajatlar jadvali (buyurtmachi)"),
    ('Zaxira', "GKL list va profil zaxirasi (kesish chiqindisi)", 0.10, '', "TAXMIN — 10%"),
]
r = 5
for kod, nom, v, b, izoh in PARAM:
    katak(xs, r, 1, nom); katak(xs, r, 2, v, '0%' if kod == 'Zaxira' else '#,##0.00', KOK, KIRIT); katak(xs, r, 3, b, al=MARKAZ); katak(xs, r, 4, izoh)
    wb.defined_names[kod] = DefinedName(kod, attr_text=f"Xulosa!$B${r}"); P[kod] = r; r += 1

# ---------------- Ro'yxat ----------------
rs = wb.create_sheet("Ro'yxat")
ustunlar(rs, [7, 7, 50, 9, 8, 8, 8, 11, 11, 10, 9, 11, 11])
bosh(rs, 1, ['№', 'Turi', 'Joyi', 'L, m', 't, mm', 'h, m', 'Tomon', 'Devor yuzasi, m²', 'GKL yuzasi, m²', 'PN, m', 'PS, dona', 'PS, m', 'Mineral paxta, m²'])
TUR = {'B': 'buziladi', 'G': 'yangi GKL', 'U': 'shisha/eshik ustida'}
r = 2; bolim = {}
for tur in ('B', 'G', 'U'):
    katak(rs, r, 1, None, fill=BOLIM); katak(rs, r, 2, tur, font=QALIN, fill=BOLIM)
    katak(rs, r, 3, {'B': "B — buziladigan (qirqiladigan) devorlar", 'G': "G — yangi GKL devorlar (poldan shiftgacha)",
                    'U': "U — shisha devor va eshiklar ustidagi GKL; KE — kladovka eshigi ustida"}[tur], font=QALIN, fill=BOLIM)
    for c in range(4, 14): katak(rs, r, c, None, fill=BOLIM)
    r += 1; a = r
    for w in D[tur]:
        katak(rs, r, 1, w['id'], font=QALIN, al=MARKAZ); katak(rs, r, 2, tur, al=MARKAZ); katak(rs, r, 3, w['joy'])
        katak(rs, r, 4, w['L'] / 1000, '0.00', KOK); katak(rs, r, 5, w['t'], '0', al=MARKAZ)
        h = '=H' if tur in 'BG' else ('=H-Hsh' if w['id'].startswith('U') else f"=H-{w['z1'] / 1000}")
        katak(rs, r, 6, h, '0.00')
        katak(rs, r, 7, w.get('tomon', 1) if tur != 'B' else None, '0', al=MARKAZ)
        katak(rs, r, 8, f'=D{r}*F{r}', '0.00')
        if tur == 'B':
            for c in range(9, 14): katak(rs, r, c, None)
        else:
            katak(rs, r, 9, f'=H{r}*G{r}', '0.00')
            katak(rs, r, 10, f'=2*D{r}', '0.00')                               # PN: pastki va yuqori yo'naltiruvchi
            katak(rs, r, 11, f'=ROUNDUP(D{r}/0.6,0)+1', '0')                   # PS: har 600 mm va chetida
            katak(rs, r, 12, f'=K{r}*F{r}', '0.00')
            katak(rs, r, 13, f'=IF(AND(B{r}="G",G{r}=2),H{r},0)', '0.00')       # paxta — faqat to'liq balandlikdagi ikki tomonli devorlar
        r += 1
    bolim[tur] = (a, r - 1)
    katak(rs, r, 3, f"Jami {tur}", font=QALIN, fill=JAMI)
    for c, col in ((4, 'D'), (8, 'H'), (9, 'I'), (10, 'J'), (11, 'K'), (12, 'L'), (13, 'M')):
        if tur == 'B' and c > 8: katak(rs, r, c, None, fill=JAMI); continue
        katak(rs, r, c, f'=SUM({col}{a}:{col}{r - 1})', '0.00' if c != 11 else '0', QALIN, JAMI)
    for c in (1, 2, 5, 6, 7): katak(rs, r, c, None, fill=JAMI)
    bolim[tur + 'j'] = r
    r += 2
rs.freeze_panes = 'A2'
JB, JG, JU = bolim['Bj'], bolim['Gj'], bolim['Uj']
RY = "'Ro''yxat'!"

# ---------------- Material ----------------
ms = wb.create_sheet('Material')
ustunlar(ms, [5, 46, 10, 11, 64])
ms['A1'] = "Material miqdori (buyurtma uchun) — Knauf C111 turidagi devor me'yorlari bo'yicha, TAXMIN"; ms['A1'].font = Font(bold=True, size=12)
bosh(ms, 3, ['№', 'Material', 'Birlik', 'Soni', 'Hisob / izoh'])
GKL = f"({RY}I{JG}+{RY}I{JU})"; PN = f"({RY}J{JG}+{RY}J{JU})"; PSD = f"({RY}K{JG}+{RY}K{JU})"
MAT = [
    ("GKL list 12.5 mm, 1200 × 2500 (3.0 m²)", 'dona', f'=ROUNDUP({GKL}*(1+Zaxira)/3,0)',
     "GKL yuzasi (G + U) × zaxira ÷ 3 m². 3.5 m balandlikda: 2.5 m list + 1.0 m bo'lak (choklar navbat bilan). 1200 × 3000 list olinsa — kamroq chiqindi"),
    ("PN 75 × 40 yo'naltiruvchi profil, 3 m", 'dona', f'=ROUNDUP({PN}*(1+Zaxira)/3,0)', "pol va shift bo'ylab (U — shisha romi ustida va shiftda), 2 × L"),
    ("PS 75 × 50 tik profil, 4 m", 'dona', f'={RY}K{JG}+ROUNDUP({RY}L{JU}/4,0)',
     "G: har 600 mm da bittadan (3.5 m — 4 m profildan kesiladi); U: 1.0–1.4 m bo'laklar 4 m profildan"),
    ("Shurup TN25 (GKL → profil)", 'dona', f'=ROUNDUP({GKL}*15,-2)', "~15 dona / m² GKL"),
    ("Shurup LN9 «klop» (profil → profil)", 'dona', f'=ROUNDUP({PSD}*4,-2)', "har PS ga 4 ta"),
    ("Dyubel-mix 6 × 40", 'dona', f'=ROUNDUP({PN}/0.5,-1)', "PN bo'ylab har 0.5 m da"),
    ("Dempfer (zichlovchi) lenta 50 mm", 'm', f'=ROUNDUP({PN},0)', "PN ostiga (pol, shift, devor tutashgan joy)"),
    ("Armirovka lentasi (serpyanka)", 'm', f'=ROUNDUP({GKL}*0.8,0)', "choklar uchun, ~0.8 m / m²"),
    ("Chok shpaklyovkasi (Fugen turi), 25 kg", 'qop', f'=ROUNDUP({GKL}*0.35/25,0)', "~0.35 kg / m² (faqat choklar va shurup boshlari; pardoz shpaklyovkasi alohida)"),
    ("Mineral paxta 50 mm (shovqin uchun)", 'm²', f'=ROUNDUP({RY}M{JG}*1.05,0)', "G — ikki tomonli to'liq devorlar ichiga (tavsiya)"),
    ("Burchak profili (PU), 3 m", 'dona', 20, "TAXMIN — ochiq burchaklar (ustunchalar, eshik yonlari); joyida aniqlanadi"),
]
r = 4
for i, (nom, b, f, izoh) in enumerate(MAT, 1):
    tx = 'TAXMIN' in izoh
    katak(ms, r, 1, i, al=MARKAZ, fill=TAXMIN if tx else None); katak(ms, r, 2, nom, fill=TAXMIN if tx else None); katak(ms, r, 3, b, al=MARKAZ, fill=TAXMIN if tx else None)
    katak(ms, r, 4, f, '#,##0', KOK if not isinstance(f, str) else None, TAXMIN if tx else None); katak(ms, r, 5, izoh, fill=TAXMIN if tx else None)
    r += 1
ms.cell(r + 1, 2, "Narx bu varaqda yo'q: GKL devor narxi buyurtmachining 12 $/m² (bir tomoni) narxi bo'yicha — Xulosa varag'ida.").alignment = WRAP

# ---------------- Xulosa: natija ----------------
r = P['Zaxira'] + 2
bosh(xs, r, ['Natija', 'Miqdor', 'Birlik', "Summa"]); r += 1
NAT = [
    ("Buziladigan devorlar (B) — devor yuzasi", f"={RY}H{JB}", 'm²', "=B{r}*NarxBuz", "so'm"),
    ("Yangi GKL devorlar (G) — GKL yuzasi", f"={RY}I{JG}", 'm²', "=B{r}*NarxGKL*Kurs", "so'm"),
    ("Shisha va eshik ustidagi GKL (U) — GKL yuzasi", f"={RY}I{JU}", 'm²', "=B{r}*NarxGKL*Kurs", "so'm"),
]
a = r
for nom, f, b, s, _ in NAT:
    katak(xs, r, 1, nom); katak(xs, r, 2, f, '#,##0.00'); katak(xs, r, 3, b, al=MARKAZ); katak(xs, r, 4, s.format(r=r), "#,##0 \"so'm\"")
    r += 1
katak(xs, r, 1, "JAMI (buzish + GKL)", font=QALIN, fill=JAMI); katak(xs, r, 2, None, fill=JAMI); katak(xs, r, 3, None, fill=JAMI)
katak(xs, r, 4, f'=SUM(D{a}:D{r - 1})', "#,##0 \"so'm\"", QALIN, JAMI); r += 1
katak(xs, r, 1, "JAMI, $", font=QALIN, fill=JAMI); katak(xs, r, 2, None, fill=JAMI); katak(xs, r, 3, None, fill=JAMI)
katak(xs, r, 4, f'=D{r - 1}/Kurs', '$#,##0', QALIN, JAMI); r += 2
for t in ["Izoh: GKL narxi (12 $/m², bir tomoni) va buzish narxi — asosiy xarajatlar jadvalidagi buyurtmachi narxlari; bu hisob shu jadvaldagi "
          "GKL qatorlarining 2-qavat devorlari bo'yicha batafsil yoyilmasi (alohida qo'shilmaydi).",
          "Balandlik 3.5 m (yashil katak) o'zgartirilsa — barcha yuzalar va material qayta hisoblanadi. O'lchamlar loyiha bo'yicha, joyida tekshiriladi.",
          "Koworking sahnasi devori (GKL karkas 5.8 × 3.5 m) — allaqachon qurilgan (foto), bu hisobga kirmaydi."]:
    xs.cell(r, 1, t).alignment = WRAP; xs.merge_cells(start_row=r, start_column=1, end_row=r, end_column=4); xs.row_dimensions[r].height = 30; r += 1

os.makedirs(os.path.dirname(CHIQ), exist_ok=True)
wb.save(CHIQ)
print('saqlandi:', CHIQ)
