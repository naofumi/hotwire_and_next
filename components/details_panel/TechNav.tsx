import DemoCommentaryLink from "@/components/DemoCommentaryLink";

export default function DetailsTechNav({selected}: { selected: string }) {
  return (
    <div className="mb-6">
      <DemoCommentaryLink href="/commentaries/details_panel"/>
      <div className="flex flex-wrap gap-2 justify-center">
        <a href="/api/hotwire/details_panel_mpa"
           className={selected === "mpa"
             ? " btn-primary"
             : " btn-outline-primary"}
        >
          MPA
        </a>
        <a href="/api/hotwire/details_panel"
           className={selected === "turbo_frames"
             ? " btn-primary"
             : " btn-outline-primary"}
        >
          Hotwire Turbo Frames
        </a>
        <a href="/details_panel"
           className={selected === "use_effect"
             ? " btn-primary"
             : " btn-outline-primary"}
        >
          Next.js useEffect
        </a>
      </div>
    </div>
  )
}
