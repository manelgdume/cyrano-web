import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Outfit } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "./site";

const outfit = Outfit({ variable: "--font-outfit", subsets: ["latin"] });
const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"] });

const title = "Cyrano: your agents write, you sign";
const description =
  "A desktop app for running several coding agents at once, each on its own branch, with the models you choose. Open source, no account, no telemetry.";

export const metadata: Metadata = {
  // Where other sites find the picture of a link to this one.
  metadataBase: new URL(SITE_URL),
  title,
  description,
  openGraph: { title, description, type: "website", locale: "en_US", siteName: "Cyrano" },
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
