"use client";
import { useRef } from "react";
import { getImageProps } from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { images } from "@/lib/images";
import BladeButton from "@/components/ui/BladeButton";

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
        <picture>
          <source media="(min-width: 768px)" srcSet={desktopImage.srcSet} sizes="75vw" />
          <img
            {...mobileImage}
            alt={heroAlt}
            className="absolute inset-0 h-full w-full object-cover object-[64%_top] md:object-[center_12%]"
          />
        </picture>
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
    </section>
  );
}
