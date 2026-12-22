"""全国の市区町村ごとに、環境省のメッシュ分布データから
ニホンジカ・イノシシ・クマ類の「生息情報のある約5kmメッシュ数」を年次別に数える。

使い方は同じフォルダの README.md を参照。

  python -I build_distribution.py --raw <生データ置き場> --out <出力先> [--pylib <依存ライブラリのパス>]

依存: shapely (2.x), pyshp。生データはリポジトリに入れない(--raw に自動ダウンロードしてキャッシュ)。
"""
import argparse
import collections
import csv
import io
import json
import os
import struct
import sys
import urllib.parse
import urllib.request
import zipfile

ap = argparse.ArgumentParser()
ap.add_argument('--raw', required=True, help='生データのダウンロード/キャッシュ先 (リポジトリ外)')
ap.add_argument('--out', required=True, help='出力先 (src/data/damage-plans/distribution)')
ap.add_argument('--pylib', help='shapely / pyshp を pip --target で入れた場所 (任意)')
ap.add_argument('--pref', help='特定の都道府県コード(2桁)だけ処理 (検証用)')
ap.add_argument('--verify', action='store_true', help='ジオポータル版との全国突合も行う')
args = ap.parse_args()
if args.pylib:
    sys.path.insert(0, args.pylib)

import numpy as np  # noqa: E402
import shapefile  # noqa: E402  (pyshp)
import shapely  # noqa: E402
from shapely.geometry import box, shape  # noqa: E402
from shapely.ops import unary_union  # noqa: E402

RAW = args.raw
os.makedirs(RAW, exist_ok=True)
UA = {'User-Agent': 'distribution-builder/1.0'}

# ---------------------------------------------------------------- sources
DO06_URL = 'https://www.biodic.go.jp/shapedata/do/do06.zip'
YO4_URL = 'https://www.biodic.go.jp/shapedata/yo4.zip'
N03_URL = 'https://nlftp.mlit.go.jp/ksj/gml/data/N03/N03-2024/N03-20240101_GML.zip'
GEOPORTAL = 'https://svr-moej.gisservice.jp/arcgis/rest/services/Hosted'

SOURCES = [
    {'title': '自然環境保全基礎調査 動物分布調査 第6回（2000-2003）哺乳類 分布CSV（環境省生物多様性センター）', 'url': DO06_URL},
    {'title': '基礎調査1980 ニホンジカ全国分布メッシュ（第2回 1978-79、環境ジオポータル）',
     'url': 'https://geoportal.env.go.jp/datasets/3d9ba23e19d7468899663cdbdeb27aa4_0/about'},
    {'title': '基礎調査1980 クマ類全国分布メッシュ（第2回 1978-79、環境ジオポータル）',
     'url': 'https://geoportal.env.go.jp/datasets/456eb9b2e5484857b2865bafd5c83548_0/about'},
    {'title': '要注意鳥獣（クマ等）生息分布調査 クマ類分布メッシュ（平成22〜29年度の情報、2019年公表、環境省生物多様性センター）', 'url': YO4_URL},
    {'title': '国土数値情報 行政区域データ N03（2024年1月1日時点、国土交通省）',
     'url': 'https://nlftp.mlit.go.jp/ksj/gml/datalist/KsjTmplt-N03-2024.html'},
]


def download(url, path):
    if not os.path.exists(path):
        print('download', url, file=sys.stderr)
        req = urllib.request.Request(url, headers=UA)
        with urllib.request.urlopen(req, timeout=600) as r, open(path + '.part', 'wb') as f:
            while True:
                b = r.read(1 << 20)
                if not b:
                    break
                f.write(b)
        os.rename(path + '.part', path)
    return path


def zip_member(zpath, suffix):
    z = zipfile.ZipFile(zpath)
    names = [n for n in z.namelist() if n.endswith(suffix)]
    assert len(names) == 1, (zpath, suffix, names)
    return z, names[0]


def geoportal_codes(layer, where, fields):
    """ArcGIS FeatureServer から属性だけをページングで取得してキャッシュ"""
    path = os.path.join(RAW, f'geoportal_{layer}.json')
    if os.path.exists(path):
        return json.load(open(path, encoding='utf-8'))
    rows, offset = [], 0
    while True:
        q = urllib.parse.urlencode({'where': where, 'outFields': ','.join(fields), 'returnGeometry': 'false',
                                    'orderByFields': fields[0], 'resultOffset': offset,
                                    'resultRecordCount': 2000, 'f': 'json'})
        req = urllib.request.Request(f'{GEOPORTAL}/{layer}/FeatureServer/0/query?{q}', headers=UA)
        with urllib.request.urlopen(req, timeout=120) as r:
            d = json.load(r)
        if 'error' in d:
            raise RuntimeError(d['error'])
        feats = [f['attributes'] for f in d['features']]
        rows += feats
        offset += len(feats)
        if not feats or not d.get('exceededTransferLimit'):
            break
    json.dump(rows, open(path, 'w', encoding='utf-8'), ensure_ascii=False)
    return rows


