import ScrollReveal from "@/components/ui/ScrollReveal";
import SectionTitle from "@/components/ui/SectionTitle";
import StreamingLinks from "@/components/ui/StreamingLinks";

export default function CTASection() {
  return (
    <section
      data-creature="0.5 0.24 0.34 1"
      data-creature-sm="0.5 0.22 0.66 1"
      className="relative z-10 flex min-h-[115svh] flex-col items-center justify-end px-6 pt-[62svh] pb-16 text-center md:px-[6vw]"
    >
      <SectionTitle align="center" size="text-[clamp(3rem,9.4vw,9rem)]">
        Experience the Sound
      </SectionTitle>
      <div className="relative isolate mt-6 flex w-full flex-col items-center">
        {/* Keeps the links readable when the creature drifts behind them */}
        <div
          aria-hidden="true"
          className="absolute -inset-x-6 -top-4 -bottom-10 -z-10 bg-void/85 blur-2xl"
        />
        <ScrollReveal delay={0.15}>
          <p className="label text-base text-chrome">Available on all platforms</p>
        </ScrollReveal>
        <ScrollReveal delay={0.25} className="mt-8 w-full max-w-6xl">
          <StreamingLinks variant="row" />
        </ScrollReveal>
      </div>
    </section>
  );
}
