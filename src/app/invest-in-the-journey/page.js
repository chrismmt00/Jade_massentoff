import Image from "next/image";
import GlowButton from "@/components/ui/GlowButton";
import { images } from "@/lib/images";
import { supportLinks } from "@/lib/links";

export const metadata = {
  title: "Invest in the Journey | Jade Massentoff",
  description: "Support Jade Massentoff through Venmo, Cash App, or her Amazon Wishlist.",
};

export default function InvestInTheJourneyPage() {
  const portrait = images.burgundyStudio;

  return (
    <main className="relative overflow-hidden px-6 pt-28 pb-8 md:pt-36 md:pb-16">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(255,45,45,0.13),_transparent_65%)]" />
      <div className="relative mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-2 md:gap-14">
        <div className="text-center md:text-left">
          <h1 className="font-display text-5xl leading-[1.05] text-pearl neon-glow-magenta sm:text-6xl lg:text-7xl">
            Invest in the Journey
          </h1>
          <p className="mt-5 font-body text-base leading-relaxed text-pearl-dim">
            Support Jade Massentoff’s music and creative work.
          </p>
          <ul className="mx-auto mt-8 flex w-full max-w-xs flex-col gap-3 md:mx-0">
            {supportLinks.map(({ href, label }) => (
              <li key={label}>
                <GlowButton href={href} variant="outline" className="w-full" external>
                  {label}
                </GlowButton>
              </li>
            ))}
          </ul>
        </div>
        <Image
          {...portrait}
          alt={portrait.alt}
          sizes="(max-width: 767px) calc(100vw - 3rem), (max-width: 1100px) 45vw, 484px"
          className="mx-auto h-auto w-full max-w-md rounded-2xl border border-pearl/15"
        />
      </div>
    </main>
  );
}
