import type { Metadata } from "next";
import Link from "next/link";
import ArticleShell from "@/components/ArticleShell";
import { KeyPoints } from "@/components/ArticleCards";
import ArticleToc from "@/components/ArticleToc";
import ArticleFaq from "@/components/ArticleFaq";
import { getArticle } from "@/lib/articles-meta";

const meta = getArticle("fishing")!;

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
        <strong>結論</strong>: 渓流釣りはクマと遭遇しやすい条件が重なる活動です。<strong>沢音で鈴の音が消え</strong>、視界が悪く、クマも沢を利用するため。
        ホイッスル・複数人での行動・餌の匂い管理を徹底し、ベテラン釣り師でも油断は禁物です。
      </p>

      <KeyPoints
        label="3行でわかる"
        items={[
          <>
            渓流釣りは遭遇しやすい。<strong>沢音で鈴が消え、視界が悪く、クマも沢を使う</strong>ため。
          </>,
          <>
            <strong>ホイッスル・複数人での行動・餌の匂い管理</strong>を徹底する。
          </>,
          <>
            ベテランでも油断は禁物。<strong>沢では鈴だけに頼らない</strong>。
          </>,
        ]}
      />

      <ArticleToc
        items={[
          { id: "why-risky", title: "なぜ渓流釣りはクマと遭いやすいか" },
          { id: "season", title: "シーズンごとのリスク" },
          { id: "gear", title: "釣り人のクマ対策装備" },
          { id: "behavior", title: "立ち回り — 沢での行動" },
          { id: "fish-smell", title: "釣った魚と餌の匂い管理" },
          { id: "encounter", title: "沢でクマに遭遇したら" },
          { id: "faq", title: "よくある質問" },
        ]}
      />

      <h2 id="why-risky">なぜ渓流釣りはクマと遭いやすいか</h2>
      <p>
        環境省のマニュアルでも、クマ類による人身被害の多くは渓流釣りなどの屋外活動中の突発的な遭遇で起きているとされています。渓流釣りで遭遇しやすい主な理由は:
      </p>
      <ul>
        <li><strong>沢音が大きい</strong>: 鈴・ホイッスル・足音が遠くまで届きにくい</li>
        <li><strong>視界が悪い</strong>: 渓谷地形は曲がりが多く、先が見通せない場所が多い</li>
        <li><strong>クマも沢を利用</strong>: 水を飲む・涼む・沢沿いで餌を探す</li>
        <li><strong>釣り人は集中状態</strong>: フライ・ルアーに集中して周囲への注意が落ちる</li>
        <li><strong>ウェーダー・釣り装備で動きが鈍い</strong>: 即時の離脱が難しい</li>
        <li><strong>単独行が多い</strong>: 1 人で入渓する釣り人も少なくない</li>
      </ul>

      <h2 id="season">シーズンごとのリスク</h2>
      <p>
        渓流釣りシーズンとクマの活動期は重なります。
      </p>
      <ul>
        <li>
          <strong>3〜4 月 (解禁期)</strong>:
          冬眠明けのクマ・残雪期、子連れ母グマ。<Link href="/articles/spring">春のクマ対策</Link>
        </li>
        <li>
          <strong>5〜6 月</strong>:
          山菜採りシーズンと重なり、藪に入る人も増える
        </li>
        <li>
          <strong>7〜8 月 (盛期)</strong>:
          暑い時期はクマも沢筋で水を飲んだり涼んだりすることがある。<Link href="/articles/summer">夏のクマ対策</Link>
        </li>
        <li>
          <strong>9 月 (禁漁前)</strong>:
          冬眠に備えて食べる量が増えていく時期。ヤマブドウやクリなど秋の実りを探して動くクマに注意
        </li>
      </ul>

      <h2 id="gear">釣り人のクマ対策装備</h2>
      <ul>
        <li><strong>ホイッスル</strong>: 鈴の音が沢音で消えやすい場所での補助に。こまめに鳴らす</li>
        <li><strong>クマよけスプレー</strong>: ベスト・ベルトに固定 (<Link href="/articles/bear-spray">使い方</Link>)</li>
        <li><strong>音の大きいクマ鈴</strong>: 立ち止まると鳴らない点に注意</li>
        <li><strong>携帯電話 + 防水ケース</strong>: 通報用</li>
        <li><strong>応急処置キット</strong>: ベストのポケットに小型版を (<Link href="/articles/first-aid">応急処置</Link>)</li>
        <li><strong>ヘッドライト</strong>: 夕方の納竿時に必須</li>
        <li><strong>魚を持ち帰るなら密閉できるクーラーボックス</strong>: 匂い漏れ防止</li>
      </ul>

      <h2 id="behavior">立ち回り — 沢での行動</h2>
      <ul>
        <li><strong>定期的に大声で歌う・話す・口笛を吹く</strong>: 集中していると忘れがち</li>
        <li><strong>カーブや岩陰の手前で立ち止まり、声やホイッスルで知らせて安全を確認</strong>: 死角がある</li>
        <li><strong>沢を遡るときは時々後ろも振り返る</strong>: 真後ろからクマが来るケースもある</li>
        <li><strong>見通しの悪い淵・滝壺まわりで長く休まない</strong>: 沢音で周囲の物音に気づきにくい</li>
        <li><strong>新しい足跡・糞 (<Link href="/articles/bear-tracks">痕跡の読み方</Link>) を見たら撤退判断</strong></li>
        <li><strong>夕方早めに納竿</strong>: 暗くなる前に車道へ</li>
      </ul>

      <h2 id="fish-smell">釣った魚と餌の匂い管理</h2>
      <p>
        魚の血・内臓など強い匂いを放つものは、クマを引き寄せるおそれがあります。
      </p>
      <ul>
        <li><strong>釣った魚は即時に密閉</strong>: チャック付きの密閉袋に入れてからクーラーボックスへ (二重)</li>
        <li><strong>魚を捌く場所は釣り場から離す</strong>: 帰宅後または管理棟で処理</li>
        <li><strong>内臓を沢に流さない</strong>: 匂いの拡散源</li>
        <li><strong>餌 (ミミズ・イクラ・サンマ等) も密閉</strong>: ザックの中で漏れないように</li>
        <li><strong>釣行後の手・装備を洗う</strong>: 帰路の車内に魚の匂いが残らないように</li>
      </ul>

      <h2 id="encounter">沢でクマに遭遇したら</h2>
      <p>
        沢の中で遭遇した場合の対処:
      </p>
      <ul>
        <li>走らない・背を向けない。クマを見ながら、来た道をゆっくり戻るように離れる</li>
        <li>ウェーダーで動きが鈍いことを意識して、転倒しない速度で</li>
        <li>魚がかかっていたら糸を切って釣りをやめる。釣った魚やビクを置いて逃げない (クマに魚を取らせると、人や釣り場に食べ物があると学習させてしまう)</li>
        <li>クマよけスプレーは遠くからでは届かない。クマが 5〜10m ほどまで迫ってから、顔 (目と鼻) に向けて噴射する</li>
        <li>至近距離で攻撃が避けられなければ、両腕で顔面や頭部を覆い、直ちにうつ伏せになる</li>
      </ul>
      <p>
        基本の遭遇対処は <Link href="/articles/encounter">クマに遭遇したらどうする</Link> を参照してください。
      </p>

      <h2 id="faq" className="!mt-12">よくある質問</h2>
      <ArticleFaq
        items={[
          {
            q: "沢音が大きいので鈴は意味ない?",
            a: (
              <>
                沢から離れたところでは効果がありますが、本流横では沢の音で鈴の音がかき消されます。沢沿いでは声やホイッスルも組み合わせ、見通しの悪い場所の手前では立ち止まって安全を確認するのが現実的です。
              </>
            ),
            aText:
              "沢から離れたところでは効果がありますが、本流横では沢の音で鈴の音がかき消されます。沢沿いでは声やホイッスルも組み合わせ、見通しの悪い場所の手前では立ち止まって安全を確認するのが現実的です。",
          },
          {
            q: "クマよけスプレーをウェーダーで携行する場所は?",
            a: (
              <>
                フィッシングベストの胸ポケットか、ウェーダーのベルトに固定するとよいでしょう。沢に落とす可能性があるのでカラビナで脱落防止を。素早く取り出せる位置が最優先です。
              </>
            ),
            aText:
              "フィッシングベストの胸ポケットか、ウェーダーのベルトに固定するとよいでしょう。沢に落とす可能性があるのでカラビナで脱落防止を。素早く取り出せる位置が最優先です。",
          },
          {
            q: "釣った魚を持ち帰るのは諦めるべき?",
            a: (
              <>
                諦める必要はありませんが、密閉と匂い管理を徹底してください。クーラーボックス + 内側の密閉袋で二重にすれば、車に積む段階でも匂いが広がりにくくなります。車内に長く置きっぱなしにしないことも大切です。
              </>
            ),
            aText:
              "諦める必要はありませんが、密閉と匂い管理を徹底してください。クーラーボックス + 内側の密閉袋で二重にすれば、車に積む段階でも匂いが広がりにくくなります。車内に長く置きっぱなしにしないことも大切です。",
          },
          {
            q: "渓流釣りは単独行を絶対避けるべき?",
            a: (
              <>
                単独行は遭遇時のリスクが大きく、可能なら複数人での行動が安全です。どうしても 1 人で行く場合は、行き先と帰宅予定時刻を必ず家族に伝え、定期的に GPS 位置共有アプリで状況を発信してください。
              </>
            ),
            aText:
              "単独行は遭遇時のリスクが大きく、可能なら複数人での行動が安全です。どうしても 1 人で行く場合は、行き先と帰宅予定時刻を必ず家族に伝え、GPS 位置共有アプリで状況を発信してください。",
          },
        ]}
      />

      <p className="text-sm text-stone-500">2026 年 10 月 30 日 改訂：内容を出典と照らし合わせ、事実と異なっていた記述を修正しました。</p>
      <p className="text-sm text-stone-500">2026 年 12 月 3 日 改訂：遭遇時の防御姿勢とクマ撃退スプレーの使い方を環境省のマニュアルに合わせ、裏付けのなかった言い切りを弱めました。</p>
      <p className="text-sm text-stone-500">2026 年 12 月 11 日 改訂：クマよけスプレーを使う距離の説明を、サイト内のスプレー・遭遇時の記事と同じ目安にそろえました。</p>
    </ArticleShell>
  );
}
