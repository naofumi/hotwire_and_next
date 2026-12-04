import {ReactNode} from "react";
import Link from "next/link";
import H2WithHash from "@/components/H2WithHash";

type ChapterCardProps = {
  id: string
  title: string
  techLabel?: string
  summary: string
  actionHref?: string
  actionLabel?: string
  actionExternal?: boolean
  note?: ReactNode
}

export default function ChapterCard({
                                      id,
                                      title,
                                      techLabel,
                                      summary,
                                      actionHref,
                                      actionLabel,
                                      actionExternal = false,
                                      note,
                                    }: ChapterCardProps) {
  return (
    <article className="chapter-card flex flex-col text-left border-t border-gray-200 pt-8 pb-2 hover:border-orange-300">
      <H2WithHash id={id}>
        {title}
      </H2WithHash>
      {techLabel && (
        <p className="mt-1 text-sm font-medium tracking-wide text-gray-600">
          {techLabel}
        </p>
      )}
      <p className="mt-4 flex-1 text-base leading-7 text-gray-600">
        {summary}
      </p>
      {note && (
        <p className="mt-3 text-sm text-gray-600">{note}</p>
      )}
      {actionHref && actionLabel && (
        <div className="mt-8">
          {actionExternal ? (
            <a href={actionHref} className="btn-primary" data-turbo="false">
              {actionLabel}
            </a>
          ) : (
            <Link href={actionHref} className="btn-primary">
              {actionLabel}
            </Link>
          )}
        </div>
      )}
    </article>
  )
}
