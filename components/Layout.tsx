import Link from "next/link";
import Head from "next/head";
import LoadingIndicator from "@/components/LoadingIndicator";
import React from "react";
import Footer from "@/components/Footer";
import Banner from "@/components/Banner";
import DelaySetter from "@/components/DelaySetter";

const DEFAULT_TITLE = "Hotwire for Frontend Developers"
const DEFAULT_DESCRIPTION =
  "React/Next.jsに詳しいフロントエンドエンジニア向けに、動くデモでHotwireとNext.jsを比較する入門サイトです。"
const SITE_URL = "https://hotwire-n-next.castle104.com"

export default function Layout({
                                 children,
                                 hideTechLabel,
                                 hideTopButton,
                                 hideTitle,
                                 showDelaySetter,
                                 hideLoadingIndicator,
                                 pageTitle,
                                 pageDescription,
                               }: {
  children: React.ReactNode,
  hideTechLabel?: boolean,
  hideTopButton?: boolean,
  hideTitle?: boolean,
  showDelaySetter?: boolean,
  hideLoadingIndicator?: boolean,
  pageTitle?: string,
  pageDescription?: string,
}) {
  const title = pageTitle
    ? `${pageTitle} | ${DEFAULT_TITLE}`
    : DEFAULT_TITLE
  const description = pageDescription ?? DEFAULT_DESCRIPTION

  return (
    <LoadingIndicator hideLoadingIndicator={hideLoadingIndicator}>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description}/>
        <meta property="og:title" content={title}/>
        <meta property="og:description" content={description}/>
        <meta property="og:type" content="website"/>
        <meta property="og:site_name" content={DEFAULT_TITLE}/>
        <meta property="og:url" content={SITE_URL}/>
        <meta property="og:locale" content="ja_JP"/>
        <meta name="twitter:card" content="summary"/>
        <meta name="twitter:title" content={title}/>
        <meta name="twitter:description" content={description}/>
      </Head>
      <div className="bg-white/90 flex p-1 items-start mx-4">
        {hideTopButton
          ? <span className="flex-none basis-48"></span>
          : <Link href="/" className="flex-none basis-48 text-xl p-1 text-orange-600 flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5}
                 stroke="currentColor" className="size-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5"/>
            </svg>
            <span>Top</span>
          </Link>}

        {hideTitle
          ? <span className="grow"></span>
          : <div className="text-center grow flex flex-col">
            <Link href="/" className="font-display text-xl p-1 font-bold text-gray-400 hover:text-orange-600">Hotwire for Frontend
              Developers</Link>
            <Link href="/delay_setter" className="mx-auto block btn-outline-primary text-xs !p-1">Set delay</Link>
          </div>}

        {hideTechLabel
          ? <span className="flex-none basis-48"></span>
          : <div className="flex-none basis-48 flex justify-end">
            <div className="text-xs px-2 py-1 rounded border border-gray-300 bg-gray-50 text-gray-600 self-start">
              Next.js Pages Router
            </div>
          </div>}
      </div>
      {showDelaySetter && <div className="mx-4 p-1 bg-white">
        <DelaySetter/>
      </div>}
      <Banner/>
      {children}
      <Footer/>
    </LoadingIndicator>
  )
}
