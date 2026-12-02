import React, {useEffect, useState} from "react";
import Link from "next/link";

export type ChapterPage = {
  level: number
  link: string | null | undefined
  name: string | null | undefined
}

function headersFromHtml(htmlString: string): ChapterPage[] {
  const headerRegexp = /<h(2|3)([^>]*)>(.*?)<\/h\1>/g
  const linkMatchRegexp = /id=["']([\w-]+)["']/
  const titleExtractRegexp = /^(?:<span>)?(.*?)(?:<\/span>)?(?:<a[^>]*>.*?<\/a>)?$/

  let matchResult
  let headers = []
  while (matchResult = headerRegexp.exec(htmlString)) {
    const linkMatch = matchResult[2].match(linkMatchRegexp)
    const link = linkMatch?.[1]
    const nameMatch = matchResult[3]?.match(titleExtractRegexp)
    const name = nameMatch?.[1]
    headers.push({level: parseInt(matchResult[1]), link: link ? `#${link}` : null, name: name})
  }

  return headers
}

function cssClassForLevel(level: number) {
  return [
    "",
    "",
    "before:content-['•'] before:mr-2 before:font-black before:text-orange-600 -indent-3.5 pl-4 text-sm font-bold mt-2",
    "ml-4 pl-4 mt-1 border-orange-600 text-sm text-gray-700",
    "ml-8 pl-4 mt-1 text-xs text-gray-700",
  ][level]
}

function headersToOrderedList(headers: ChapterPage[], activeHash: string | null) {
  return (<>
    {headers.map((header, i) => {
      const isActive = !!header.link && header.link === activeHash
      const linkClass = isActive
        ? "text-orange-600 font-semibold"
        : "hover:text-orange-600"
      return header.link
        ? <div key={i} className={cssClassForLevel(header.level)}>
          <Link href={header.link} className={linkClass} aria-current={isActive ? "location" : undefined}>
            {header.name}
          </Link>
        </div>
        : <div key={i} className={cssClassForLevel(header.level)}>{header.name}</div>
    })}
  </>)
}

function useActiveSection(headers: ChapterPage[]) {
  const [activeHash, setActiveHash] = useState<string | null>(null)

  useEffect(() => {
    const linkedHeaders = headers.filter((header) => header.link)
    if (linkedHeaders.length === 0) return

    const syncFromHash = () => {
      if (typeof window !== "undefined" && window.location.hash) {
        setActiveHash(window.location.hash)
      }
    }
    syncFromHash()
    window.addEventListener("hashchange", syncFromHash)

    const elements = linkedHeaders
      .map((header) => document.getElementById(header.link!.slice(1)))
      .filter((el): el is HTMLElement => !!el)

    if (elements.length === 0) {
      return () => window.removeEventListener("hashchange", syncFromHash)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]?.target?.id) {
          setActiveHash(`#${visible[0].target.id}`)
        }
      },
      {
        rootMargin: "-20% 0px -65% 0px",
        threshold: [0, 0.25, 1],
      }
    )

    elements.forEach((el) => observer.observe(el))

    return () => {
      observer.disconnect()
      window.removeEventListener("hashchange", syncFromHash)
    }
  }, [headers])

  return activeHash
}

export default function ChapterList({
                                      htmlString,
                                      collapsible = false,
                                    }: {
  htmlString: string
  collapsible?: boolean
}) {
  const headers = headersFromHtml(htmlString)
  return <ChapterListFromHeaders headers={headers} collapsible={collapsible}/>
}

export function ChapterListFromHeaders({
                                         headers,
                                         collapsible = false,
                                       }: {
  headers: ChapterPage[]
  collapsible?: boolean
}) {
  const activeHash = useActiveSection(headers)
  const body = (
    <>
      {!collapsible && (
        <Link href="" className="block font-bold text-lg mb-2 hover:text-orange-600">目次</Link>
      )}
      {headersToOrderedList(headers, activeHash)}
    </>
  )

  if (collapsible) {
    return (
      <details className="my-8 border border-gray-200 rounded group open:pb-4">
        <summary
          className="cursor-pointer list-none font-bold text-lg p-4 flex items-center justify-between select-none [&::-webkit-details-marker]:hidden">
          <span>目次</span>
          <span
            className="text-gray-500 text-sm font-normal transition-transform duration-150 group-open:rotate-180"
            aria-hidden="true"
          >
            ▾
          </span>
        </summary>
        <div className="px-4 pb-4 max-h-[60vh] overflow-y-auto">
          {headersToOrderedList(headers, activeHash)}
        </div>
      </details>
    )
  }

  return (
    <div className="my-8 border border-gray-200 rounded p-4 pb-8 lg:max-h-[calc(100vh-102px)] overflow-y-scroll">
      {body}
    </div>
  )
}