# ---------------------------------------------------------------- mesh
Q8 = {'22': '1', '27': '2', '72': '3', '77': '4'}  # biodic 8桁 → 5倍地域メッシュ 7桁の象限


def code8to7(c8):
    return c8[:6] + Q8[c8[6:8]]


def mesh2(code6):
    a, b, c, d = int(code6[:2]), int(code6[2:4]), int(code6[4]), int(code6[5])
    return a / 1.5 + c * (5 / 60), b + 100 + d * (7.5 / 60)


def mesh5_box(code7):  # 5倍地域メッシュ (1=南西,2=南東,3=北西,4=北東)
    lat, lon = mesh2(code7[:6])
    q = int(code7[6])
    dy = 2.5 / 60 if q in (3, 4) else 0
    dx = 3.75 / 60 if q in (2, 4) else 0
    return box(lon + dx, lat + dy, lon + dx + 3.75 / 60, lat + dy + 2.5 / 60)


def code_from_index(i, j):  # i = floor(lat*24), j = floor(lon*16)
    a, ry = divmod(i, 16)
    b, rx = divmod(j, 16)
    return f'{a:02d}{b - 100:02d}{ry // 2}{rx // 2}{1 + rx % 2 + 2 * (ry % 2)}'


MIN_FRAC = 0.01  # メッシュ面積の1%以上が区域にかかるメッシュを「区域のメッシュ」とする


def cells_in(region):
    minx, miny, maxx, maxy = region.bounds
    codes = [code_from_index(i, j)
             for i in range(int(np.floor(miny * 24)), int(np.floor(maxy * 24)) + 1)
             for j in range(int(np.floor(minx * 16)), int(np.floor(maxx * 16)) + 1)]
    boxes = np.array([mesh5_box(c) for c in codes])
    shapely.prepare(region)
    hit = shapely.intersects(region, boxes)
    out = set()
    if hit.any():
        sel = boxes[hit]
        frac = shapely.area(shapely.intersection(sel, region)) / shapely.area(sel)
        out = {c for c, f in zip(np.array(codes)[hit], frac) if f >= MIN_FRAC}
    return out


# ---------------------------------------------------------------- presence data
pres = collections.defaultdict(set)  # (key, year) -> set(7桁コード); key = 'deer'|'boar'|'bear:ツキノワグマ'|'bear:ヒグマ'|'bear:any'

# 第6回 (2000-03): 第6回で確認されたメッシュ (第6回のみ+第2回と第6回で確認)
z, name = zip_member(download(DO06_URL, os.path.join(RAW, 'do06.zip')), '.csv')
txt = z.read(name).decode('cp932')
SP6 = {'ニホンジカ': 'deer', 'イノシシ': 'boar', 'ツキノワグマ・ヒグマ': 'bear:any'}
for r in csv.DictReader(io.StringIO(txt)):
    k = SP6.get(r['種名'])
    if k:
        pres[(k, '2003')].add(code8to7(r['５ｋｍメッシュコード']))

# 第2回 (1978-79) 5km: ジオポータル (報告書図の電子化)
for r in geoportal_codes('kiso2nd_deer5km_GeoPackage', "deer_fy1978_1979 IN ('1','2')",
                         ['mesh_5km_standard', 'deer_fy1978_1979']):
    pres[('deer', '1978')].add(r['mesh_5km_standard'])  # 1=1年中生息 2=季節によっては生息 (3=絶滅は除外)
for r in geoportal_codes('kiso2nd_bear5k', "hanrei_no IN ('1','2')", ['code', 'hanrei_no', 'spname']):
    pres[('bear:' + r['spname'], '1978')].add(str(r['code']))  # 1=繁殖地域 2=出没地域

# 2019公表 (H22〜29年度の情報): Bear.dbf の H22_29 列 (ジオポータル bear2019_5k f2015_2018 と同一)
z, name = zip_member(download(YO4_URL, os.path.join(RAW, 'yo4.zip')), 'Bear.dbf')
dbf = z.read(name)
n, hl, rl = struct.unpack('<I', dbf[4:8])[0], *struct.unpack('<HH', dbf[8:12])
flds, p = [], 32
while dbf[p] != 13:
    flds.append(dbf[p + 16])
    p += 32
offs = [1 + sum(flds[:k]) for k in range(len(flds))]
for k in range(n):
    rec = dbf[hl + k * rl: hl + (k + 1) * rl]
    get = lambda c: rec[offs[c]: offs[c] + flds[c]].decode('ascii').strip()  # noqa: E731
    c8, c7, h = get(0), get(1), get(2)  # 5kmMesh(8桁), Description(7桁), H22_29
    assert code8to7(c8) == c7, (c8, c7)
    if h == '1':
        pres[('bear:any', '2018')].add(c7)

for k, v in sorted(pres.items()):
    print('presence', k, len(v), file=sys.stderr)

