import type { Metadata } from "next";
import Link from "next/link";
import ArticleShell from "@/components/ArticleShell";
import { KeyPoints } from "@/components/ArticleCards";
import ArticleToc from "@/components/ArticleToc";
import ArticleFaq from "@/components/ArticleFaq";
import { getArticle } from "@/lib/articles-meta";

const meta = getArticle("tohoku-bears")!;

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: `https://kuma-watch.jp/articles/${meta.slug}` },
  openGraph: {
    title: meta.title,
    description: meta.description,
    url: `https://kuma-watch.jp/articles/${meta.slug}`,
    type: "article",
    publishedTime: meta.publishedAt,
    modifiedTime: meta.updatedAt,
  },
  twitter: {
    card: "summary_large_image",
    title: meta.title,
    description: meta.description,
  },
};

export default function Page() {
  return (
    <ArticleShell meta={meta}>
      <KeyPoints
        label="この記事のポイント"
        items={[
          <>
            東北6県は<strong>本州ツキノワグマの主要生息地</strong>。
          </>,
          <>
            <strong>2023 年度・2025 年度は東北を中心に大量出没</strong>。2023 年度の人身被害は<strong>秋田県 (70 人) が全国最多、岩手県 (49 人)</strong> にも集中。
          </>,
          <>
            <strong>大面積の山林＋木の実の凶作・過疎による里山の変化</strong>などが背景に挙げられる。
          </>,
        ]}
      />

      <ArticleToc
        items={[
          { id: "overview", title: "東北全体の状況 — 数字で見る" },
          { id: "akita", title: "秋田県 — 2023 年度に人身被害が集中" },
          { id: "iwate", title: "岩手県 — 北上高地と市街地出没" },
          { id: "aomori", title: "青森県 — 白神・下北の生息地" },
          { id: "yamagata", title: "山形県 — 月山・蔵王・果樹園被害" },
          { id: "fukushima", title: "福島県 — 阿武隈・会津の動向" },
          { id: "miyagi", title: "宮城県 — 仙台近郊でも出没" },
          { id: "what-to-do", title: "東北で活動する人がやるべきこと" },
          { id: "faq", title: "よくある質問" },
        ]}
      />

      <h2 id="overview">東北全体の状況 — 数字で見る</h2>
      <p>
        東北 6 県は本州のツキノワグマの主要な生息地で、
        出没・人身被害の多い年はこの地域に被害が集中します。
        ヒグマは生息していないので、対象は基本的にツキノワグマのみです。
      </p>
      <ul>
        <li>
          <strong>主要生息域</strong>: 奥羽山脈 (青森〜福島の脊梁山脈)、
          出羽山地 (秋田〜山形)、北上高地 (岩手〜宮城)。
        </li>
        <li>
          <strong>近年の人身被害</strong>: 2023 年度は全国 219 人のうち秋田県 70 人・岩手県 49 人。
          2025 年度は全国の人身被害者数が 238 人 (速報値) となり、過去最多を更新しました (環境省)。
        </li>
        <li>
          <strong>背景</strong>: ブナ・ナラ凶作、過疎化、耕作放棄地の拡大、
          人口減少による里山の機能低下。
          詳細は<Link href="/articles/why-increasing">なぜ出没が増えているのか</Link>。
        </li>
      </ul>

      <h2 id="akita">秋田県 — 2023 年度に人身被害が集中</h2>
      <p>
        秋田県は 2023 年度、ツキノワグマによる人身被害者数が 70 人と全国最多でした。
      </p>
      <ul>
        <li>
          <strong>主な発生</strong>: 2025 年度は秋田市 (11 件) が最も多く、大館市・鹿角市 (各 7 件)、大仙市 (6 件)、北秋田市・仙北市 (各 5 件) と、
          県北の山沿いから平野部の市街地まで県内各地で起きています (秋田県「令和7年度人身被害一覧」)。
        </li>
        <li>
          <strong>事故シーン</strong>:
          山林内での山菜・きのこ採りだけでなく、近年は農作業・ゴミ出し・散歩など日常生活の中での被害が目立ちます。
          2025 年度は 59 件中 56 件が「里」で発生しました (秋田県)。
        </li>
        <li>
          <strong>象徴的な過去事故</strong>:
          2016 年 5〜6 月に鹿角市の十和利山周辺 (十和田大湯地区) でタケノコ採りの 4 人が死亡した十和利山熊襲撃事件 (詳細は
          <Link href="/articles/historic-incidents">過去の重大事故</Link>)。
        </li>
        <li>
          <strong>地域の取り組み</strong>:
          鹿角市・秋田市の一部では市街地への侵入ルートに<Link href="/articles/electric-fence">電気柵</Link>や電気マットを設置。
          出没情報システム「クマダス」(Web・アプリ) で目撃情報を共有・通知している。
        </li>
      </ul>

      <h2 id="iwate">岩手県 — 北上高地と市街地出没</h2>
      <p>
        岩手は北海道に次ぐ全国 2 位の森林面積 (本州では最大) を持ち、ツキノワグマの生息域が広い県です。
      </p>
      <ul>
        <li>
          <strong>主な生息域</strong>: 奥羽山脈 (西側) と北上高地 (東側) の二大山塊。
        </li>
        <li>
          <strong>近年の特徴</strong>:
          2025 年 10 月以降は住宅街や学校など人の生活圏での出没が相次ぎ、
          市街地やその周辺で死亡事例を含む人身被害が起きています (岩手県「ツキノワグマ対策の基本方針」)。
        </li>
        <li>
          <strong>農業被害</strong>:
          農地周辺への出没があり、県は電気柵の設置や庭先果樹の早めの収穫、廃棄野菜・生ごみの管理を呼びかけている。
        </li>
        <li>
          <strong>三陸沿岸</strong>:
          北上高地は沿岸近くまで山が迫り、沿岸の市町村でも出没がある。
        </li>
      </ul>

      <h2 id="aomori">青森県 — 白神・下北の生息地</h2>
      <p>
        青森は世界遺産・白神山地のブナ原生林を擁し、ツキノワグマの良好な生息環境。
      </p>
      <ul>
        <li>
          <strong>主要生息域</strong>: 白神山地、八甲田、下北半島、岩木山周辺。
        </li>
        <li>
          <strong>下北半島の個体群</strong>: 本州ツキノワグマの北限個体群。
          環境省レッドリストで「絶滅のおそれのある地域個体群」に掲載されてきた。
        </li>
        <li>
          <strong>登山シーズン</strong>:
          白神・八甲田の登山道では、入山届と複数人行動を徹底。
        </li>
        <li>
          <strong>農作物被害</strong>: 2023 年度の被害額は約 4,161 万円で 2014 年度以降で最多。
          県の管理計画では、被害が発生・予見される農地に電気柵を設置するなどして侵入を防ぐ方針です。
        </li>
      </ul>

      <h2 id="yamagata">山形県 — 月山・蔵王・果樹園被害</h2>
      <ul>
        <li>
          <strong>主要生息域</strong>: 朝日・飯豊・吾妻・蔵王の各連峰や鳥海山・月山などの山地。
          県土の約 9 割のメッシュで生息が確認されています。
        </li>
        <li>
          <strong>農業被害</strong>:
          サクランボ (おうとう)・ブドウ・リンゴなど果樹の被害が大きいのが山形県の特徴です。
          果樹地帯では電気柵による被害対策が進められています。
        </li>
        <li>
          <strong>登山リスク</strong>:
          朝日連峰・飯豊連峰などの奥深い山域に入るときは、
          スプレーを携行し、
          <Link href="/articles/encounter">遭遇時の対処</Link>を身につけておきましょう。
        </li>
        <li>
          <strong>市街地出没</strong>: 2010・2014・2016 年度などに市街地や集落内への出没・人家侵入が起き、
          2020 年度には市街地での人身被害も発生。河畔林や藪づたいに市街地へ出てくるとの指摘もあります。
        </li>
      </ul>

      <h2 id="fukushima">福島県 — 阿武隈・会津の動向</h2>
      <ul>
        <li>
          <strong>主要生息域</strong>: 阿武隈川より西の奥羽山脈〜越後山脈 (会津・中通り西部)。
          とくに会津地方で被害が多い。
        </li>
        <li>
          <strong>阿武隈高地</strong>:
          以前は生息に適さないと考えられてきたが、近年は目撃が増え、浜通りの海岸近くでも確認されている。
          定着しているかは判断できず、県は「監視区域」としている。クマに不慣れな地域なので注意が必要。
        </li>
        <li>
          <strong>会津の山岳</strong>:
          飯豊連峰、磐梯山、安達太良山など登山者の多い山が生息域の中にある。
        </li>
        <li>
          <strong>県南部</strong>: 八溝山地を含む阿武隈高地の南部でも目撃が増えている。
        </li>
      </ul>

      <h2 id="miyagi">宮城県 — 仙台近郊でも出没</h2>
      <ul>
        <li>
          <strong>主要生息域</strong>:
          奥羽山脈 (船形・栗駒・蔵王の県境) と、北上高地の南端。
        </li>
        <li>
          <strong>市街地出没</strong>:
          仙台市青葉区・泉区・太白区など、仙台市内の住宅街や河川敷の近くでも人身被害の記録がある。
          県内の出没は東北自動車道以西が大半だが、富谷市・利府町の新興住宅街近くでも目撃が多い。
        </li>
        <li>
          <strong>登山地</strong>:
          蔵王 (御釜付近) や栗駒周辺では人身被害の記録もある。
          仙台都市圏からのアクセスがよく、登山者が多い分注意が必要。
        </li>
      </ul>

      <h2 id="what-to-do">東北で活動する人がやるべきこと</h2>
      <ul>
        <li>
          <strong>市町村・県の出没情報を確認</strong>:
          市町村の防災メールや、秋田県「クマダス」・岩手県「Bears」など県の出没情報サービスで最新の目撃情報を確認。
        </li>
        <li>
          <strong>くまウォッチの<Link href="/">出没マップ</Link>確認</strong>:
          直近の目撃地点を入山前にチェック。
        </li>
        <li>
          <strong>クマよけスプレーの携行</strong>:
          東北の山で活動する人は、腰のホルスターなどすぐ取り出せる位置に携行。
          <Link href="/articles/bear-spray">使い方ガイド</Link>。
        </li>
        <li>
          <strong>山菜・きのこ採りは複数人で、明け方・夕方を避ける</strong>:
          鈴やラジオなど音の鳴る物を常に鳴らす。特に秋田・岩手・山形では単独行を避ける。
          ただし秋田県の調査では被害はあらゆる時間帯で起きており、時間帯だけで安心はできません。
        </li>
        <li>
          <strong>果樹園・農作業は電気柵 + 匂い管理</strong>:
          <Link href="/articles/electric-fence">電気柵の張り方</Link>と
          <Link href="/articles/home-protection">餌場を作らない管理</Link>。
        </li>
      </ul>

      <h2 id="faq" className="!mt-12">よくある質問</h2>
      <ArticleFaq
        items={[
          {
            q: "東北で特に注意が必要な県はある?",
            a: (
              <>
                年によって変わります。人身被害が当時の過去最多となった 2023 年度は秋田県 (70 人)、次いで岩手県 (49 人) が多くなりました。
                ただし木の実の豊凶でどの県も大量出没しうるため、
                どの県でも警戒は必要です。
              </>
            ),
            aText:
              "年によって変わります。2023年度は秋田県 (70人)、次いで岩手県 (49人) が多くなりました。ただし木の実の豊凶でどの県も大量出没しうるため、どの県でも警戒は必要です。",
          },
          {
            q: "東北のクマはツキノワグマだけ? ヒグマもいる?",
            a: (
              <>
                東北 6 県にいるのはツキノワグマのみで、ヒグマはいません。
                ヒグマの生息域は北海道のみで、ツキノワグマは本州と四国の一部に生息しています。
                生態と対処の違いは
                <Link href="/articles/species-difference">ツキノワグマとヒグマの違い</Link>を参照。
              </>
            ),
            aText:
              "東北 6 県にいるのはツキノワグマのみで、ヒグマはいません。ヒグマは北海道のみに生息します。",
          },
          {
            q: "観光で東北の登山に行くが、特別な準備は必要?",
            a: (
              <>
                クマよけスプレー (航空機での輸送は危険物として制限されるため、航空会社に確認するか現地で用意)、鈴 + ホイッスル、
                複数人での行動を基本に。秋の紅葉登山は、クマが冬眠前に食いだめをする時期 (飽食期) と重なるので
                とくに警戒度を上げてください
                (<Link href="/articles/autumn">秋のクマ対策</Link>)。
              </>
            ),
            aText:
              "クマよけスプレー (航空機での輸送は危険物として制限されるため、航空会社に確認するか現地で用意)、鈴とホイッスル、複数人での行動を基本に。秋の紅葉登山はクマが冬眠前に食いだめをする時期と重なるので警戒度を上げてください。",
          },
          {
            q: "市街地でクマを見かけたらどこに連絡?",
            a: (
              <>
                まず建物の中など安全な場所に移り、市町村か警察に連絡してください。
                人身被害が起きたときや、クマが近くにいて危険が差し迫っているときは 110 番を。
                くまウォッチの<Link href="/submit">投稿フォーム</Link>でも記録共有が可能で、
                地域全体の情報源として役立ちます。
              </>
            ),
            aText:
              "まず建物の中など安全な場所に移り、市町村か警察に連絡してください。人身被害が起きたときや、クマが近くにいて危険が差し迫っているときは 110 番を。くまウォッチの投稿フォームでも共有可能です。",
          },
        ]}
      />

      <p className="text-sm text-stone-500">2026 年 10 月 30 日 改訂：内容を出典と照らし合わせ、事実と異なっていた記述を修正しました。</p>
      <p className="text-sm text-stone-500">2026 年 12 月 3 日 改訂：各県の管理計画や人身被害資料と照らし合わせ、福島県の生息域や山形県の果樹被害、九州のクマの記述、通報先などの誤りを直し、裏付けの取れない表現を改めました。</p>
    </ArticleShell>
  );
}
