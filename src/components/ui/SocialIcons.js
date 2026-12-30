import { FaInstagram, FaSpotify, FaYoutube } from "react-icons/fa6";
import { socialLinks } from "@/lib/links";

const icons = [
  { icon: FaInstagram, href: socialLinks.instagram, label: "Instagram" },
  { icon: FaSpotify, href: socialLinks.spotify, label: "Spotify" },
  { icon: FaYoutube, href: socialLinks.youtube, label: "YouTube" },
];

const sizes = {
  sm: "text-lg",
  md: "text-xl",
  lg: "text-3xl",
};

export default function SocialIcons({ size = "sm" }) {
  return (
    <div className="-mx-2.5 flex items-center">
      {icons.map(({ icon: Icon, href, label }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          className={`${sizes[size]} flex min-h-11 min-w-10 items-center justify-center px-2.5 text-chrome transition duration-300 hover:-translate-y-0.5 hover:text-ember`}
        >
          <Icon />
        </a>
      ))}
    </div>
  );
}
