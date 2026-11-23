import type { Video } from "@/lib/content";
import { asset } from "@/lib/site";

type Props = { videos: Video[]; className?: string };

/** 影片清單：寬螢幕兩支並排，手機上下排列。 */
export function VideoList({ videos, className = "" }: Props) {
  return (
    <div className={`grid gap-6 ${videos.length > 1 ? "md:grid-cols-2" : "mx-auto max-w-[720px]"} ${className}`}>
      {videos.map((video) => (
        <figure key={video.title}>
          <div className="aspect-video overflow-hidden rounded-2xl bg-ink/5 shadow-soft">
            {"youtubeId" in video ? (
              // youtube-nocookie：不設追蹤 cookie；捲動到附近才載入。
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}`}
                title={video.title}
                loading="lazy"
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="size-full border-0"
              />
            ) : (
              // 網址加 #t=0.1 讓瀏覽器顯示第一個畫面當封面。
              <video
                src={`${asset(video.src)}#t=0.1`}
                title={video.title}
                controls
                playsInline
                preload="metadata"
                className="size-full object-contain"
              />
            )}
          </div>
          <figcaption className="mt-2 text-center text-[0.9rem] text-muted">{video.title}</figcaption>
        </figure>
      ))}
    </div>
  );
}
