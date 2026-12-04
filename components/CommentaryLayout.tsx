import Layout from "@/components/Layout";
import React, {ReactNode} from "react";
import {renderToString} from "react-dom/server";
import ChapterList from "@/components/ChapterList";

export default function CommentaryLayout(
  {children, title, subtitle, section}: { children: ReactNode, title: string, subtitle: string, section: string }
) {
  const htmlString = renderToString(children)

  return <Layout hideTechLabel={true} pageTitle={title} pageDescription={subtitle}>

    <div className="lg:max-w-6xl lg:mx-auto">
      <div className="hidden ml-2 max-h-full lg:w-72 lg:fixed lg:block">
        <ChapterList htmlString={htmlString}/>
      </div>
      <div className="surface-read motion-fade-in px-6 py-16 lg:px-8 lg:pl-80">
        <div className="mx-auto max-w-2xl text-base leading-7 text-gray-700">
          <p className="text-base font-semibold leading-7 text-orange-600">
            {section}
          </p>
          <h1 className="z-10 bg-white sticky top-0 pt-4 pb-3 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            {title}
          </h1>
          <p className="mt-6 text-xl leading-8">
            {subtitle}
          </p>
          <div className="lg:hidden">
            <ChapterList htmlString={htmlString} collapsible/>
          </div>
          <div className="mt-10 max-w-3xl mx-auto">
            {children}
          </div>
        </div>
      </div>
    </div>
  </Layout>
}
