import Head from "next/head";
import Layout from "@/components/Layout";
import H2WithHash from "@/components/H2WithHash";
import StyledLink from "@/components/StyledLink";
import PrimaryButtonWithLink from "@/components/PrimaryButtonWithLink";
import {ChapterListFromHeaders} from "@/components/ChapterList";
import ChapterCard from "@/components/ChapterCard";
import DelaySetter from "@/components/DelaySetter";

const chapterHeaders = [
  {level: 2, link: "#hotwire-vs-nextjs", name: "HotwireとNext.jsを比較する"},
  {level: 2, link: "#page-transition", name: "ページ遷移"},
  {level: 2, link: "#tabbed-menu", name: "タブメニュー"},
  {level: 2, link: "#details-panel", name: "詳細パネル"},
  {level: 2, link: "#loading-animations", name: "ローディングアニメーション"},
  {level: 2, link: "#modal", name: "モーダルダイアログ"},
  {level: 2, link: "#popup", name: "ポップアップ"},
  {level: 2, link: "#live-search", name: "ライブ検索"},
  {level: 2, link: "#hierarchical-menus", name: "階層プルダウンメニュー"},
  {level: 2, link: "#turbo-streams", name: "複数箇所の更新（カート）"},
  {level: 2, link: "#security", name: "セキュリティ"},
  {level: 2, link: "#glossary", name: "用語集"},
  {level: 2, link: "#instructions", name: "サイトの使い方"},
]

