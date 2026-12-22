#!/usr/bin/env python3
"""自治体向け DM (郵送) の宛名リストを Excel に書き出す。

対象は全 47 都道府県 + 全市区町村 (政令市は市で 1 通)。テーマはクマに限らない
野生動物対策なので、出没の有無で絞らない。

宛名の決め方:
  - 担当課がわかり、それが鳥獣対策を受け持ちそうな課 (鳥獣・農林・産業・環境系) なら
    「○○市役所 ○○課 御中」
  - 担当課が不明、またはクマ専用の窓口 (危機管理・観光・総務など) しか取れていない
    なら「○○市役所 鳥獣被害対策ご担当者様」。役所の文書係が担当課へ回す
住所は data/muni-contacts.json / pref-contacts.json。欠けているものは
data/dm-address-overrides.json (公式サイトで確認した値。gitignore 済み) で補う。

実行: python3 scripts/export-dm-mailing-list.py
出力: data/dm-mailing-list.xlsx (gitignore 済み。連絡先の集約は公開しない)
"""
import json
import pathlib
import re
import unicodedata

from openpyxl import Workbook
from openpyxl.styles import Alignment, Font, PatternFill
from openpyxl.utils import get_column_letter

ROOT = pathlib.Path(__file__).resolve().parent.parent
MUNI_SRC = ROOT / "data" / "muni-contacts.json"
PREF_SRC = ROOT / "data" / "pref-contacts.json"
OVERRIDES = ROOT / "data" / "dm-address-overrides.json"
OUT = ROOT / "data" / "dm-mailing-list.xlsx"

FALLBACK = "鳥獣被害対策ご担当者様"

PREF_CODES = {
    "北海道": "01", "青森県": "02", "岩手県": "03", "宮城県": "04", "秋田県": "05", "山形県": "06",
    "福島県": "07", "茨城県": "08", "栃木県": "09", "群馬県": "10", "埼玉県": "11", "千葉県": "12",
    "東京都": "13", "神奈川県": "14", "新潟県": "15", "富山県": "16", "石川県": "17", "福井県": "18",
    "山梨県": "19", "長野県": "20", "岐阜県": "21", "静岡県": "22", "愛知県": "23", "三重県": "24",
    "滋賀県": "25", "京都府": "26", "大阪府": "27", "兵庫県": "28", "奈良県": "29", "和歌山県": "30",
    "鳥取県": "31", "島根県": "32", "岡山県": "33", "広島県": "34", "山口県": "35", "徳島県": "36",
    "香川県": "37", "愛媛県": "38", "高知県": "39", "福岡県": "40", "佐賀県": "41", "長崎県": "42",
    "熊本県": "43", "大分県": "44", "宮崎県": "45", "鹿児島県": "46", "沖縄県": "47",
}

# 鳥獣対策を受け持つことが多い課。これに当たらない課名はクマ専用窓口とみなす
WILDLIFE_DEPT = re.compile(r"鳥獣|有害|獣害|野生|農|林|産業|経済|耕地|環境|自然|生物|みどり")
NOT_WILDLIFE = re.compile(r"危機|防災|防犯|安全|観光|総務|企画|秘書|広報|福祉|コールセンター")


def load_rows(path):
    d = json.loads(path.read_text(encoding="utf-8"))
    return d if isinstance(d, list) else d["rows"]


def norm(s):
    return unicodedata.normalize("NFKC", (s or "")).strip()


def clean_postal(s):
    s = norm(s).replace("〒", "").replace("ー", "-").replace("−", "-")
    m = re.search(r"(\d{3})-?(\d{4})", s)
    return f"{m.group(1)}-{m.group(2)}" if m else ""


def clean_address(addr, pref):
    # 庁舎名・階・「○○センター内」は担当課の所在を示すので残す (配達に役立つ)
    a = re.sub(r"\s+", " ", norm(addr)).strip()
    # 「○○村役場内」「○○市○○区」のように所在地として途切れているものは使わない。
    # 番地の無い正式住所 (京都の通り名・「字中央」など) は残す
    rest = a[len(pref):] if a.startswith(pref) else a
    if not re.search(r"\d", rest) and (
        re.search(r"(役場|役所)内?$", rest) or re.fullmatch(r"[^市町村]+[市町村]([^区]+区)?", rest)
    ):
        return ""
    if not a.startswith(pref):
        a = pref + a
    return a


