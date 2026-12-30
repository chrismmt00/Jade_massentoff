import ScrollReveal from "@/components/ui/ScrollReveal";
import SectionTitle from "@/components/ui/SectionTitle";
import SocialIcons from "@/components/ui/SocialIcons";
import StarRule from "@/components/ui/StarRule";

const availableFor = [
  "Live Performances (Concerts, Showcases, Private Events)",
  "Featured Vocal Appearances",
  "Songwriting & Melody Arrangement",
  "Studio Sessions",
  "Creative & Visual Collaborations",
  "Interviews & Media Appearances",
  "Brand Partnerships & Sponsored Campaigns",
];

const pleaseInclude = [
  "Event or Session Date",
  "Location (if applicable)",
  "Type of Engagement",
  "Budget Range",
  "Project Details / Creative Brief",
];

const row = "grid gap-6 border-t border-steel py-14 md:grid-cols-[1fr_2fr] md:gap-[5vw] md:py-20";
const heading = "font-engraved text-2xl leading-snug text-bone md:text-3xl";

export default function ContactPage() {
  return (
    <main className="relative z-10 px-6 md:px-[6vw]">
      <section
        data-creature="0.82 0.39 0.3 1"
        data-creature-sm="0.76 0.24 0.62 0.9"
        className="flex min-h-[92svh] flex-col justify-end pt-32 pb-16"
      >
        <SectionTitle as="h1" size="text-[clamp(4.5rem,23vw,8rem)] md:text-[clamp(8rem,19vw,17rem)]">
          Contact
        </SectionTitle>
        <ScrollReveal delay={0.2}>
          <p className="metal-text mt-8 max-w-3xl font-engraved text-[clamp(1.5rem,3.4vw,2.75rem)] leading-tight">
            For Those Who Understand the Power of Presence.
          </p>
        </ScrollReveal>
      </section>

      <div data-creature="0.12 0.62 0.3 0.28" data-creature-sm="0.9 0.6 0.6 0.14">
        <ScrollReveal className={row}>
          <h2 className={heading}>Booking Jade Massentoff</h2>
          <div className="max-w-2xl space-y-5 text-xl">
            <p>
              Jade Massentoff is available for select bookings and high-level creative
              collaborations. Each engagement is intentionally curated to align with her artistic
              vision, brand integrity, and audience experience.
            </p>
            <p>
              Jade accepts a limited number of engagements per quarter to ensure every performance
              and partnership receives her full creative attention.
            </p>
          </div>
        </ScrollReveal>

        <div className={row}>
          <h3 className={`${heading} text-ember!`}>Available For</h3>
          <div>
            <ul>
              {availableFor.map((item, i) => (
                <li key={item}>
                  <ScrollReveal delay={i * 0.05}>
                    <p className="border-b border-steel py-4 font-engraved text-[clamp(1.15rem,2vw,1.6rem)] leading-snug text-bone">
                      {item}
                    </p>
                  </ScrollReveal>
                </li>
              ))}
            </ul>
            <p className="mt-10 max-w-2xl text-xl">
              Jade brings a commanding stage presence, disciplined sensuality, and refined artistry
              to every room she enters. All collaborations must align with her creative direction
              and long-term brand vision.
            </p>
          </div>
        </div>

        <ScrollReveal className={row}>
          <h3 className={`${heading} text-ember!`}>Booking Inquiries</h3>
          <div>
            <p className="text-xl">
              For availability, rates, and detailed proposals, please contact:
            </p>
            <p className="mt-4">
              <span className="label block text-chrome">Email: </span>
              <a
                href="mailto:Massentoffmusic@gmail.com"
                className="inline-block py-3 font-engraved text-[clamp(1.05rem,3.1vw,2.6rem)] leading-tight text-bone transition-colors duration-300 hover:text-ember"
              >
                Massentoffmusic@gmail.com
              </a>
            </p>

            <p className="label mt-10 text-chrome">Please Include:</p>
            <ul className="mt-3 grid gap-x-10 gap-y-2 text-xl sm:grid-cols-2">
              {pleaseInclude.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="text-ember" aria-hidden="true">
                    •
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </ScrollReveal>
      </div>

      <ScrollReveal className="flex flex-col items-center border-t border-steel pt-20 text-center">
        <p className="font-engraved text-[clamp(1.3rem,3vw,2.4rem)] leading-tight text-bone uppercase">
          Serious, professional inquiries only.
        </p>
        <p className="mt-2 font-engraved text-[clamp(1.1rem,2.2vw,1.75rem)] text-ember uppercase">
          Alignment is required.
        </p>
        <StarRule className="my-10" />
        <p className="label mb-2 text-chrome">Connect</p>
        <SocialIcons size="lg" />
      </ScrollReveal>
    </main>
  );
}