export default function IndexPage() {
  return (
    <Layout hideTechLabel={true} hideTopButton={true} hideTitle={true} showDelaySetter={false}>
      <Head>
        <title>Hotwire for Frontend Developers</title>
        <meta
          name="description"
          content="React/Next.jsに詳しいフロントエンドエンジニア向けに、動くデモでHotwireとNext.jsを比較する入門サイトです。"
        />
      </Head>

      <section className="relative overflow-hidden bg-gradient-to-b from-orange-50/80 via-white to-white">
        <div className="mx-auto max-w-3xl px-6 pb-16 pt-20 text-center sm:px-8 sm:pb-20 sm:pt-28">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            Hotwire for Frontend Developers
          </h1>
          <p className="mt-5 text-xl font-medium text-gray-800 sm:text-2xl">
            フロントエンドエンジニアのためのHotwire入門
          </p>
          <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-gray-600 sm:text-lg">
            動くデモで、HotwireとReact/Next.jsのUIを並べて比較します。
          </p>
          <div className="mt-10">
            <PrimaryButtonWithLink href="/commentaries/page_transitions">
              最初の比較を読む
            </PrimaryButtonWithLink>
          </div>
        </div>
      </section>

      <div className="bg-white px-6 pb-24 sm:px-8 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <article className="mx-auto max-w-2xl">
            <H2WithHash id="hotwire-vs-nextjs">
              HotwireとNext.jsを比較する
            </H2WithHash>

            <p className="mt-6 text-lg leading-8 text-gray-600">
              React/Next.jsに詳しいフロントエンドエンジニア向けに、
              <strong>実際に動くコードとデモ</strong>で
              <strong>HotwireとReact/Next.jsを比較</strong>します。
              作り方だけでなく、仕組みと限界も見られるようにしています。
            </p>

            <ul className="mt-6 ml-4 space-y-3 text-lg leading-8 text-gray-600">
              <li>
                HotwireでもNext.jsと同等か、それ以上のUI/UXが実現できます。
                「Hotwireは簡単だがReactの方がUIが優れる」というのは、特殊な要件を除けば誤解です。
              </li>
              <li>
                Hotwireはバックエンド非依存です。Railsに限らず Laravel、Django、Go、Nodeでも動きます。
                本サイトのHotwire実装はNext.js API Routes上で動かしています。
              </li>
            </ul>

            <p className="mt-6 text-lg leading-8 text-gray-600">
              ソースは
              <StyledLink href="https://github.com/naofumi/hotwire_and_next">GitHub</StyledLink>
              で公開しています。
              <StyledLink href="https://zenn.dev/naofumik/articles/8849c2e8feecc0">Kamal + さくらのVPS</StyledLink>
              へのデプロイ手順も記事にまとめています。
            </p>

            <p className="mt-8 text-base text-gray-600">
              <StyledLink href="/about">Hotwireについてもっと詳しく</StyledLink>
            </p>

            <div className="mt-10">
              <div className="youtube-video-container mx-auto max-w-xl">
                <iframe
                  className="aspect-video"
                  width="560"
                  height="315"
                  src="https://www.youtube.com/embed/fzd8Xn18eFw?si=SNmev3E43NsgTYFl"
                  title="YouTube video player"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            </div>
          </article>

          <nav aria-label="目次" className="mx-auto mt-16 max-w-xl">
            <ChapterListFromHeaders headers={chapterHeaders}/>
          </nav>

          <section aria-label="各章" className="mt-20">
            <div className="grid gap-x-12 gap-y-4 sm:grid-cols-2">
              <ChapterCard
                id="page-transition"
                title="ページ遷移"
                techLabel="Turbo Drive"
                summary="動的コンテンツでは、一般にHotwireの方がページ遷移の体感が速くなります。"
                actionHref="/commentaries/page_transitions"
                actionLabel="解説を読む"
              />
              <ChapterCard
                id="tabbed-menu"
                title="タブメニュー"
                techLabel="Turbo Frames"
                summary="サーバから取得したデータで画面を部分更新する、もっとも基本的なパターンです。"
                actionHref="/commentaries/tabbed_menus"
                actionLabel="解説を読む"
              />
              <ChapterCard
                id="details-panel"
                title="詳細パネル"
                techLabel="Turbo Frames"
                summary="表の行から離れたパネルへ詳細を出す、メールアプリ型のUIです。"
                actionHref="/commentaries/details_panel"
                actionLabel="解説を読む"
              />
              <ChapterCard
                id="loading-animations"
                title="ローディングアニメーション"
                techLabel="Turbo Frames"
                summary="遅いレスポンスでも不安を与えないフィードバックを、Hotwireでどう付けるかを見ます。"
                actionHref="/commentaries/loading_animations"
                actionLabel="解説を読む"
              />
              <ChapterCard
                id="modal"
                title="モーダルダイアログ"
                techLabel="Turbo Frames"
                summary="カスタムJSなしのHotwireから、React Server ComponentsのLayoutまでを比較します。"
                actionHref="/commentaries/modal_dialogs"
                actionLabel="解説を読む"
              />
              <ChapterCard
                id="popup"
                title="ポップアップ"
                techLabel="Turbo Frames"
                summary="部分置換に少しのJavaScriptを足すと、表現の幅がどこまで広がるかを示します。"
                actionHref="/commentaries/popups"
                actionLabel="解説を読む"
              />
              <ChapterCard
                id="live-search"
                title="ライブ検索"
                techLabel="Turbo Frames"
                summary="ほぼMPAで足りるリアルタイム検索に、Hotwireで不足分だけを足す方法です。"
                actionHref="/commentaries/live_search"
                actionLabel="解説を読む"
              />
              <ChapterCard
                id="hierarchical-menus"
                title="階層プルダウンメニュー"
                techLabel="Turbo Frames"
                summary="住所入力のように、動的に絞り込まれる階層メニューを組み立てます。"
                actionHref="/api/hotwire/address_selector"
                actionLabel="デモを試す"
                actionExternal
                note="解説は準備中（デモは利用可）"
              />
              <ChapterCard
                id="turbo-streams"
                title="複数箇所の更新（カート）"
                techLabel="Turbo Streams"
                summary="DriveやFramesでは足りない、画面の複数箇所を同時に更新するケースです。"
                actionHref="/commentaries/turbo_streams"
                actionLabel="解説を読む"
              />
              <ChapterCard
                id="security"
                title="セキュリティ"
                summary="SSRやServer Componentsが自動で送るデータに、機密が混ざる落とし穴を解説します。"
                actionHref="/commentaries/security"
                actionLabel="解説を読む"
              />
              <ChapterCard
                id="glossary"
                title="用語集"
                summary="フロントエンドの技術評価で登場する用語を定義します。"
                actionHref="/commentaries/glossary"
                actionLabel="用語集を開く"
              />
              <ChapterCard
                id="instructions"
                title="サイトの使い方"
                summary="各デモの見方と、通信遅延（Delay）の設定方法を説明します。"
                actionHref="/commentaries/instructions"
                actionLabel="使い方を読む"
              />
            </div>
          </section>

          <section
            id="delay"
            className="mx-auto mt-16 max-w-3xl border-t border-gray-200 px-2 py-10 text-left"
          >
            <h2 className="text-xl font-bold tracking-tight text-gray-900">
              ネットワーク遅延の再現
            </h2>
            <p className="mt-4 text-base leading-7 text-gray-600">
              デモには遅延を付けて体感を揃えられます。遅い回線でのローディング挙動を確認するときに使ってください。
              詳細は
              <StyledLink href="/commentaries/instructions">サイトの使い方</StyledLink>
              にも記載しています。
            </p>
            <div className="mt-6">
              <DelaySetter/>
            </div>
          </section>
        </div>
      </div>
    </Layout>
  )
}
