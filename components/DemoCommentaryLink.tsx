import Link from "next/link";

export default function DemoCommentaryLink({href}: { href: string }) {
  return (
    <p className="mb-3 text-center text-sm">
      <Link href={href} className="text-orange-600 hover:underline">
        ← 解説に戻る
      </Link>
    </p>
  )
}
