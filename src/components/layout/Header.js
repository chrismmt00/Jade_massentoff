"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll, useSpring } from "motion/react";
import { useScrollPosition } from "@/hooks/useScrollPosition";
import { navLinks } from "@/lib/links";
import Emblem from "@/components/ui/Emblem";
import SocialIcons from "@/components/ui/SocialIcons";
import MobileMenu from "./MobileMenu";

export default function Header() {
  const { isScrolled } = useScrollPosition();
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const { scrollYProgress } = useScroll();
  const bleed = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
          isScrolled || mobileOpen ? "bg-void/90" : "bg-linear-to-b from-void/80 to-transparent"
        }`}
      >
        <nav className="mx-auto flex items-center justify-between gap-4 px-5 py-2 md:px-8 2xl:px-[4vw]">
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="group flex min-h-12 items-center gap-3"
          >
            <Emblem className="h-11 w-auto transition-transform duration-500 group-hover:-translate-y-0.5" />
            <span className="font-engraved text-base tracking-[0.08em] whitespace-nowrap text-bone uppercase md:max-lg:hidden">
              Jade Massentoff
            </span>
          </Link>

          <div className="hidden items-center gap-5 md:flex lg:gap-8">
            {navLinks.map((link) => {
              const current = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={current ? "page" : undefined}
                  className={`group relative flex min-h-11 items-center font-engraved text-sm tracking-[0.08em] whitespace-nowrap uppercase transition-colors duration-300 hover:text-white ${
                    current ? "text-white" : "text-chrome"
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute bottom-1.5 left-0 h-px w-full origin-left bg-ember transition-transform duration-500 group-hover:scale-x-100 ${
                      current ? "" : "scale-x-0"
                    }`}
                  />
                </Link>
              );
            })}
          </div>

          <div className="hidden md:block">
            <SocialIcons size="sm" />
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="relative z-50 -mr-2 flex h-12 w-12 flex-col items-center justify-center gap-1.5 md:hidden"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
          >
            <span
              className={`h-px w-7 bg-bone transition-all duration-300 ${
                mobileOpen ? "translate-y-[7px] rotate-45" : ""
              }`}
            />
            <span
              className={`h-px w-7 bg-ember transition-all duration-300 ${mobileOpen ? "opacity-0" : ""}`}
            />
            <span
              className={`h-px w-7 bg-bone transition-all duration-300 ${
                mobileOpen ? "-translate-y-[7px] -rotate-45" : ""
              }`}
            />
          </button>
        </nav>
        {/* Reading progress, as a line of blood */}
        <motion.div
          style={{ scaleX: bleed }}
          className="h-px origin-left bg-linear-to-r from-blood to-ember"
          aria-hidden="true"
        />
      </header>

      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
