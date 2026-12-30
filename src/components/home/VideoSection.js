import { musicVideos } from "@/lib/links";
import YouTubeEmbed from "@/components/ui/YouTubeEmbed";
import ScrollReveal from "@/components/ui/ScrollReveal";
import SectionTitle from "@/components/ui/SectionTitle";

// Each video steps further across the page, like links in a falling chain.
const placement = [
  "md:col-span-8",
  "md:col-span-7 md:col-start-6 md:-mt-10",
  "md:col-span-7 md:col-start-2 md:-mt-6",
];

export default function VideoSection() {
  return (
    <section
      id="videos"
      data-creature="0.85 0.26 0.34 0.6"
      data-creature-sm="0.85 0.18 0.6 0.4"
      className="relative z-10 px-6 py-28 md:px-[6vw] md:py-40"
    >
      <SectionTitle eyebrow="Watch">Music Videos</SectionTitle>

      <div className="mt-16 grid gap-12 md:grid-cols-12 md:gap-y-16">
        {musicVideos.map((video, i) => (
          <ScrollReveal
            key={video.youtubeId}
            direction={i % 2 ? "right" : "left"}
            className={placement[i % placement.length]}
          >
            <YouTubeEmbed videoId={video.youtubeId} title={video.title} />
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
