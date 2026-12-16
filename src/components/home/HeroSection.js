"use client";
import { getImageProps } from "next/image";
import { motion } from "motion/react";
import { images } from "@/lib/images";
import GlowButton from "@/components/ui/GlowButton";
import { useReducedMotionOrMobile } from "@/hooks/useReducedMotionOrMobile";

const heroAlt = "Jade Massentoff in black with statement eyewear";
const imageOptions = {
  alt: heroAlt,
  sizes: "100vw",
  loading: "eager",
  fetchPriority: "high",
};

const { props: mobileImage } = getImageProps({
  ...images.redSunglasses,
  ...imageOptions,
});
const { props: desktopImage } = getImageProps({
  ...images.seatedGlasses,
  ...imageOptions,
});

export default function HeroSection() {
  const reduceMotion = useReducedMotionOrMobile();

  return (
    <section className="relative h-svh min-h-[24rem] w-full overflow-hidden">
      {/* Background Image */}
      <picture>
        <source media="(min-width: 768px)" srcSet={desktopImage.srcSet} sizes={desktopImage.sizes} />
        <img
          {...mobileImage}
          alt={heroAlt}
          className={`absolute inset-0 h-full w-full object-cover object-[64%_top] md:object-[center_15%] ${
            reduceMotion ? "" : "animate-hero-image-pulse"
          }`}
        />
      </picture>

      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-neon-black via-neon-black/50 to-neon-black/20" />
      <div
        className={`absolute inset-0 bg-neon-magenta/15 ${
          reduceMotion
            ? "mobile-no-blend"
            : "animate-hero-overlay-pulse mix-blend-overlay"
        }`}
      />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-end px-6 pb-20 text-center md:pb-28">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className={`font-display text-5xl text-pearl sm:text-6xl md:text-8xl lg:text-9xl ${
            reduceMotion ? "" : "animate-neon-pulse"
          }`}
        >
          Jade Massentoff
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-4 font-body text-base uppercase tracking-[0.3em] text-pearl-dim sm:text-lg"
        >
          Theatrical R&B
        </motion.p>

        <p className="mt-4 font-body text-sm font-semibold tracking-widest text-pearl">
          New EP Coming Soon
        </p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="mt-7 flex flex-wrap justify-center gap-3 sm:gap-4"
        >
          <GlowButton href="#music" variant="primary" className="max-sm:px-4">
            Listen Now
          </GlowButton>
          <GlowButton href="#videos" variant="outline" className="max-sm:px-4">
            Watch Videos
          </GlowButton>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      {reduceMotion ? (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2">
          <div className="h-8 w-px bg-gradient-to-b from-neon-magenta to-transparent" />
        </div>
      ) : (
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2"
        >
          <div className="h-8 w-px bg-gradient-to-b from-neon-magenta to-transparent" />
        </motion.div>
      )}
    </section>
  );
}
