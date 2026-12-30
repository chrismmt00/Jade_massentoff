"use client";
import { useRef } from "react";
import Image from "next/image";
import { motion, useMotionTemplate, useScroll, useTransform } from "motion/react";
import { FaArrowRight } from "react-icons/fa6";
import { images } from "@/lib/images";
import { socialLinks } from "@/lib/links";
import SectionTitle from "@/components/ui/SectionTitle";

const story = [
  "Jade Massentoff is a multidimensional recording artist, songwriter, and creative visionary whose artistry transforms every version of herself into art.",
  "Rooted in Theatrical R&B, her sound and visual identity exist in the space between softness and power, beauty and danger, vulnerability and confidence, the ethereal and the dark. Rather than confining herself to one identity, one sound, or one artistic expression, Jade embraces the freedom of contradiction.",
  "Her music reflects that same fluidity. Soulful vocals evolve into unexpected textures, emotions shift from tenderness to intensity, and genres become colors rather than boundaries. Blending elements of R&B, hip-hop, fantasy, and theatrical storytelling, she creates immersive sonic worlds that invite listeners beyond the expected.",
  "Beyond music, Jade explores her creativity through movement, visual art, fashion, and performance. Each medium offers another dimension of her expression, allowing her to blur the lines between artist, character, and storyteller.",
  "At the heart of her work is a belief that authenticity doesn’t require choosing just one version of yourself. You can be many things, embody opposing energies, and still be entirely yourself.",
  "Jade Massentoff is a human contradiction—and she turns that contradiction into art.",
];

// Each paragraph lights from top to bottom as it rises up the screen.
function LitParagraph({ children }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.92", "end 0.6"] });
  const lit = useTransform(scrollYProgress, [0, 1], [0, 130]);
  const backgroundImage = useMotionTemplate`linear-gradient(180deg, #ece8df ${lit}%, #77736d calc(${lit}% + 30%))`;

  return (
    <motion.p ref={ref} style={{ backgroundImage }} className="bg-clip-text text-transparent">
      {children}
    </motion.p>
  );
}

export default function AboutSection() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const drift = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);

  return (
    <section
      ref={sectionRef}
      data-creature="0.98 0.75 0.3 0.12"
      data-creature-sm="0.9 0.8 0.6 0.12"
      className="relative z-10 overflow-x-clip py-28 md:py-44"
    >
      <div className="-mb-16 md:absolute md:inset-y-0 md:right-0 md:mb-0 md:w-[68%]">
        <div className="relative aspect-[5/4] overflow-hidden mask-b-from-70% mask-b-to-100% md:sticky md:top-0 md:aspect-auto md:h-svh md:mask-t-from-80% md:mask-t-to-100% md:mask-l-from-75% md:mask-l-to-100%">
          <motion.div style={{ y: drift }} className="absolute inset-[-8%]">
            <Image
              src={images.moodyBW.src}
              alt={images.moodyBW.alt}
              fill
              className="object-cover object-[62%_center] md:object-[74%_center]"
              sizes="(max-width: 768px) 180vw, 100vw"
            />
          </motion.div>
        </div>
      </div>

      <div className="relative px-6 md:w-[50%] md:pl-[6vw]">
        <SectionTitle eyebrow="About" size="text-[clamp(3.4rem,7.6vw,7.5rem)]">
          Jade Massentoff
        </SectionTitle>
        <div className="mt-10 max-w-3xl space-y-6 text-lg leading-relaxed sm:text-xl md:text-[1.375rem]">
          {story.map((text) => (
            <LitParagraph key={text}>{text}</LitParagraph>
          ))}
        </div>
        <a
          href={socialLinks.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="row-link mt-8 w-fit"
        >
          Follow the Journey
          <FaArrowRight />
        </a>
      </div>
    </section>
  );
}
