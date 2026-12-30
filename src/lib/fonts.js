import { Allison, Antonio, Cinzel, EB_Garamond } from "next/font/google";

// Engraved capitals: the name, navigation, buttons, labels.
export const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-cinzel",
  display: "swap",
});

// Tall and narrow: section titles, set in blood red.
export const antonio = Antonio({
  subsets: ["latin"],
  variable: "--font-antonio",
  display: "swap",
});

export const garamond = EB_Garamond({
  subsets: ["latin"],
  variable: "--font-garamond",
  display: "swap",
});

// The signature in the footer.
export const allison = Allison({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-allison",
  display: "swap",
});
