import Image from "next/image";
import SectionTitle from "@/components/ui/SectionTitle";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { images } from "@/lib/images";
import { supportLinks } from "@/lib/links";

export const metadata = {
  title: "Invest in the Journey | Jade Massentoff",
  description: "Support Jade Massentoff through Venmo, Cash App, or her Amazon Wishlist.",
};

export default function InvestInTheJourneyPage() {
  const portrait = images.burgundyStudio;

  return (
    <main
      data-creature="0.5 0.36 0.3 0.4"
      data-creature-sm="0.86 0.2 0.6 0.4"
      className="relative z-10 grid gap-14 px-6 pt-32 pb-8 md:min-h-svh md:grid-cols-[1.25fr_1fr] md:gap-[6vw] md:px-[6vw] md:pt-0"
    >
      <div className="self-center md:pt-28">
        <SectionTitle as="h1" size="text-[clamp(3.75rem,8.6vw,8.5rem)]">
          Invest in the Journey
        </SectionTitle>
        <ScrollReveal delay={0.2}>
          <p className="mt-8 text-xl text-bone">Support Jade Massentoff’s music and creative work.</p>
          <ul className="mt-6 max-w-lg">
            {supportLinks.map(({ href, label }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="row-link text-2xl!"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </ScrollReveal>
      </div>

      <div className="mx-auto w-full max-w-md">
        <div className="hang-swing" style={{ "--delay": "-2s", "--drop": 16 }}>
          <div className="hang-chains hidden md:flex" aria-hidden="true">
            <i />
            <i />
          </div>
          <div className="frame">
            <Image
              {...portrait}
              alt={portrait.alt}
              loading="eager"
              sizes="(max-width: 767px) calc(100vw - 3rem), 448px"
              className="h-auto w-full"
            />
          </div>
        </div>
      </div>
    </main>
  );
}