# ---------------------------------------------------------------- boundaries
n03dir = os.path.join(RAW, 'n03-national')
os.makedirs(n03dir, exist_ok=True)
download(N03_URL, os.path.join(n03dir, 'N03-20240101_GML.zip'))
shp = os.path.join(n03dir, 'N03-20240101')
if not os.path.exists(shp + '.shp'):
    z = zipfile.ZipFile(os.path.join(n03dir, 'N03-20240101_GML.zip'))
    for ext in ('.shp', '.shx', '.dbf', '.cpg', '.prj'):
        z.extract('N03-20240101' + ext, n03dir)

# 政令指定都市: 区の和集合で市全体の値も出す (市のコード)
DESIGNATED = {'札幌市': '01100', '仙台市': '04100', 'さいたま市': '11100', '千葉市': '12100', '横浜市': '14100',
              '川崎市': '14130', '相模原市': '14150', '新潟市': '15100', '静岡市': '22100', '浜松市': '22130',
              '名古屋市': '23100', '京都市': '26100', '大阪市': '27100', '堺市': '27140', '神戸市': '28100',
              '岡山市': '33100', '広島市': '34100', '北九州市': '40100', '福岡市': '40130', '熊本市': '43100'}

parts = collections.defaultdict(list)
parent_of = {}
rd = shapefile.Reader(shp, encoding='utf-8')
for sr in rd.iterShapeRecords():
    rec = sr.record
    code = rec['N03_007']
    # 末尾000 は所属未定地など市区町村に属さない区域
    if not code or code.endswith('000') or (args.pref and code[:2] != args.pref):
        continue
    parts[code].append(shape(sr.shape.__geo_interface__))
    if rec['N03_005']:
        parent = DESIGNATED[rec['N03_004']]
        assert parent[:2] == code[:2] and 0 < int(code) - int(parent) < 30, (code, parent)
        parent_of[code] = parent

munis = {code: unary_union(g).buffer(0) for code, g in parts.items()}
for parent in set(parent_of.values()):
    munis[parent] = unary_union([munis[c] for c, p in parent_of.items() if p == parent]).buffer(0)
print('municipalities', len(munis), file=sys.stderr)

# ---------------------------------------------------------------- count


def bear_label(code):
    return 'ヒグマ' if code[:2] == '01' else 'ツキノワグマ'


def summarize(code, cells):
    bl = bear_label(code)
    series = {
        'ニホンジカ': [('1978', pres[('deer', '1978')]), ('2003', pres[('deer', '2003')])],
        'イノシシ': [('2003', pres[('boar', '2003')])],
        bl: [('1978', pres[('bear:' + bl, '1978')]), ('2003', pres[('bear:any', '2003')]),
             ('2018', pres[('bear:any', '2018')])],
    }
    out = {}
    for sp, rows in series.items():
        vals = [{'year': y, 'presentCells5km': len(s & cells)} for y, s in rows]
        if any(v['presentCells5km'] for v in vals):
            out[sp] = vals
    return out


by_pref = collections.defaultdict(list)
for i, code in enumerate(sorted(munis)):
    cells = cells_in(munis[code])
    by_pref[code[:2]].append({'cityCode': code, 'totalCells5km': len(cells), 'bySpecies': summarize(code, cells)})
    if i % 200 == 0:
        print('..', i, code, file=sys.stderr)

outdir = os.path.join(args.out, 'by-pref')
os.makedirs(outdir, exist_ok=True)
for pc, rows in sorted(by_pref.items()):
    with open(os.path.join(outdir, f'{pc}.json'), 'w', encoding='utf-8') as f:
        json.dump(rows, f, ensure_ascii=False, separators=(',', ':'))
        f.write('\n')
with open(os.path.join(args.out, 'sources.json'), 'w', encoding='utf-8') as f:
    json.dump(SOURCES, f, ensure_ascii=False, indent=1)
    f.write('\n')

# ---------------------------------------------------------------- verify
if args.verify:
    # 第6回 CSV とジオポータル版 (2004公表/基礎調査6th) の全国一致、Bear.dbf と bear2019_5k の全国一致
    d03 = {r['mesh_5km_standard'] for r in geoportal_codes('kiso6th_deer5km', "deer_fy2000_2003='1'",
                                                           ['mesh_5km_standard', 'deer_fy2000_2003'])}
    b03 = {str(r['f5kmmesh']) for r in geoportal_codes('bear2004_5k', 'f2000_2003=1', ['f5kmmesh', 'f2000_2003'])}
    b18 = {str(r['f5kmmesh']) for r in geoportal_codes('bear2019_5k', 'f2015_2018=1', ['f5kmmesh', 'f2015_2018'])}
    for label, a, b in [('deer2003 csv vs geoportal', pres[('deer', '2003')], d03),
                        ('bear2003 csv vs geoportal', pres[('bear:any', '2003')], b03),
                        ('bear2018 Bear.dbf vs geoportal', pres[('bear:any', '2018')], b18)]:
        print('verify', label, len(a), len(b), 'only_a', len(a - b), 'only_b', len(b - a), file=sys.stderr)
