import type { Metadata } from "next";
import Link from "next/link";
import ArticleShell from "@/components/ArticleShell";
import { KeyPoints } from "@/components/ArticleCards";
import ArticleToc from "@/components/ArticleToc";
import ArticleFaq from "@/components/ArticleFaq";
import ArticleSummary from "@/components/ArticleSummary";
import { getArticle } from "@/lib/articles-meta";

const meta = getArticle("forest-work")!;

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
        <strong>結論</strong>: 林業・農業・狩猟など業務でクマと隣り合う人は、
        毎日のように山や山際に入るため、遭遇の機会が積み重なります。チェーンソー音・伐採地・果樹園作業など
        シーン別のリスクと、現場で使えるスプレー・無線連絡・複数人作業ルールで
        労災・人身事故を防ぐ枠組みを整理します。
      </p>

      <KeyPoints
        label="3行でわかる"
        items={[
          <>
            林業・農業・狩猟の業務従事者は<strong>毎日山や山際に入るため遭遇の機会が多い</strong>。
          </>,
          <>
            <strong>チェーンソー音・伐採跡地・果樹園作業</strong>などシーン別にリスクが異なる。
          </>,
          <>
            <strong>スプレー・無線連絡・複数人作業ルール</strong>で労災・人身事故を防ぐ。
          </>,
        ]}
      />

      <ArticleToc
        items={[
          { id: "scenes", title: "業務シーン別のリスク" },
          { id: "forestry", title: "林業 — チェーンソー音と伐採跡地" },
          { id: "farming", title: "農作業 — 果樹園・畑・養蜂" },
          { id: "hunting", title: "狩猟・捕獲 — クマに近づく作業" },
          { id: "gear", title: "現場装備の核" },
          { id: "safety", title: "安全管理ルール" },
          { id: "faq", title: "よくある質問" },
        ]}
      />

      <h2 id="scenes">業務シーン別のリスク</h2>
      <p>業務でクマと接する場面は、レジャーとは性質が違います。</p>
      <ul>
        <li>
          <strong>頻度が高い</strong>:
          毎日同じ山域に入るため、累積遭遇確率が大きい。
        </li>
        <li>
          <strong>機械音で周囲の物音が聞こえにくい</strong>:
          チェーンソー・トラクター・草刈機の音で、人間がクマの気配に気づきにくくなる。
        </li>
        <li>
          <strong>作業に集中するため周囲確認が落ちる</strong>:
          山菜採りと同じ「夢中の罠」が業務中も起きる。
        </li>
        <li>
          <strong>1 人作業になりやすい</strong>:
          林業・狩猟では単独で作業する場面もある。
        </li>
      </ul>

      <h2 id="forestry">林業 — チェーンソー音と伐採跡地</h2>
      <ul>
        <li>
          <strong>チェーンソー音を「人の存在を知らせる音」と過信しない</strong>:
          機械音が人の存在を知らせる効果ははっきりせず、自分の耳もふさがれる。
          作業を止めたときに近くのクマに気づく、ということも起こりうる。
        </li>
        <li>
          <strong>伐採跡地・再造林地は見通しが悪い</strong>:
          伐採後の跡地は草や若木が茂りやすく、クマがいても気づきにくい。
          下刈りなど再造林作業では、見通しの悪い場所の手前で立ち止まって安全を確認する。
        </li>
        <li>
          <strong>休憩中の食料管理</strong>:
          弁当などの食品はにおいが漏れないよう、蓋付きの丈夫な容器などで管理を徹底する。
          混合油などの燃料もクマを引き寄せるとされるので、給油場所・保管場所の周囲にも注意。
        </li>
        <li>
          <strong>作業班の連携</strong>:
          班長へのクマ目撃情報の共有を必須に。1 件目の目撃で全班員に無線連絡。
        </li>
        <li>
          <strong>冬〜春は巣穴に注意</strong>:
          林業の現場では冬から春にかけて巣穴 (冬眠穴) 付近での被害が起きている。
          倒木の根元や樹洞、岩穴など巣穴になりそうな場所には不用意に近づかない。
        </li>
      </ul>

      <h2 id="farming">農作業 — 果樹園・畑・養蜂</h2>
      <ul>
        <li>
          <strong>果樹園</strong>:
          カキやクリなどの果実はクマが好んで食べ、本州ではクマによる農作物被害のうち果樹が最も多い。
          落果を放置しないこと + 果樹園を電気柵で囲うことが基本
          (<Link href="/articles/electric-fence">電気柵の張り方</Link>)。
        </li>
        <li>
          <strong>トウモロコシ畑</strong>:
          トウモロコシはクマの好物で、収穫期に食害を受けやすい。背が高くて見通しが悪く、
          畑の中にクマが潜んでいることもあるため、単独入畑は避ける。
        </li>
        <li>
          <strong>養蜂</strong>:
          ハチミツや蜂の子はクマの好物で、巣箱が集まる養蜂場はクマにとって効率のよい餌場になる。
          巣箱を電気柵で囲うのが基本。
        </li>
        <li>
          <strong>家畜飼料・コンポスト</strong>:
          牛・鶏の飼料、コンポストの匂いも誘引。飼料は屋内 (クマが入れない場所) で保管し、
          コンポストには肉・魚・果物などにおいの強いものを入れない。
        </li>
      </ul>

      <h2 id="hunting">狩猟・捕獲 — クマに近づく作業</h2>
      <ul>
        <li>
          <strong>捕獲・駆除従事者の人身事故</strong>:
          クマの捕獲や出没対応の最中の人身被害が起きているほか、
          わなの見回り中に、ほかの獣のわなにかかったクマ (錯誤捕獲) に襲われる事故もある。
          過去の事故事例は<Link href="/articles/historic-incidents">過去の重大事故</Link>も参照。
        </li>
        <li>
          <strong>無線通信の徹底</strong>:
          班員位置・発砲予告・捕獲確認を必ず無線で。スマホ電波だけに頼らない。
        </li>
        <li>
          <strong>複数人での追跡 (止め刺し)</strong>:
          手負い個体への接近は単独で絶対に行わない。
        </li>
        <li>
          <strong>法的枠組み</strong>:
          詳細は<Link href="/articles/bear-laws">クマと法律</Link>。
        </li>
      </ul>

      <h2 id="gear">現場装備の核</h2>
      <ul>
        <li>
          <strong>クマよけスプレー (常時携行)</strong>:
          作業着の腰ポケットかチェストハーネス。
          作業中も抜ける位置に。
        </li>
        <li>
          <strong>ホイッスル + 業務無線</strong>:
          無線で班員と即時連絡。
        </li>
        <li>
          <strong>明るい色の作業着</strong>:
          ハンターからの誤射防止 + 視認性。
        </li>
        <li>
          <strong>ヘルメット + 反射バンド</strong>:
          薄暗い時間帯の安全。
          <Link href="/articles/night-gear">夜間装備</Link>。
        </li>
        <li>
          <strong>スマートウォッチ通知</strong>:
          自治体の防災メールを腕時計で受信。
        </li>
      </ul>

      <h2 id="safety">安全管理ルール</h2>
      <p>業務単位で適用するルール例:</p>
      <ol>
        <li>
          <strong>朝礼で当日の出没情報を共有</strong>:
          市町村の防災メール・前日の他班報告を全員に。
        </li>
        <li>
          <strong>1 人作業の禁止</strong>:
          少なくとも見える距離・無線通信距離内に他班員を配置。
        </li>
        <li>
          <strong>クマ目撃の即時報告</strong>:
          軽微でも班長・事務所へ。記録を残す。
        </li>
        <li>
          <strong>作業中断と退避基準</strong>:
          近くでクマを目撃したら作業を中断し、走らずに落ち着いて距離をとって全員退避。
          退避する距離の目安は事業所であらかじめ決めておく。
        </li>
        <li>
          <strong>危険個体の駆除依頼</strong>:
          市町村の鳥獣担当に連絡し、対応 (捕獲など) は市町村の判断に従う。事務所と現場で連携。
        </li>
        <li>
          <strong>事故時の応急処置と通報訓練</strong>:
          年 1 回は<Link href="/articles/first-aid">応急処置</Link>のシミュレーションを。
        </li>
      </ol>

      <h2 id="faq" className="!mt-12">よくある質問</h2>
      <ArticleFaq
        items={[
          {
            q: "個人でクマよけスプレーを職場に持ち込んでいい?",
            a: (
              <>
                クマの出る現場で使うという正当な業務目的があれば携行できます。職場規則で持ち込みを規制している場合は事前承認を。
                人には絶対に向けないこと。業務と関係のない場所 (街中など) で理由なく持ち歩くと、軽犯罪法に触れるおそれがあります。
                事業所の安全装備として購入するところもあります。
              </>
            ),
            aText:
              "正当な業務目的があれば携行できます。職場規則で規制があれば事前承認を。人には絶対に向けず、業務と関係なく街中で持ち歩くと軽犯罪法に触れるおそれがあります。",
          },
          {
            q: "業務中の遭遇は労災になる?",
            a: (
              <>
                雇われて働く人の業務中や通勤中の被災は、労災保険の対象になりえます (最終的な判断は労働基準監督署)。
                自営の農家などは、労災保険に特別加入していれば対象になりえます。
                就業前に労災手続き・事業所の対応フローを確認しておいてください。
              </>
            ),
            aText:
              "雇われて働く人の業務中や通勤中の被災は労災保険の対象になりえます (判断は労働基準監督署)。自営の農家などは特別加入していれば対象になりえます。就業前に労災手続きと事業所の対応フローを確認しておいてください。",
          },
          {
            q: "果樹園の落果はどこまで早く片付ければ?",
            a: (
              <>
                落果は放置しないのが基本で、出没情報のあったエリアでは「同日中」が目安。クマが人の生活圏に来るのは明け方や夕方が多いとされるので、夕方の作業終わりまでに
                落果を片付けておくと、餌場として覚えられにくくなります。果樹園は電気柵で周囲を囲うのが有効です
                (<Link href="/articles/electric-fence">電気柵の張り方</Link>)。
              </>
            ),
            aText:
              "落果は放置しないのが基本で、出没情報のあったエリアでは同日中が目安。夕方の作業終わりまでに落果を片付けておくと、餌場として覚えられにくくなります。果樹園は電気柵で周囲を囲うのが有効です。",
          },
        ]}
      />

      <ArticleSummary
        points={[
          "業務でのクマ遭遇は累積頻度が高く、機械音と作業集中で警戒が薄れる構造。",
          "林業はチェーンソー音と見通しの悪い伐採跡地、農業は落果と養蜂、狩猟・捕獲はクマへの接近が主なリスク。",
          "装備の核はスプレー腰携行 + 業務無線 + 蛍光色作業着。",
          "1 人作業を避け、目撃情報の即時共有を朝礼ルールに組み込む。",
          "労災手続き・応急処置訓練を就業前に確認しておく。",
        ]}
        footer="業務でクマと隣り合う人は装備と運用ルールで事故を予防できます。事業所単位での仕組みづくりが鍵です。"
      />

      <p className="text-sm text-stone-500">2026 年 10 月 30 日 改訂：内容を出典と照らし合わせ、事実と異なっていた記述を修正しました。</p>
      <p className="text-sm text-stone-500">2026 年 12 月 3 日 改訂：環境省・林野庁・県の資料で確認できなかった事例や距離の数字を削り、果樹・養蜂・捕獲作業の説明を公的資料に合わせて直しました。労災保険の対象についても補足しました。</p>
    </ArticleShell>
  );
}
