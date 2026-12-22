// 自動生成 (scripts/distribution/build_distribution.py の出力を束ねる索引)。手で編集しない。
// 環境省 自然環境保全基礎調査の、市区町村ごとの約 5km 区画の生息確認数。
import p01 from "./by-pref/01.json";
import p02 from "./by-pref/02.json";
import p03 from "./by-pref/03.json";
import p04 from "./by-pref/04.json";
import p05 from "./by-pref/05.json";
import p06 from "./by-pref/06.json";
import p07 from "./by-pref/07.json";
import p08 from "./by-pref/08.json";
import p09 from "./by-pref/09.json";
import p10 from "./by-pref/10.json";
import p11 from "./by-pref/11.json";
import p12 from "./by-pref/12.json";
import p13 from "./by-pref/13.json";
import p14 from "./by-pref/14.json";
import p15 from "./by-pref/15.json";
import p16 from "./by-pref/16.json";
import p17 from "./by-pref/17.json";
import p18 from "./by-pref/18.json";
import p19 from "./by-pref/19.json";
import p20 from "./by-pref/20.json";
import p21 from "./by-pref/21.json";
import p22 from "./by-pref/22.json";
import p23 from "./by-pref/23.json";
import p24 from "./by-pref/24.json";
import p25 from "./by-pref/25.json";
import p26 from "./by-pref/26.json";
import p27 from "./by-pref/27.json";
import p28 from "./by-pref/28.json";
import p29 from "./by-pref/29.json";
import p30 from "./by-pref/30.json";
import p31 from "./by-pref/31.json";
import p32 from "./by-pref/32.json";
import p33 from "./by-pref/33.json";
import p34 from "./by-pref/34.json";
import p35 from "./by-pref/35.json";
import p36 from "./by-pref/36.json";
import p37 from "./by-pref/37.json";
import p38 from "./by-pref/38.json";
import p39 from "./by-pref/39.json";
import p40 from "./by-pref/40.json";
import p41 from "./by-pref/41.json";
import p42 from "./by-pref/42.json";
import p43 from "./by-pref/43.json";
import p44 from "./by-pref/44.json";
import p45 from "./by-pref/45.json";
import p46 from "./by-pref/46.json";
import p47 from "./by-pref/47.json";

export type DistributionRow = {
  cityCode: string;
  totalCells5km: number;
  bySpecies: Record<string, { year: string; presentCells5km: number }[]>;
};

export const DISTRIBUTION_ROWS: DistributionRow[] = [
  ...(p01 as DistributionRow[]), ...(p02 as DistributionRow[]), ...(p03 as DistributionRow[]), ...(p04 as DistributionRow[]), ...(p05 as DistributionRow[]), ...(p06 as DistributionRow[]), ...(p07 as DistributionRow[]), ...(p08 as DistributionRow[]), ...(p09 as DistributionRow[]), ...(p10 as DistributionRow[]), ...(p11 as DistributionRow[]), ...(p12 as DistributionRow[]), ...(p13 as DistributionRow[]), ...(p14 as DistributionRow[]), ...(p15 as DistributionRow[]), ...(p16 as DistributionRow[]), ...(p17 as DistributionRow[]), ...(p18 as DistributionRow[]), ...(p19 as DistributionRow[]), ...(p20 as DistributionRow[]), ...(p21 as DistributionRow[]), ...(p22 as DistributionRow[]), ...(p23 as DistributionRow[]), ...(p24 as DistributionRow[]), ...(p25 as DistributionRow[]), ...(p26 as DistributionRow[]), ...(p27 as DistributionRow[]), ...(p28 as DistributionRow[]), ...(p29 as DistributionRow[]), ...(p30 as DistributionRow[]), ...(p31 as DistributionRow[]), ...(p32 as DistributionRow[]), ...(p33 as DistributionRow[]), ...(p34 as DistributionRow[]), ...(p35 as DistributionRow[]), ...(p36 as DistributionRow[]), ...(p37 as DistributionRow[]), ...(p38 as DistributionRow[]), ...(p39 as DistributionRow[]), ...(p40 as DistributionRow[]), ...(p41 as DistributionRow[]), ...(p42 as DistributionRow[]), ...(p43 as DistributionRow[]), ...(p44 as DistributionRow[]), ...(p45 as DistributionRow[]), ...(p46 as DistributionRow[]), ...(p47 as DistributionRow[])
];
