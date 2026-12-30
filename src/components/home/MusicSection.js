"use client";
import { useEffect, useRef, useState } from "react";
import SectionTitle from "@/components/ui/SectionTitle";
import ScrollReveal from "@/components/ui/ScrollReveal";
import StreamingLinks from "@/components/ui/StreamingLinks";
import { useIsMobile } from "@/hooks/useIsMobile";

const SPOTIFY_EMBED_URL =
  "https://open.spotify.com/embed/artist/0trWeG8FrBw1kjZNYYoMUd?utm_source=generator&theme=0";

export default function MusicSection() {
  const sectionRef = useRef(null);
  const isMobile = useIsMobile();
  const [desktopReady, setDesktopReady] = useState(false);
  const [mobileRequested, setMobileRequested] = useState(false);

  useEffect(() => {
    if (isMobile) return;

    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setDesktopReady(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px 0px" },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [isMobile]);

  const shouldLoadEmbed = mobileRequested || (!isMobile && desktopReady);

  return (
    <section
      id="music"
      ref={sectionRef}
      data-creature="0.93 0.3 0.3 0.45"
      data-creature-sm="0.92 0.2 0.6 0.35"
      className="relative z-10 px-6 py-28 md:px-[6vw] md:py-40"
    >
      <SectionTitle eyebrow="Latest Releases">Music</SectionTitle>

      <div className="mt-14 grid gap-14 lg:grid-cols-[1.45fr_1fr] lg:gap-[6vw]">
        <ScrollReveal>
          <div className="frame">
            {shouldLoadEmbed ? (
              <iframe
                src={SPOTIFY_EMBED_URL}
                width="100%"
                height="352"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
                className="block bg-pit"
                title="Spotify - Jade Massentoff"
              />
            ) : (
              <div className="flex h-[352px] flex-col items-center justify-center bg-pit px-6 text-center">
                <p className="label text-chrome">Spotify Player</p>
                {isMobile ? (
                  <button
                    type="button"
                    onClick={() => setMobileRequested(true)}
                    className="blade blade-primary mt-6"
                  >
                    Tap to Load Spotify
                  </button>
                ) : (
                  <p className="mt-4 text-ash">Loading player...</p>
                )}
              </div>
            )}
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.15}>
          <p className="label text-ember">Also Available On</p>
          <StreamingLinks variant="list" />
        </ScrollReveal>
      </div>
    </section>
  );
}
