"use client";
import Image from "next/image";
import { motion } from "motion/react";
import StarRule from "@/components/ui/StarRule";

const ease = [0.2, 0.8, 0.2, 1];
const rise = (delay) => ({
  initial: { opacity: 0, y: 26 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1, delay, ease },
});

// Full-screen poster shared by Tour and Merch. The studio photos are pale, so
// `tint` multiplies them down into the dark and leaves a pool of light on her.
export default function ComingSoon({ image, position, tint, eyebrow, title, status, children, actions }) {
  return (
    <section
      data-creature="0.8 0.33 0.3 0.95"
      data-creature-sm="0.82 0.24 0.46 0.8"
      className="relative flex min-h-svh flex-col justify-end"
    >
      <div className="absolute inset-0 isolate -z-10 overflow-hidden mask-b-from-70% mask-b-to-100%">
        <motion.div
          initial={{ scale: 1.12 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.4, ease }}
          className="absolute inset-0"
        >
          <Image
            src={image.src}
            alt={image.alt}
            fill
            loading="eager"
            fetchPriority="high"
            className={`object-cover ${position}`}
            sizes="100vw"
          />
        </motion.div>
        <div className="absolute inset-0 mix-blend-multiply" style={{ background: tint }} />
        <div className="absolute inset-0 bg-linear-to-t from-void via-void/70 via-30% to-transparent to-70%" />
      </div>

      <div className="relative z-10 px-6 pt-[30svh] pb-32 md:pt-28 md:pb-24 md:px-[6vw]">
        <motion.p {...rise(0.2)} className="label text-chrome">
          {eyebrow}
        </motion.p>
        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: "102%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1.2, delay: 0.25, ease }}
            className="title-tall text-[clamp(5.5rem,min(30vw,18svh),9rem)] md:text-[clamp(5.5rem,min(19vw,30svh),18rem)] leading-[1.02]! font-extralight!"
          >
            {title}
          </motion.h1>
        </div>
        <motion.div {...rise(0.6)}>
          <StarRule className="mt-3" />
          <p className="metal-text mt-6 font-engraved text-[clamp(1.75rem,4vw,3.25rem)] leading-tight uppercase">
            {status}
          </p>
          <p className="mt-3 max-w-md text-xl text-bone">{children}</p>
        </motion.div>
        <motion.div {...rise(0.8)} className="mt-8 flex flex-wrap gap-3">
          {actions}
        </motion.div>
      </div>
    </section>
  );
}
