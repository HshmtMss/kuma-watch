import type { Metadata } from "next";
import Link from "next/link";
import ArticleShell from "@/components/ArticleShell";
import { KeyPoints } from "@/components/ArticleCards";
import ArticleToc from "@/components/ArticleToc";
import ArticleFaq from "@/components/ArticleFaq";
import ArticleSummary from "@/components/ArticleSummary";
import { getArticle } from "@/lib/articles-meta";

const meta = getArticle("bear-myths")!;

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
        <strong>結論</strong>: 「唐辛子で撃退」「人の髪の毛で寄せつけない」「牛糞で結界を作る」など、
        日本各地に伝わるクマよけ俗信の多くは、<strong>効果を確かめた科学的根拠が見当たらない</strong>ものです。本当に効くのは「<strong>食料を残さない・複数人で動く・スプレー</strong>」など、
        別記事で詳述している基本対策です。
      </p>

      <KeyPoints
        label="3行でわかる"
        items={[
          <>
            <strong>「唐辛子」「髪の毛」「牛糞で結界」</strong>など俗信の多くは、効果を確かめた根拠が見当たらない。
          </>,
          <>
            俗信に頼って基本対策をおろそかにするのは<strong>禁物</strong>。
          </>,
          <>
            本当に効くのは<strong>「食料を残さない・複数人で動く・スプレー」</strong>の基本対策。
          </>,
        ]}
      />

      <ArticleToc
        items={[
          { id: "why-myths", title: "なぜ俗信が広まるのか" },
          { id: "chili", title: "唐辛子・カプサイシンスプレー" },
          { id: "hair", title: "人間の髪の毛・体臭" },
          { id: "cow-dung", title: "牛糞・線香・薫煙" },
          { id: "radio-rumor", title: "ラジオ・大音量音楽" },
          { id: "what-works", title: "本当に効く基本対策" },
          { id: "faq", title: "よくある質問" },
        ]}
      />

      <h2 id="why-myths">なぜ俗信が広まるのか</h2>
      <p>
        山村文化の中でクマよけは生活知として伝承されてきました。ただし、出所のはっきりしない対策法を信じて
        基本的な対策をおろそかにすると、誤った安心感につながります。
      </p>
      <ul>
        <li>「やってみたら出会わなかった」= 効果があったとは限らない (元々遭遇率が低い)</li>
        <li>地域・季節・個体差で結果がブレる</li>
        <li>効果をきちんと確かめた研究が見当たらないものが多い</li>
      </ul>

      <h2 id="chili">唐辛子・カプサイシンスプレー</h2>
      <p>
        「唐辛子の粉を撒いて結界を作る」「乾燥唐辛子をぶら下げる」は、効果を確かめた研究が見当たらず<strong>頼れる対策ではありません</strong>。
        一方、カプサイシンを噴射する<strong>クマよけスプレー (撃退スプレー) は別物で、環境省のマニュアルでも携帯が推奨されています</strong>。
      </p>
      <ul>
        <li>
          <strong>撒く / 吊るす</strong>: クマを遠ざける効果を示した研究は見当たらない。
        </li>
        <li>
          <strong>カプサイシン噴霧スプレー</strong>:
          クマに向けて噴射することで攻撃を回避できる可能性が高くなる (<Link href="/articles/bear-spray">クマよけスプレーの使い方</Link>)。
        </li>
      </ul>

      <h2 id="hair">人間の髪の毛・体臭</h2>
      <p>
        「人間の髪の毛を吊るしておけばクマが近づかない」も、効果を確かめた<strong>科学的根拠は見当たりません</strong>。
      </p>
      <ul>
        <li>髪の毛の匂いは時間が経つと薄れる</li>
        <li>人に慣れた個体は、人の気配があっても避けるとは限らない</li>
        <li>使い古した衣類も同様で、頼れる対策ではない</li>
      </ul>

      <h2 id="cow-dung">牛糞・線香・薫煙</h2>
      <p>
        「牛糞を畑の縁に塗る」「線香で結界を作る」も、効果を確かめた研究は見当たらず、<strong>頼れる対策ではありません</strong>。
      </p>
      <ul>
        <li>
          <strong>牛糞</strong>:
          クマを遠ざける効果を示した根拠は見当たらない。
        </li>
        <li>
          <strong>線香・薫煙</strong>:
          クマを遠ざける効果は確かめられていない。
        </li>
        <li>
          <strong>木酢液などの匂い</strong>:
          クマへの効果は確かめられておらず、使うとしても補助にとどめる。
        </li>
      </ul>

      <h2 id="radio-rumor">ラジオ・大音量音楽</h2>
      <p>
        ラジオなどの音で人の存在を知らせることは、環境省のマニュアルでも勧められています。ただし以下の注意点。
      </p>
      <ul>
        <li>
          <strong>過信しない</strong>:
          渓流沿いでは沢の音で音がかき消されることもあり、音だけで遭遇を防げるわけではない。常に周囲に気を配る。
        </li>
        <li>
          <strong>過度な音量は他人の迷惑</strong>:
          登山道・キャンプ場では他の利用者への配慮も必要。
        </li>
      </ul>

      <h2 id="what-works">本当に効く基本対策</h2>
      <p>俗信に頼るより、環境省のマニュアルなど公的な指針が勧める以下を優先してください。</p>
      <ul>
        <li>
          <strong>食料・匂い物質の管理</strong>:
          残飯などは必ず持ち帰り、食べ物はにおいが漏れない容器で管理して、クマを引き寄せない
          (<Link href="/articles/bear-canister">フードコンテナ・フードハング</Link>)。
        </li>
        <li>
          <strong>複数人での行動</strong>:
          単独での入山は避ける。人数が多いほど音や匂いで早く気づかれやすい。
        </li>
        <li>
          <strong>クマよけスプレー</strong>:
          アラスカでの約 20 年分の使用事例の調査 (Smith ほか 2008) では、ヒグマに使った場面の約 92%、アメリカクロクマでは約 90% で、攻撃や食べ物あさりなどの行動を止めた
          (<Link href="/articles/bear-spray">クマよけスプレーの使い方</Link>)。
        </li>
        <li>
          <strong>電気柵</strong>:
          木登りが得意なクマには金網柵より電気柵が有効とされる
          (<Link href="/articles/electric-fence">電気柵の張り方</Link>)。
        </li>
        <li>
          <strong>痕跡を読む技術</strong>:
          新しい糞や足跡を見つけたら引き返す
          (<Link href="/articles/bear-tracks">足跡・糞・食痕の見分け方</Link>)。
        </li>
      </ul>

      <h2 id="faq" className="!mt-12">よくある質問</h2>
      <ArticleFaq
        items={[
          {
            q: "おじいちゃんが「煙草の煙でクマは寄ってこない」と言っていた",
            a: (
              <>
                煙草の煙でクマが寄ってこなくなるという効果を確かめた研究は見当たりません。頼れる対策ではないため、
                音で存在を知らせる・単独で行動しない・スプレーを携帯するといった基本対策を優先してください。
              </>
            ),
            aText:
              "煙草の煙でクマが寄ってこなくなるという効果を確かめた研究は見当たりません。音で存在を知らせる・単独で行動しない・スプレーを携帯するといった基本対策を優先してください。",
          },
          {
            q: "ぬいぐるみのクマを置いておくと寄ってこないと聞いた",
            a: (
              <>
                効果を確かめた研究はなく、撃退効果は期待できません。庭・畑にぬいぐるみを置く時間とコストを、
                電気柵・匂い管理に回した方が効果的です。
              </>
            ),
            aText:
              "効果を確かめた研究はなく撃退効果は期待できません。同じコストを電気柵や匂い管理に回した方が効果的です。",
          },
          {
            q: "結局、SNSで見かけるクマよけ術はどう判断すれば?",
            a: (
              <>
                判断基準は (1) 北米の専門機関 (NPS、IGBC等) や日本の研究 (森林総研等) が支持しているか、
                (2) なぜ効くのか機序が説明できるか、(3) 失敗時にデメリットがないか、の 3 つ。
                どれかが欠けるならその対策は補助以下に位置付けてください。
              </>
            ),
            aText:
              "判断基準は専門機関が支持するか・機序が説明できるか・失敗時にデメリットがないか、の 3 つ。どれかが欠ける対策は補助以下に位置付けてください。",
          },
        ]}
      />

      <p className="text-sm text-stone-500">2026 年 12 月 3 日 改訂：出典で確かめられなかった数字や効果の断定を削り、環境省のマニュアルなど公的な指針に沿った内容に改めました。</p>
      <p className="text-sm text-stone-500">2026 年 12 月 11 日 改訂：クマよけスプレーの効果の数字を、原論文どおりクマの種類ごとの値に改めました。</p>

      <ArticleSummary
        points={[
          "唐辛子を撒く・髪の毛を吊るすなどの俗信は、効果を確かめた根拠が見当たらない。",
          "ただしカプサイシンを噴射するクマよけスプレーは別物で、公的な指針でも携帯が推奨されている。",
          "牛糞・線香なども効果は確かめられておらず、頼れる対策ではない。",
          "ラジオは人の存在を知らせる補助になるが、過信は禁物。",
          "本当に効くのは食料管理・複数人行動・スプレー・電気柵・痕跡を読む技術。",
        ]}
        footer="俗信より、公的な指針が勧める基本対策を優先してください。"
      />
    </ArticleShell>
  );
}
