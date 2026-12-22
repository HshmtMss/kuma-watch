# 市区町村別 生息分布メッシュ集計（全国）

環境省の公開メッシュ分布データを国土数値情報の行政区域と重ね、全国の市区町村ごとに
「生息情報のある約5kmメッシュの数」を調査年ごとに数える。鳥取市で作った分析（`distribution/31201.json`）を全国に広げたもの。

## 出力

- `src/data/damage-plans/distribution/by-pref/<都道府県コード2桁>.json`
  市区町村ごとの配列。`cityCode`（全国地方公共団体コード5桁、N03_007）、`totalCells5km`（区域にかかる約5kmメッシュ数）、
  `bySpecies`（種ごとに `{year, presentCells5km}` の配列）。全年0件の種は省略。
  政令指定都市は区（例: 01101）と市全体（例: 01100、区の和集合）の両方を出す。
- `src/data/damage-plans/distribution/sources.json` 使ったデータセットの一覧（title, url）。

## 集計のきまり

- 比べるのは約5kmメッシュ（5倍地域メッシュ）だけ。
  - ニホンジカ: 1978（第2回）、2003（第6回 2000-03）
  - イノシシ: 2003 のみ（1978 は約10kmメッシュしか無いので使わない）
  - クマ類: 1978、2003、2018（2019年公表・平成22〜29年度の捕獲/目撃等の情報）
  - クマの第4回・第5回（1992/1998、約10km・別手法）とニホンザルは使わない。
- クマ類の種名は北海道（01）＝ヒグマ、それ以外＝ツキノワグマ。1978 のデータは種を区別しているので
  北海道はヒグマ、他はツキノワグマの記録だけを数える。2003・2018 は両種共通の層。
- メッシュ面積の1%以上が区域にかかるメッシュを「その市区町村のメッシュ」とする（隣接市町村で重複して数える）。
- 「生息あり」の定義
  - 1978 ニホンジカ: 凡例1「1年中生息」＋2「季節によっては生息」（3「絶滅」は除く）
  - 1978 クマ類: 「繁殖地域」＋「出没地域」（「絶滅した地域」は除く）
  - 2003: 第6回CSVに載っているメッシュ（「第6回のみ確認」＋「第2回と第6回で確認」）
  - 2018: Bear.shp の `H22_29` 列が 1
- 原データのメッシュ番号は旧日本測地系のものがあるが、ジオポータルと同じく番号をそのまま世界測地系の枠に当てている。

## データソース（すべてスクリプトが自動で取得）

| 用途 | URL |
| --- | --- |
| 第6回 哺乳類分布CSV（2003） | https://www.biodic.go.jp/shapedata/do/do06.zip |
| 第2回 ニホンジカ 5km（1978） | https://svr-moej.gisservice.jp/arcgis/rest/services/Hosted/kiso2nd_deer5km_GeoPackage/FeatureServer/0 （ジオポータル: https://geoportal.env.go.jp/datasets/3d9ba23e19d7468899663cdbdeb27aa4_0/about ） |
| 第2回 クマ類 5km（1978） | https://svr-moej.gisservice.jp/arcgis/rest/services/Hosted/kiso2nd_bear5k/FeatureServer/0 （ジオポータル: https://geoportal.env.go.jp/datasets/456eb9b2e5484857b2865bafd5c83548_0/about ） |
| クマ類分布（2018 = H22〜29年度情報） | https://www.biodic.go.jp/shapedata/yo4.zip （Bear.dbf） |
| 行政区域 N03 2024-01-01 全国 | https://nlftp.mlit.go.jp/ksj/gml/data/N03/N03-2024/N03-20240101_GML.zip （約600MB） |

`--verify` を付けると、第6回CSVとジオポータル版（kiso6th_deer5km / bear2004_5k）、Bear.dbf と bear2019_5k の全国突合も行う。

## 再実行のしかた

生データ・ライブラリはリポジトリの外に置く（ダウンロードしたデータは信頼しない前提で `python -I` で実行）。

```sh
RAW=/tmp/distribution-raw          # 生データ置き場（初回に約700MBダウンロード）
LIB=/tmp/distribution-pylib
python3 -m pip install --target "$LIB" shapely pyshp numpy
python3 -I scripts/distribution/build_distribution.py \
  --raw "$RAW" --out src/data/damage-plans/distribution --pylib "$LIB" --verify
```

- `--pref 31` で1県だけ処理できる（検証用。出力は全国版と同じ場所に上書きされるので、試すときは `--out` を別の場所に）。
- 検証: 鳥取市（31201）が ニホンジカ 13→27、イノシシ 41、ツキノワグマ 16→16→39、区域メッシュ 43 になること。

## 注意

- 「生息情報が無い」は「いない」ではない。数は分布の広がりの目安で、個体数・密度ではない。
- 2018 は複数年（H22〜29年度）の情報の積み上げで、単年調査の 1978・2003 より広く出やすい。
- ニホンジカ・イノシシの2011年以降の全国調査はメッシュの公開データが無いため入れていない。
- 行政区域は2024年1月1日時点。それ以降の合併・区の再編は反映されない。
