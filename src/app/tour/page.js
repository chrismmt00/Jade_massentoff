import { images } from "@/lib/images";
import { socialLinks } from "@/lib/links";
import BladeButton from "@/components/ui/BladeButton";
import ComingSoon from "@/components/ui/ComingSoon";

export default function TourPage() {
  return (
    <main>
      <ComingSoon
        image={images.darkAngel}
        position="object-[42%_top]"
        tint="radial-gradient(ellipse 36% 66% at 46% 38%, #c9c4be 0%, #7b2a2e 62%, #1b0507 100%)"
        eyebrow="Live Shows"
        title="Tour"
        status="Coming Soon"
        actions={
          <>
            <BladeButton href={socialLinks.instagram} external>
              Follow for Updates
            </BladeButton>
            <BladeButton href="/" variant="outline">
              Back Home
            </BladeButton>
          </>
        }
      >
        Stay tuned for upcoming tour dates and live performances. Follow on Instagram to be the
        first to know.
      </ComingSoon>
    </main>
  );
}
