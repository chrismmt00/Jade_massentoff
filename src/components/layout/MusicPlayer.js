"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { FaChevronUp, FaMusic, FaPause, FaPlay } from "react-icons/fa6";
import { useAudio } from "./AudioProvider";

const APPLE_MUSIC_EMBED =
  "https://embed.music.apple.com/us/album/let-it-flow-sexology/1868073674?i=1868073675&theme=dark";

export default function MusicPlayer() {
  const { isPlaying, toggle } = useAudio();
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="fixed right-4 bottom-4 z-[45]">
      <AnimatePresence mode="wait">
        {expanded ? (
          <motion.div
            key="player"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.3 }}
            className="border border-chrome/40 bg-void p-2"
          >
            <div className="flex items-center justify-between">
              <button
                onClick={toggle}
                className="flex h-11 w-11 items-center justify-center text-ember transition-colors hover:text-white"
                aria-label={isPlaying ? "Pause" : "Play"}
              >
                {isPlaying ? <FaPause /> : <FaPlay />}
              </button>
              <span className="mx-3 text-base text-chrome">Let It Flow (Sexology)</span>
              <button
                onClick={() => setExpanded(false)}
                className="flex h-11 w-11 items-center justify-center text-chrome transition-colors hover:text-white"
                aria-label="Minimize player"
              >
                ✕
              </button>
            </div>

            <iframe
              src={APPLE_MUSIC_EMBED}
              width="300"
              height="175"
              allow="autoplay *; encrypted-media *; fullscreen *; clipboard-write"
              sandbox="allow-forms allow-popups allow-same-origin allow-scripts allow-storage-access-by-user-activation allow-top-navigation-by-user-activation"
              loading="lazy"
              title="Apple Music - Let It Flow (Sexology)"
            />
          </motion.div>
        ) : (
          <motion.div
            key="toggle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className={`flex items-center border bg-void/90 transition-colors duration-300 ${
              isPlaying ? "border-ember" : "border-chrome/40"
            }`}
          >
            <button
              onClick={toggle}
              onDoubleClick={() => setExpanded(true)}
              className="flex h-12 w-12 items-center justify-center text-bone transition-colors hover:text-ember"
              aria-label={isPlaying ? "Pause music" : "Play music"}
              title="Click to play/pause · Double-click to expand"
            >
              {isPlaying ? (
                <span className="eq" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
              ) : (
                <FaMusic className="text-sm" />
              )}
            </button>
            <button
              onClick={() => setExpanded(true)}
              className="flex h-12 w-9 items-center justify-center border-l border-steel text-chrome transition-colors hover:text-ember"
              aria-label="Expand player"
            >
              <FaChevronUp className="text-xs" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
