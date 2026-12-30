import { FaSpotify, FaYoutube, FaAmazon } from "react-icons/fa6";
import { SiApplemusic, SiTidal } from "react-icons/si";
import { socialLinks } from "@/lib/links";

const platforms = [
  { icon: FaSpotify, href: socialLinks.spotify, label: "Spotify" },
  { icon: SiApplemusic, href: socialLinks.appleMusic, label: "Apple Music" },
  { icon: SiTidal, href: socialLinks.tidal, label: "Tidal" },
  { icon: FaYoutube, href: socialLinks.youtube, label: "YouTube" },
  { icon: FaAmazon, href: socialLinks.amazonShop, label: "Amazon" },
];

// "list" is a stack of rows, "row" sits side by side, "compact" is for the footer.
export default function StreamingLinks({ variant = "compact" }) {
  if (variant === "compact") {
    return (
      <div className="flex flex-wrap gap-x-6">
        {platforms.map(({ icon: Icon, href, label }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-11 items-center gap-2 text-chrome transition-colors duration-300 hover:text-ember"
          >
            <Icon className="text-base" />
            <span>{label}</span>
          </a>
        ))}
      </div>
    );
  }

  return (
    <div className={variant === "row" ? "grid text-left sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-5" : ""}>
      {platforms.map(({ icon: Icon, href, label }) => (
        <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="row-link">
          <Icon />
          {label}
        </a>
      ))}
    </div>
  );
}
