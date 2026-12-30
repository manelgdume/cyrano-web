import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Outfit } from "next/font/google";
import "./globals.css";
import { DESCRIPTION, SITE_URL } from "./site";

const outfit = Outfit({ variable: "--font-outfit", subsets: ["latin"] });
const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"] });

export const metadata: Metadata = {
  // Where other sites find the picture of a link to this one.
  metadataBase: new URL(SITE_URL),
  // What people search for. The slogan is in the page and in the picture.
  title: { default: "Cyrano: run coding agents in parallel, open source", template: "%s · Cyrano docs" },
  description: DESCRIPTION,
  // Each page is its own canonical address, and a link to it shows its own title and description.
  alternates: { canonical: "./" },
  openGraph: { url: "./", type: "website", locale: "en_US", siteName: "Cyrano" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#070707" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${outfit.variable} ${jetbrains.variable}`}>
      <body>{children}</body>
    </html>
  );
}
