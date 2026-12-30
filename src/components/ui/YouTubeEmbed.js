"use client";
import { useState } from "react";
import Image from "next/image";

export default function YouTubeEmbed({ videoId, title }) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [thumbnailSrc, setThumbnailSrc] = useState(
    `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`,
  );
  const [thumbnailUnavailable, setThumbnailUnavailable] = useState(false);

  function handleThumbnailError() {
    if (thumbnailSrc.includes("maxresdefault.jpg")) {
      setThumbnailSrc(`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`);
      return;
    }
    setThumbnailUnavailable(true);
  }

  if (isLoaded) {
    return (
      <div className="frame aspect-video w-full">
        <iframe
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="h-full w-full"
        />
      </div>
    );
  }

  return (
    <button
      onClick={() => setIsLoaded(true)}
      className="group frame block aspect-video w-full cursor-pointer text-left"
    >
      <span className="absolute inset-px overflow-hidden bg-pit">
        {!thumbnailUnavailable && (
          <Image
            src={thumbnailSrc}
            alt={title}
            fill
            onError={handleThumbnailError}
            className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
            sizes="(max-width: 768px) 100vw, 66vw"
          />
        )}
        <span className="absolute inset-0 bg-linear-to-t from-void/95 via-void/25 to-void/20 transition-opacity duration-700 group-hover:opacity-70" />
      </span>

      <span className="absolute inset-x-0 bottom-0 z-[3] flex items-end justify-between gap-4 p-4 md:p-7">
        <span className="font-engraved text-[clamp(1.35rem,3.2vw,2.75rem)] leading-tight text-bone uppercase">
          {title}
        </span>
        <svg
          viewBox="0 0 48 48"
          className="h-12 w-12 flex-none transition-transform duration-500 group-hover:scale-115 md:h-20 md:w-20"
          aria-hidden="true"
        >
          <circle cx="24" cy="24" r="22" className="fill-blood" />
          <path d="M19 14.5v19l15-9.5z" className="fill-bone" />
        </svg>
      </span>
    </button>
  );
}
