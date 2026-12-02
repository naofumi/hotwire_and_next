import DemoCommentaryLink from "@/components/DemoCommentaryLink";

export default function LiveSearchTechNav({selected}: { selected: string }) {
  return (
    <div className="mb-6">
      <DemoCommentaryLink href="/commentaries/live_search"/>
      <div className="flex flex-wrap gap-2 justify-center">
        <a href="/api/hotwire/live_search_mpa"
           className={selected === "mpa"
             ? " btn-primary"
             : " btn-outline-primary"}
        >
          MPA
        </a>
        <a href="/api/hotwire/live_search_morph"
           className={selected === "morph"
             ? " btn-primary"
             : " btn-outline-primary"}
        >
          Hotwire Turbo Drive Morph
        </a>
        <a href="/api/hotwire/live_search"
           className={selected === "turbo_frames"
             ? " btn-primary"
             : " btn-outline-primary"}
        >
          Hotwire Turbo Frames
        </a>
        <a href="/live_search"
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