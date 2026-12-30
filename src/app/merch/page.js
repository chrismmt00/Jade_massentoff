import { images } from "@/lib/images";
import { socialLinks } from "@/lib/links";
import BladeButton from "@/components/ui/BladeButton";
import ComingSoon from "@/components/ui/ComingSoon";

export default function MerchPage() {
  return (
    <main>
      <ComingSoon
        image={images.leatherStudio}
        position="object-[33%_12%] md:object-[42%_12%]"
        tint="radial-gradient(ellipse 34% 62% at 44% 38%, #c9c4be 0%, #7b2a2e 62%, #1b0507 100%)"
        eyebrow="Official Merchandise"
        title="Merch"
        status="Coming Soon"
        actions={
          <>
            <BladeButton href={socialLinks.amazonShop} external>
              Amazon Shop
            </BladeButton>
            <BladeButton href={socialLinks.instagram} variant="outline" external>
              Follow for Updates
            </BladeButton>
          </>
        }
      >
        Official Jade Massentoff merchandise dropping soon. Check out the Amazon Shop in the
        meantime.
      </ComingSoon>
    </main>
  );
}
