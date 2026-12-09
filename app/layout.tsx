import type { Metadata, Viewport } from "next";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource-variable/inter-tight";
import "@fontsource-variable/geist-mono";
import "./globals.css";

const SITE = "https://josepkingsley.netlify.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  alternates: { canonical: "/" },
  title: "Josep Kingsley | Crypto community growth strategist",
  keywords: [
    "Josep Kingsley", "crypto community manager", "Web3 community growth", "community growth strategist",
    "Discord community manager", "Telegram community manager", "Web3 moderator", "Frenlore", "Falcon", "Mitooshi",
  ],
  authors: [{ name: "Josep Kingsley", url: SITE }],
  creator: "Josep Kingsley",
  description:
    "I build and grow Web3 communities on Discord, Telegram and X. 600 → 3,000+ members, 400% DAU, real numbers.",
  openGraph: {
    title: "Josep Kingsley",
    description: "Crypto community growth strategist · Partner at Mitooshi · Safary Club Cohort 1",
    type: "profile",
    url: SITE,
    siteName: "Josep Kingsley",
  },
  twitter: { card: "summary_large_image", creator: "@josepkingsley", site: "@josepkingsley" },
};

const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Josep Kingsley",
  url: SITE,
  image: `${SITE}/opengraph-image.png`,
  jobTitle: "Crypto community growth strategist",
  description: "Builds and grows Web3 communities on Discord, Telegram and X.",
  worksFor: [
    { "@type": "Organization", name: "Falcon" },
    { "@type": "Organization", name: "Mitooshi", url: "https://mitooshi.com" },
  ],
  founder: { "@type": "Organization", name: "Frenlore", url: "https://frenlore.netlify.app" },
  knowsAbout: ["Web3 community management", "Community growth", "Discord", "Telegram", "Crypto moderation", "Front-end development"],
  sameAs: ["https://x.com/josepkingsley", "https://linktr.ee/Josepkingsley"],
};

export const viewport: Viewport = { themeColor: "#0e0c0b" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />
        {children}
      </body>
    </html>
  );
}
