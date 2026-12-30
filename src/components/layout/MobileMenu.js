"use client";
import { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { navLinks } from "@/lib/links";
import Emblem from "@/components/ui/Emblem";
import StarRule from "@/components/ui/StarRule";
import SocialIcons from "@/components/ui/SocialIcons";

export default function MobileMenu({ isOpen, onClose }) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          animate={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.6, ease: [0.7, 0, 0.2, 1] }}
          id="mobile-nav-menu"
          className="fixed inset-0 z-40 flex flex-col justify-center-safe overflow-y-auto bg-void px-6 pt-24 pb-10"
        >
          <Emblem className="pointer-events-none absolute top-1/2 -right-16 h-[78svh] w-auto -translate-y-1/2 opacity-25" />
          <nav className="relative flex flex-col">
            {navLinks.map((link, i) => (
              <motion.div
                key={link.href}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.25 + i * 0.07, duration: 0.5 }}
              >
                <Link
                  href={link.href}
                  onClick={onClose}
                  className="block py-3 font-engraved text-[1.65rem] leading-tight tracking-[0.04em] text-bone uppercase transition-colors duration-300 hover:text-ember"
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
          </nav>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="relative mt-8"
          >
            <StarRule className="mb-6" />
            <SocialIcons size="lg" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
