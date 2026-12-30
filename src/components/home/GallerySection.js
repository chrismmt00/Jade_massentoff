"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import { images } from "@/lib/images";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import SectionTitle from "@/components/ui/SectionTitle";

// height and drop (chain length) are in svh; give is how freely the photo swings.
const galleryItems = [
  { image: images.redSunglasses, height: 60, drop: 18, give: 1 },
  { image: images.cityAlley, height: 42, drop: 32, give: 1.5 },
  { image: images.microphone, height: 60, drop: 15, give: 1 },
  { image: images.redMask, height: 62, drop: 14, give: 0.9 },
  { image: images.seatedGlasses, height: 48, drop: 26, give: 1.3 },
  { image: images.darkAngel, height: 54, drop: 17, give: 1 },
  { image: images.rainAndSword, height: 62, drop: 22, give: 0.8 },
  { image: images.redStudio, height: 62, drop: 16, give: 0.9 },
  { image: images.leatherStudio, height: 50, drop: 15, give: 1.3 },
  { image: images.burgundyStudio, height: 58, drop: 24, give: 1 },
  { image: images.goldArches, height: 46, drop: 17, give: 1.5 },
  { image: images.mirrorPortrait, height: 60, drop: 20, give: 0.9 },
  { image: images.redBackdrop, height: 60, drop: 21, give: 1.1 },
  { image: images.artBW, height: 62, drop: 14, give: 1 },
  { image: images.urbanEdgy, height: 62, drop: 23, give: 0.9 },
  { image: images.neonClose, height: 60, drop: 16, give: 1.1 },
].map((item) => ({ ...item, ratio: item.image.width / item.image.height }));

const TITLE = 64;
const GAP = 9;
const EDGES = 24;
// Full width of the strip in svh, so CSS can size the pinned section on its own.
const STRIP =
  EDGES + TITLE + galleryItems.reduce((sum, item) => sum + GAP + item.height * item.ratio, 0);

const PINNED = "(min-width: 768px) and (prefers-reduced-motion: no-preference)";

function HangingPhoto({ item, index, swing, onOpen }) {
  const rotate = useTransform(swing, (degrees) => degrees * item.give);

  return (
    <motion.div
      className="hang"
      style={{
        rotate,
        "--h": item.height,
        "--ar": item.ratio,
        "--drop": item.drop,
        "--delay": `${-index * 1.7}s`,
      }}
    >
      <div className="hang-swing">
        <div className="hang-chains" aria-hidden="true">
          <i />
          <i />
        </div>
        <button
          type="button"
          onClick={(event) => onOpen(index, event.currentTarget)}
          aria-label={`Open photo ${index + 1} of ${galleryItems.length}`}
          className="hang-photo frame"
        >
          <span>
            <Image
              src={item.image.src}
              alt={item.image.alt}
              fill
              className="object-cover"
              sizes="(max-width: 767px) 76vw, 60vh"
            />
          </span>
        </button>
      </div>
    </motion.div>
  );
}

