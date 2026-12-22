import type { Metadata } from "next";
import Link from "next/link";
import ArticleShell from "@/components/ArticleShell";
import { KeyPoints } from "@/components/ArticleCards";
import ArticleToc from "@/components/ArticleToc";
import ArticleFaq from "@/components/ArticleFaq";
import { getArticle } from "@/lib/articles-meta";

const meta = getArticle("camping")!;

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
      <p className="lead">
        <strong>結論</strong>: キャンプ場でのクマ遭遇は、<strong>食料の匂い管理</strong>と<strong>夜間の警戒</strong>で大きく減らせます。
        テント内に食料を持ち込まない、BBQ の油を持ち帰る、就寝時はヘッドライトを枕元に。
        基本ルールを守ることが、事故を防ぐいちばんの近道です。
      </p>

      <KeyPoints
        label="3行でわかる"
        items={[
          <>
            キャンプ場の遭遇は<strong>食料の匂い管理と夜間の警戒</strong>で大きく減らせる。
          </>,
          <>
            <strong>テント内に食料を持ち込まない</strong>・BBQの油は持ち帰る・就寝時はライトを枕元に。
          </>,
          <>
            目撃したら食料を片づけ、<strong>静かに管理者へ連絡</strong>する。
          </>,
        ]}
      />

      <ArticleToc
        items={[
          { id: "site", title: "キャンプ場選び" },
          { id: "tent", title: "テント設営の場所" },
          { id: "food", title: "食料の保管方法" },
          { id: "bbq", title: "BBQ・焚き火の注意" },
          { id: "night", title: "夜間の対応" },
          { id: "wake", title: "目撃時の対処" },
          { id: "faq", title: "よくある質問" },
        ]}
      />

      <h2 id="site">キャンプ場選び</h2>
      <p>
        キャンプ予約の段階で、出発地のクマ出没情報を確認しておくと安心です。
      </p>
      <ul>
        <li>くまウォッチの <Link href="/">トップマップ</Link> や 該当エリアの市町村ページで過去 90 日の目撃を確認</li>
        <li>キャンプ場公式サイトの「クマ対策」ページや注意喚起をチェック</li>
        <li>過去にクマ出没があった場合の電気柵・クマ対策設備の有無</li>
        <li>夜間照明・センサーライトの整備状況</li>
        <li>車を近くに停められるか、管理棟など緊急時の避難先が近いか</li>
        <li>近隣の自治体公式情報も併せて確認</li>
      </ul>

      <h2 id="tent">テント設営の場所</h2>
      <p>
        テントを張る位置選びで、クマ遭遇リスクは大きく変わります。
      </p>
      <ul>
        <li><strong>整地された区画内</strong>: 場外・林の縁は避ける</li>
        <li><strong>調理場所から離す</strong>: 食料の匂いがテントに残るのを防ぐ。環境省のマニュアルは、調理場所と寝る場所を 60m 以上、できれば 100m 離すことを目安にしている</li>
        <li><strong>水場・沢から離す</strong>: 沢沿いはクマが人の立てる音に気付きにくい</li>
        <li><strong>果樹のある場所は避ける</strong>: 落果がクマを誘引</li>
        <li><strong>夜間に明るい場所</strong>: トイレ・管理棟近くだと警戒できる</li>
      </ul>

      <h2 id="food">食料の保管方法</h2>
      <p>
        キャンプでのクマ対策で、最も重要なのが食料の保管です。
      </p>
      <ul>
        <li>
          <strong>テント内に食料を絶対持ち込まない</strong>:
          チョコ・お菓子・ドリンクの空き缶も NG。匂いで誘引される
        </li>
        <li>
          <strong>車のトランクに保管</strong>:
          オートキャンプならこれが最も手軽。密閉して、窓は閉める
        </li>
        <li>
          <strong>ベアキャニスター (耐久食料容器)</strong>:
          米国の一部の国立公園では使用が義務。日本でも入手でき、北海道ではフードコンテナを貸し出す施設もある
        </li>
        <li>
          <strong>ベアハング</strong>:
          食料をできるだけ高く、幹や周りの枝から離して木に吊るす。米国の国立公園では「地上約 3m 以上・幹から約 1.2m 以上」などの基準がある (バックパックキャンプ向け。詳しくは <Link href="/articles/bear-canister">フードコンテナとフードハング</Link>)
        </li>
        <li>
          <strong>匂いのするものは全部まとめて保管</strong>:
          食料・調味料だけでなく、歯磨き粉・日焼け止めなども対象
        </li>
      </ul>

      <h2 id="bbq">BBQ・焚き火の注意</h2>
      <p>
        BBQ や焚き火後の処理は、クマを「次の日もここに来よう」と思わせる引き金になります。
      </p>
      <ul>
        <li>食材の屑・脂・骨は完全にゴミ袋に密閉</li>
        <li>焼き網・鉄板は使用後すぐに洗う (匂い残しを防ぐ)</li>
        <li>洗った水は炊事場の専用排水へ。土に流さない</li>
        <li>焚き火の灰は完全に水で消す + 持ち帰り or 灰捨て場へ</li>
        <li>ゴミ袋は車内 or 専用ゴミステーション (野外に置かない)</li>
      </ul>

      <h2 id="night">夜間の対応</h2>
      <p>
        クマは主に昼に活動し、明け方と夕方に特に活発になりますが、夜に動く個体もいます。暗くなってからも油断しないでください。
      </p>
      <ul>
        <li>就寝時はヘッドライトを枕元に置く (即取り出せる)</li>
        <li>クマよけスプレーをテント入り口の足元に (詳細は <Link href="/articles/bear-spray">クマよけスプレー</Link>)</li>
        <li>夜間にトイレに行く場合は複数人で・ライト点灯</li>
        <li>テントの周りに食料・残飯がないことを就寝前に再確認</li>
        <li>子供は中央に寝かせ、大人がテント入り口側</li>
      </ul>

      <h2 id="wake">目撃時の対処</h2>
      <p>
        テント内でクマの気配を感じた・周囲で目撃された場合:
      </p>
      <ul>
        <li>
          <strong>テント内で気配を感じた</strong>: テントから飛び出さない。ライトを点灯し、落ち着いた声で人がいることを知らせる
        </li>
        <li>
          <strong>テント外でクマを見た</strong>: 大きな声を出したり走ったりせず、クマを見ながらゆっくり離れ、管理棟などの建物や車の中に入ってクマが去るまで待つ。テントの布ではクマを防げない
        </li>
        <li>
          <strong>テントに入ってこようとする・テント内で襲われた</strong>: 捕食的な攻撃のおそれがある。米国立公園局 (NPS) の指針では、この場合は死んだふりはせず、スプレーや手元の物で顔や鼻を狙って反撃する (テント内でのスプレー噴射は自分も浴びる最終手段。<Link href="/articles/night-encounter">夜間の遭遇</Link>も参照)
        </li>
        <li>
          <strong>キャンプ場の管理棟へ即連絡</strong>: 危険が迫っていれば 110 番、自治体の鳥獣窓口にも
        </li>
      </ul>
      <p>
        遭遇後の距離別対処は <Link href="/articles/encounter">クマに遭遇したら</Link> も参照してください。
      </p>

      <h2 id="faq" className="!mt-12">よくある質問</h2>
      <ArticleFaq
        items={[
          {
            q: "テント内で寝るときにクマよけスプレーは必要?",
            a: (
              <>
                持っておくと安心です。ただしテント内噴射は密閉空間で自分も無事ではいられないので、最終手段。基本は食料管理でテントへの接近を防ぐのが最重要。
              </>
            ),
            aText:
              "持っておくと安心です。ただしテント内噴射は密閉空間で自分も無事ではいられないので、最終手段。基本は食料管理でテントへの接近を防ぐのが最重要。",
          },
          {
            q: "車中泊なら食料を車内に置いて大丈夫?",
            a: (
              <>
                車内なら基本 OK ですが、窓を開けて寝る場合は注意。匂いが漏れるとクマが車に来る可能性があり、北米ではクマが車に押し入って中の食べ物を狙う例が報告されています。窓は閉め、食料は密閉容器に入れてください。
              </>
            ),
            aText:
              "車内なら基本 OK ですが、窓を開けて寝る場合は注意。匂いが漏れるとクマが車に来る可能性があり、北米ではクマが車に押し入って中の食べ物を狙う例が報告されています。窓は閉め、食料は密閉容器に入れてください。",
          },
          {
            q: "ペットと一緒のキャンプは大丈夫?",
            a: (
              <>
                ペットフードは食料同様、匂い管理が必要です。屋外の餌皿に放置しない。ペットの吠え声がクマを刺激することもあるので、夜間はテント内で静かに過ごさせてください。
              </>
            ),
            aText:
              "ペットフードは食料同様、匂い管理が必要です。屋外の餌皿に放置しない。ペットの吠え声がクマを刺激することもあるので、夜間はテント内で静かに過ごさせてください。",
          },
          {
            q: "オートキャンプ場と無料キャンプ場、リスクは違う?",
            a: (
              <>
                管理者がいるキャンプ場では、ゴミの管理や食料の預かり、出没情報の案内など施設側の対策を受けられる場合があります。無料キャンプ場・河原での野営は対策が利用者個人任せになりがちです。経験が浅い場合は管理者のいるキャンプ場の利用を推奨します。
              </>
            ),
            aText:
              "管理者がいるキャンプ場では、ゴミの管理や食料の預かり、出没情報の案内など施設側の対策を受けられる場合があります。無料キャンプ場・河原での野営は対策が利用者個人任せになりがちです。経験が浅い場合は管理者のいるキャンプ場の利用を推奨します。",
          },
        ]}
      />

      <p className="text-sm text-stone-500">2026 年 10 月 30 日 改訂：内容を出典と照らし合わせ、事実と異なっていた記述を修正しました。</p>
      <p className="text-sm text-stone-500">2026 年 12 月 3 日 改訂：テントの外でクマを見たときの対処を、大声を出さずに建物や車へ避難する公的指針に沿った内容に改め、裏付けの取れない表現を弱めました。</p>
      <p className="text-sm text-stone-500">2026 年 12 月 11 日 改訂：フードハングの高さと調理場所からの距離を、米国立公園の基準と環境省のマニュアルに沿った数字に改めました。</p>
    </ArticleShell>
  );
}