def official_spelling(name, address):
    """「○ヶ○市」と「○ケ○市」のような、ケ/ヶ・異体字の揺れを住所側の正式表記に合わせる"""
    core = re.sub(r"(役所|役場)$", "", name)
    alt = {"ケ": "[ケヶ]", "ヶ": "[ケヶ]", "檮": "[檮梼]", "梼": "[檮梼]"}
    pat = "".join(alt.get(c, re.escape(c)) for c in core)
    m = re.search(pat, address or "")
    return m.group(0) + name[len(core):] if m else name


def muni_office(city):
    bare = re.sub(r"^.+?郡", "", city)
    if city.endswith("市") or city.endswith("区"):
        return f"{city}役所"
    return f"{bare}役場"


def strip_org(dept, names):
    d = norm(dept)
    for n in names:
        d = re.sub(rf"^{re.escape(n)}(役所|役場|庁)?\s*", "", d)
    return d.strip()


def build_rows():
    ov = json.loads(OVERRIDES.read_text(encoding="utf-8")) if OVERRIDES.exists() else {}
    ov_muni = {f"{r['prefName']}|{r['cityName']}": r for r in ov.get("muni", [])}
    ov_pref = {r["prefName"]: r for r in ov.get("pref", [])}
    out = []

    for r in load_rows(PREF_SRC):
        pref = r["prefName"]
        o = ov_pref.get(pref, {})
        dept = strip_org(o.get("deptName") or r["deptName"], [pref])
        if not WILDLIFE_DEPT.search(dept):
            dept = ""
        postal = clean_postal(o.get("postalCode") or r["postalCode"])
        addr = clean_address(o.get("address") or r["address"], pref)
        addr = re.sub(r"\s*\S*(県庁|道庁|都庁|府庁)(本庁舎)?$", "", addr)  # 宛名と重なる「○○県庁」だけ落とす
        out.append({
            "kind": "都道府県", "code": PREF_CODES[pref] + "000", "pref": pref, "city": "",
            "postal": postal, "address": addr, "org": pref,
            "dept": dept or FALLBACK, "honor": "御中" if dept else "",
            "basis": "担当課を特定" if dept else "担当者様宛",
            "tel": o.get("tel") or r["tel"],
            "source": o.get("source") or r.get("extractedFrom") or r.get("bearUrl") or r.get("homeUrl"),
            "memo": o.get("memo", ""),
            "verify": "確認済",
            "other": {
                "kind": "都道府県", "code": PREF_CODES[pref] + "000", "pref": pref, "city": "",
                "postal": clean_postal(o.get("otherPostal", "")),
                "address": clean_address(o.get("otherAddress", ""), pref),
                "org": pref, "dept": strip_org(o["otherDept"], [pref]), "honor": "御中",
                "basis": f"担当課を特定 (2通目・{o['otherKind'].split('(')[0]})", "tel": o.get("otherTel", ""), "source": o.get("otherSource", ""), "memo": "",
                "verify": "確認済",
            } if o.get("otherDept") else None,
        })

    for r in load_rows(MUNI_SRC):
        pref, city = r["prefName"], r["cityName"]
        o = ov_muni.get(f"{pref}|{city}", {})
        bare = re.sub(r"^.+?郡", "", city)
        dept = strip_org(r["deptName"], [pref + city, pref + bare, city, bare])
        ok = dept and WILDLIFE_DEPT.search(dept) and not NOT_WILDLIFE.search(dept)
        if o.get("deptName"):  # 鳥獣被害防止計画などで確かめた担当課 (クマ窓口より優先)
            dept, ok = strip_org(o["deptName"], [pref + city, pref + bare, city, bare]), True
        if o.get("generic"):  # 担当が保健所・動物愛護の窓口などで DM の宛先に向かないときは担当者様宛
            ok = False
        # 公式サイトで確かめ直した住所があれば、郵便番号と住所を組で採る
        if o.get("postalCode") and o.get("address"):
            postal, addr = clean_postal(o["postalCode"]), clean_address(o["address"], pref)
        else:
            postal, addr = clean_postal(r["postalCode"]), clean_address(r["address"], pref)
        out.append({
            "kind": "市区町村", "code": r["cityCode"], "pref": pref, "city": city,
            "postal": postal, "address": addr,
            # 政令市で担当が区役所のときは「○○市 ○○区役所 ○○課」とし、役所を重ねない
            "org": official_spelling(city if re.match(r"\S+区役所", dept) else muni_office(city), addr),
            "dept": dept if ok else FALLBACK, "honor": "御中" if ok else "",
            "basis": "担当課を特定" if ok else ("担当者様宛(クマ窓口のみ判明)" if dept else "担当者様宛"),
            "tel": o.get("tel") or r["tel"],
            "verify": o.get("verify") or "自動照合",
            "verifyNote": o.get("verifyNote", ""),
            "source": (o.get("source") if (o.get("address") or o.get("deptName")) else None) or r.get("extractedFrom") or r.get("homeUrl"),
            "memo": o.get("memo", ""),
        })

    out.sort(key=lambda x: (x["code"][:2], x["kind"] != "都道府県", x["code"]))
    # 都道府県は鳥獣を環境系(保護管理)と農政系(農作物被害)の 2 課で分担していることが多いので、両方に送る
    merged = []
    for x in out:
        other = x.pop("other", None)
        merged.append(x)
        if other:
            merged.append(other)
    out = merged
    for i, x in enumerate(out, 1):
        x["no"] = i
    for x in out:
        x["label"] = f"{x['org']} {x['dept']}" + (f" {x['honor']}" if x["honor"] else "")
        x["check"] = "住所なし" if not x["address"] else ("郵便番号なし" if not x["postal"] else ("要確認" if x["memo"] else ""))
    return out


