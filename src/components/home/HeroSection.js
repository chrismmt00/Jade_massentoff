"use client";
import { useEffect, useRef, useState } from "react";
import { getImageProps } from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { FaPause, FaPlay } from "react-icons/fa6";
import { images } from "@/lib/images";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import BladeButton from "@/components/ui/BladeButton";

// sm and lg are where each photo is held when phones and wide screens crop it.
const slides = [
  {
    alt: "Jade Massentoff in black with statement eyewear",
    phone: images.redSunglasses,
    desktop: images.seatedGlasses,
    sm: "64% top",
    lg: "center 12%",
  },
  { alt: images.microphone.alt, phone: images.microphone, sm: "50% top", lg: "center 8%" },
  { alt: images.redStudio.alt, phone: images.redStudio, sm: "36% top", lg: "center 14%" },
  { alt: images.redBackdrop.alt, phone: images.redBackdrop, sm: "32% top", lg: "center 9%" },
].map((slide, i) => {
  const options = {
    alt: slide.alt,
    sizes: "100vw",
    loading: "eager",
    fetchPriority: i === 0 ? "high" : "low",
  };
  return {
    ...slide,
    image: getImageProps({ ...slide.phone, ...options }).props,
    wide: slide.desktop && getImageProps({ ...slide.desktop, ...options }).props,
  };
});

const HOLD = 6500;
const TICK = 250;

const rise = (delay) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1.1, delay, ease: [0.2, 0.8, 0.2, 1] },
});

export default function HeroSection() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const drift = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);

  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [active, setActive] = useState(0);
  const [showAll, setShowAll] = useState(false);
  // null until the visitor chooses; then their choice wins.
  const [choice, setChoice] = useState(null);
  const playing = choice ?? !reducedMotion;
  const imageRefs = useRef([]);

  // The first photo loads alone; the rest follow once it has had a head start.
  useEffect(() => {
    const id = window.setTimeout(() => setShowAll(true), 1500);
    return () => window.clearTimeout(id);
  }, []);

  // Only counts time the photo is really on view, and never fades to one still loading.
  useEffect(() => {
    if (!playing) return;
    let shown = 0;
    const id = window.setInterval(() => {
      const behindIntro = document.documentElement.dataset.intro === "open";
      if (behindIntro || document.hidden || scrollYProgress.get() >= 1) return;
      shown += TICK;
      const next = (active + 1) % slides.length;
      const image = imageRefs.current[next];
      if (shown >= HOLD && image?.complete && image.naturalWidth) setActive(next);
    }, TICK);
    return () => window.clearInterval(id);
  }, [active, playing, scrollYProgress]);

  return (
    <section
      ref={sectionRef}
      data-creature="0.19 0.37 0.29 1"
      data-creature-sm="0.17 0.24 0.46 0.95"
      className="relative flex min-h-svh flex-col justify-end"
    >
      {/* Below the creature's canvas, so its chains hang in front of her */}
      <motion.div
        style={{ y: drift }}
        className="absolute inset-y-0 right-0 -z-10 w-full overflow-hidden mask-b-from-55% mask-b-to-100% md:w-[74%] md:mask-l-from-60% md:mask-l-to-100%"
      >
        {slides.map((slide, i) =>
          i === 0 || showAll ? (
            <div
              key={slide.image.src}
              data-active={i === active}
              aria-hidden={i !== active}
              className="hero-slide"
              style={{ "--sm": slide.sm, "--lg": slide.lg }}
            >
              <picture>
                {slide.wide && (
                  <source media="(min-width: 768px)" srcSet={slide.wide.srcSet} sizes="75vw" />
                )}
                <img
                  {...slide.image}
                  alt={slide.alt}
                  ref={(node) => {
                    imageRefs.current[i] = node;
                  }}
                />
              </picture>
            </div>
          ) : null,
        )}
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-void from-5% via-void/60 via-45% to-transparent to-75% md:via-void/45 md:via-35% md:to-65%" />

      <div className="relative z-10 px-6 pt-[36svh] pb-24 md:px-[4vw] md:pb-24">
        <motion.h1
          {...rise(0.2)}
          className="metal-text font-engraved text-[clamp(2.2rem,12.4vw,5rem)] leading-[0.98] font-medium tracking-[0.02em] uppercase md:text-[clamp(3.5rem,8.1vw,10rem)] md:whitespace-nowrap"
        >
          Jade Massentoff
        </motion.h1>

        <div className="mt-5 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <motion.div {...rise(0.45)}>
            <p className="label text-base text-chrome">Theatrical R&B</p>
            <p className="mt-1 text-xl text-ember">New EP Coming Soon</p>
          </motion.div>

          <motion.div {...rise(0.65)} className="flex flex-wrap gap-3">
            <BladeButton href="#music">Listen Now</BladeButton>
            <BladeButton href="#videos" variant="outline">
              Watch Videos
            </BladeButton>
          </motion.div>
        </div>
      </div>

      <div
        role="group"
        aria-label="Background photos"
        className="absolute bottom-5 left-6 z-10 flex items-center md:left-[4vw]"
      >
        {slides.map((slide, i) => (
          <button
            key={slide.image.src}
            type="button"
            onClick={() => {
              setShowAll(true);
              setActive(i);
            }}
            aria-label={`Show photo ${i + 1} of ${slides.length}`}
            aria-current={i === active}
            className="hero-tick"
          />
        ))}
        <button
          type="button"
          onClick={() => setChoice(!playing)}
          aria-label={playing ? "Pause slideshow" : "Play slideshow"}
          className="flex size-11 items-center justify-center text-xs text-chrome transition-colors hover:text-white"
        >
          {playing ? <FaPause /> : <FaPlay />}
        </button>
      </div>
    </section>
  );
}
