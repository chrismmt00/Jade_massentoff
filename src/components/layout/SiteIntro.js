"use client";
import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";

const STORAGE_KEY = "site-entered";

// The creature's canvas sits between the two layers here: in front of the black,
// behind the name. See .creature in globals.css.
export default function SiteIntro() {
  const [show, setShow] = useState(null);

  useEffect(() => {
    const frameId = window.requestAnimationFrame(() => {
      let hasEntered = false;
      try {
        hasEntered = window.sessionStorage.getItem(STORAGE_KEY) === "true";
      } catch {
        // Some mobile/private contexts can block storage access.
      }
      if (!hasEntered) document.documentElement.dataset.intro = "open";
      setShow(!hasEntered);
    });

    return () => window.cancelAnimationFrame(frameId);
  }, []);

  useEffect(() => {
    if (show !== null) document.documentElement.classList.remove("intro-pending");
    if (!show) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [show]);

  function handleEnter() {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, "true");
    } catch {
      // Ignore storage write failures and continue the entry flow.
    }
    document.documentElement.dataset.intro = "leaving";
    setShow(false);
  }

  return (
    <AnimatePresence onExitComplete={() => delete document.documentElement.dataset.intro}>
      {show && (
        <motion.div
          key="veil"
          exit={{ opacity: 0 }}
          transition={{ duration: 1.1, ease: "easeInOut" }}
          className="fixed inset-0 z-[60] bg-void"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,rgba(120,120,130,0.16),transparent_60%)]" />
        </motion.div>
      )}
      {show && (
        <motion.div
          key="words"
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[62] flex overflow-hidden flex-col items-center justify-end bg-linear-to-t from-void via-void/55 via-35% to-transparent to-60% px-6 pb-[max(2.5rem,7svh)] text-center"
        >
          <motion.h1
            initial={{ opacity: 0, letterSpacing: "0.3em" }}
            animate={{ opacity: 1, letterSpacing: "0.05em" }}
            transition={{ duration: 1.8, delay: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
            className="metal-text font-engraved text-[clamp(1.5rem,7.9vw,6.5rem)] whitespace-nowrap leading-[1.05] font-medium uppercase"
          >
            Jade Massentoff
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.9 }}
            className="label mt-3 text-chrome sm:text-base"
          >
            Theatrical R&B
          </motion.p>
          <motion.button
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.3 }}
            onClick={handleEnter}
            className="blade blade-primary mt-7 min-w-44"
          >
            Enter
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