COLUMNS = [
    ("No", "no", 6), ("区分", "kind", 9), ("団体コード", "code", 10), ("都道府県", "pref", 9),
    ("市区町村", "city", 16), ("郵便番号", "postal", 10), ("住所", "address", 40),
    ("宛先", "org", 18), ("部署", "dept", 34), ("敬称", "honor", 6),
    ("宛名(1行)", "label", 52), ("宛名の根拠", "basis", 22), ("電話(確認用)", "tel", 15),
    ("要確認", "check", 11), ("確認メモ", "memo", 30), ("照合", "verify", 9), ("照合メモ", "verifyNote", 30), ("根拠URL", "source", 30),
    ("送付日", None, 11), ("反応メモ", None, 24),
]


def write_sheet(ws, rows):
    hdr_fill = PatternFill("solid", fgColor="2F4F3A")
    for c, (h, _, w) in enumerate(COLUMNS, 1):
        cell = ws.cell(row=1, column=c, value=h)
        cell.font = Font(bold=True, color="FFFFFF")
        cell.fill = hdr_fill
        cell.alignment = Alignment(vertical="center")
        ws.column_dimensions[get_column_letter(c)].width = w
    warn = PatternFill("solid", fgColor="FCE4D6")
    pref_fill = PatternFill("solid", fgColor="EAF1E4")
    for r, x in enumerate(rows, 2):
        for c, (_, k, _) in enumerate(COLUMNS, 1):
            v = x.get(k, "") if k else ""
            cell = ws.cell(row=r, column=c, value=v)
            if k == "source" and v:
                cell.hyperlink = v
                cell.font = Font(color="1F5FAD", underline="single")
            if k in ("code", "postal"):
                cell.number_format = "@"
        if x["check"]:
            for c in range(1, len(COLUMNS) + 1):
                ws.cell(row=r, column=c).fill = warn
        elif x["kind"] == "都道府県":
            for c in range(1, len(COLUMNS) + 1):
                ws.cell(row=r, column=c).fill = pref_fill
    ws.freeze_panes = "A2"
    ws.auto_filter.ref = f"A1:{get_column_letter(len(COLUMNS))}{len(rows) + 1}"