export default function GallerySection() {
  const [activeIndex, setActiveIndex] = useState(null);
  const touchStartXRef = useRef(null);
  const sectionRef = useRef(null);
  const pinned = useMediaQuery(PINNED);
  const openerRef = useRef(null);
  const closeRef = useRef(null);

  const { scrollY, scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const x = useMotionTemplate`translate3d(calc(${scrollYProgress} * (100vw - ${STRIP}svh)), 0, 0)`;
  // Scroll speed throws the photos; a loose spring lets them settle.
  // Idle unless the strip is pinned on screen, so other scrolling stays light.
  const velocity = useVelocity(scrollY);
  const pull = useTransform(() => {
    const speed = velocity.get();
    const progress = scrollYProgress.get();
    if (!pinned || progress <= 0 || progress >= 1) return 0;
    return Math.max(-7, Math.min(7, (speed / 2600) * 7));
  });
  const swing = useSpring(pull, { stiffness: 60, damping: 6, mass: 0.9 });

  const openGallery = useCallback((index, opener) => {
    openerRef.current = opener;
    setActiveIndex(index);
  }, []);

  const closeGallery = useCallback(() => {
    setActiveIndex(null);
    openerRef.current?.focus({ preventScroll: true });
  }, []);

  const showPrevious = useCallback(() => {
    setActiveIndex((current) => {
      if (current === null) return 0;
      return (current - 1 + galleryItems.length) % galleryItems.length;
    });
  }, []);

  const showNext = useCallback(() => {
    setActiveIndex((current) => {
      if (current === null) return 0;
      return (current + 1) % galleryItems.length;
    });
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") closeGallery();
      if (event.key === "ArrowLeft") showPrevious();
      if (event.key === "ArrowRight") showNext();
    };

    document.body.style.overflow = "hidden";
    if (!document.activeElement?.closest("[role=dialog]")) closeRef.current?.focus();
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, closeGallery, showNext, showPrevious]);

  const handleTouchStart = useCallback((event) => {
    touchStartXRef.current = event.changedTouches[0]?.clientX ?? null;
  }, []);

  const handleTouchEnd = useCallback(
    (event) => {
      const startX = touchStartXRef.current;
      const endX = event.changedTouches[0]?.clientX ?? null;
      touchStartXRef.current = null;
      if (startX === null || endX === null) return;

      const distance = endX - startX;
      if (Math.abs(distance) < 45) return;
      if (distance > 0) showPrevious();
      else showNext();
    },
    [showNext, showPrevious],
  );

  const activeImage = activeIndex === null ? null : galleryItems[activeIndex].image;

  // The pinned strip can't scroll itself, so bring a tabbed-to photo into view.
  function handleFocus(event) {
    if (!event.target.matches(":focus-visible") || !pinned) return;
    const section = sectionRef.current;
    const strip = event.currentTarget;
    const item = event.target.closest(".hang");
    if (!item) return;
    const center = item.offsetLeft + item.offsetWidth / 2 - window.innerWidth / 2;
    const progress = Math.min(1, Math.max(0, center / (strip.offsetWidth - window.innerWidth)));
    const top = section.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + progress * (section.offsetHeight - window.innerHeight) });
  }

  return (
    <>
      <section
        ref={sectionRef}
        data-creature="0.5 0.12 0.5 0.3"
        data-creature-sm="0.5 0.14 0.8 0.3"
        className="gallery relative z-10"
        style={{ "--strip": STRIP }}
      >
        <div className="gallery-view">
          <motion.div
            className="gallery-strip relative"
            style={pinned ? { transform: x } : undefined}
            onFocus={handleFocus}
          >
            <div className="flex h-full w-[74vw] flex-none items-center md:w-[64svh]">
              <SectionTitle size="text-[clamp(3.5rem,min(23svh,20vw),13rem)]">The Visuals</SectionTitle>
            </div>

            {galleryItems.map((item, i) => (
              <HangingPhoto
                key={item.image.src}
                item={item}
                index={i}
                swing={swing}
                onOpen={openGallery}
              />
            ))}
          </motion.div>
        </div>
      </section>

      <AnimatePresence>
        {activeImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[80] bg-void/95 px-4 py-4 sm:px-8"
            role="dialog"
            aria-modal="true"
            aria-label="Image gallery"
          >
            <button
              type="button"
              tabIndex={-1}
              onClick={closeGallery}
              aria-label="Close gallery"
              className="absolute inset-0 z-0"
            />

            <div className="relative z-10 mx-auto flex h-full w-full max-w-6xl flex-col">
              <div className="mb-3 flex items-center justify-between gap-3">
                <p className="text-chrome tabular-nums">
                  {activeIndex + 1} / {galleryItems.length}
                </p>
                <button ref={closeRef} type="button" onClick={closeGallery} className="blade">
                  Close
                </button>
              </div>

              <div
                className="relative flex-1 overflow-hidden"
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
              >
                <AnimatePresence initial={false}>
                  <motion.div
                    key={activeImage.src}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45 }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={activeImage.src}
                      alt={activeImage.alt}
                      fill
                      loading="eager"
                      className="object-contain"
                      sizes="100vw"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              <p className="mt-3 text-center text-chrome">{activeImage.alt}</p>
              <div className="mt-3 flex justify-center gap-3">
                <button type="button" onClick={showPrevious} className="blade">
                  Prev
                </button>
                <button type="button" onClick={showNext} className="blade">
                  Next
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
