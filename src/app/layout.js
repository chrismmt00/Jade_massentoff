import { pinyonScript, raleway } from "@/lib/fonts";
import { images } from "@/lib/images";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { AudioProvider } from "@/components/layout/AudioProvider";
import SiteIntro from "@/components/layout/SiteIntro";
import MusicPlayer from "@/components/layout/MusicPlayer";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");

const description =
  "Official website of Jade Massentoff - Theatrical R&B artist. Music, tour dates, and merch.";
const shareImage = images.seatedGlasses;

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: "Jade Massentoff",
  description,
  openGraph: {
    title: "Jade Massentoff",
    description,
    images: [
      {
        url: shareImage.src,
        width: shareImage.width,
        height: shareImage.height,
        alt: shareImage.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jade Massentoff",
    description,
    images: [shareImage.src],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${pinyonScript.variable} ${raleway.variable} antialiased`}
      >
        <AudioProvider>
          <SiteIntro />
          <Header />
          {children}
          <Footer />
          <MusicPlayer />
        </AudioProvider>
      </body>
    </html>
  );
}
