import Link from "next/link";
import { navLinks } from "@/lib/links";
import Emblem from "@/components/ui/Emblem";
import SocialIcons from "@/components/ui/SocialIcons";
import StreamingLinks from "@/components/ui/StreamingLinks";

export default function Footer() {
  return (
    <footer
      data-creature="0.5 0.42 0.3 0.16"
      data-creature-sm="0.5 0.4 0.7 0.14"
      className="relative z-10 mt-36"
    >
      {/* The emblem breaks the line, as on the poster */}
      <div className="flex items-center" aria-hidden="true">
        <span className="h-px w-5 bg-chrome/70 md:w-[6vw]" />
        <Emblem className="mx-4 -mt-28 -mb-20 h-48 w-auto" />
        <span className="h-px flex-1 bg-chrome/70" />
      </div>

      <div className="bg-linear-to-b from-transparent to-void to-30% px-6 pt-28 pb-10 md:px-[max(6vw,2rem)]">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1.2fr]">
          <div>
            <p className="font-signature text-7xl leading-none text-bone">Jade Massentoff</p>
            <p className="mt-3 text-ash">Theatrical R&B</p>
          </div>

          <div>
            <h3 className="label mb-2 text-ember">Listen Now</h3>
            <StreamingLinks variant="compact" />
          </div>

          <div>
            <h3 className="label mb-2 text-ember">Connect</h3>
            <SocialIcons size="md" />
            <div className="mt-2 flex flex-wrap gap-x-6">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="flex min-h-11 items-center whitespace-nowrap text-chrome transition-colors duration-300 hover:text-ember"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <p className="mt-14 pr-20 text-base text-ash">
          &copy; {new Date().getFullYear()} Jade Massentoff. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