def main():
    rows = build_rows()
    wb = Workbook()
    ws = wb.active
    ws.title = "宛名リスト"
    write_sheet(ws, rows)
    if any(x["check"] for x in rows):  # 確認したい行が無ければシートを作らない
        write_sheet(wb.create_sheet("要確認"), [x for x in rows if x["check"]])

    n = len(rows)
    np_ = sum(1 for x in rows if x["kind"] == "都道府県")
    ready = sum(1 for x in rows if x["postal"] and x["address"])
    flagged = sum(1 for x in rows if x["check"])
    dept = sum(1 for x in rows if x["basis"].startswith("担当課を特定"))
    s = wb.create_sheet("説明")
    lines = [
        "自治体向け DM 宛名リスト (野生動物対策のデータサイエンス)",
        "",
        f"件数: {n} 通 (都道府県 {np_} / 市区町村 {n - np_}。政令市は区に分けず市で 1 通)",
        f"  都道府県は {np_ - 47} 都道府県で 2 課に送るため 47 より多い",
        f"郵便番号・住所あり: {ready} 通 (うち送る前に一度確認したい行: {flagged} 通)",
        f"担当課まで特定: {dept} 通 / 「{FALLBACK}」宛: {n - dept} 通",
        "",
        "宛名の決め方",
        "・担当課がわかり、鳥獣・農林・産業・環境系の課なら「○○課 御中」",
        f"・担当課が不明、またはクマ専用の窓口(危機管理・観光・総務など)しか判明していない場合は「{FALLBACK}」。",
        "  役所の文書係が鳥獣対策の担当課へ回すので、この書き方で届く",
        "・「宛名(1行)」列は封筒・ラベルにそのまま使える形。Word の差し込み印刷では",
        "  郵便番号 / 住所 / 宛先 / 部署 / 敬称 の列を使うと 2〜3 行に分けて組める",
        "",
        "色",
        "・薄い緑 = 都道府県 / 薄い橙 = 送る前に一度確認したい行 (理由は「確認メモ」列。あれば「要確認」シートに同じ行)",
        "",
        "都道府県の宛先について",
        "・都道府県は鳥獣を、環境系の課(野生鳥獣の保護管理)と農政系の課(農作物の鳥獣被害対策)の2つで分担していることが多い",
        "・2 課に分かれている都道府県は両方に送る (2 通目は「宛名の根拠」列に「2通目」と書いた)。",
        "  1 つの課が両方を担当している都道府県は 1 通",
        "",
        "照合 (2026-12-07 実施)",
        "・確認済 = 公式サイトで住所・担当課を人手(エージェント)で確認 / 修正済 = 確認して直した",
        "・自動照合 = 根拠ページに郵便番号と担当課名が載っていることを機械で確認",
        "・未確認 = 担当課を公式サイトで確かめきれなかった (多くは町の農林課・産業課などで、元の課名のまま)。",
        "  住所・郵便番号は確認済みなので、担当違いでも役所内で回送される",
        "",
        "注意",
        "・担当課は 2026年9月 (一部12月) 時点。4月の組織改正・人事異動で課名が変わるので、",
        "  年度をまたいで送る場合は作り直す (scripts/export-dm-mailing-list.py)",
        "・「根拠URL」は担当課・住所を確認したページ",
    ]
    for i, t in enumerate(lines, 1):
        s.cell(row=i, column=1, value=t)
    s["A1"].font = Font(bold=True, size=13)
    s.column_dimensions["A"].width = 100
    wb.move_sheet("説明", offset=-(len(wb.sheetnames) - 1))
    wb.active = 0

    wb.save(OUT)
    print(f"[dm] {OUT}")
    print(f"  {n} 通 (都道府県 {np_} / 市区町村 {n - np_}) / 住所あり {ready} / 要確認 {flagged} / 担当課特定 {dept}")


if __name__ == "__main__":
    main()
