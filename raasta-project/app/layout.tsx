import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import { Analytics } from "@/components/analytics";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://raasta.pk";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "raasta | Legal & Property Guidance for Overseas Pakistanis",
  description: "Understand inheritance, property transfer, power of attorney, and legal processes in Pakistan. Join the raasta waitlist.",
  applicationName: "raasta",
  keywords: ["Pakistan property", "overseas Pakistani", "inheritance Pakistan", "power of attorney Pakistan", "property transfer Pakistan"],
  alternates: { canonical: "/" },
  openGraph: {
    title: "raasta | Legal & Property Guidance for Overseas Pakistanis",
    description: "Navigate Pakistan's legal and property processes from anywhere in the world.",
    url: siteUrl,
    siteName: "raasta",
    locale: "en_GB",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "raasta - Pakistan case navigation for overseas Pakistanis" }],
  },
  twitter: { card: "summary_large_image", title: "raasta | Pakistan legal & property guidance", description: "Clear next steps for overseas Pakistanis.", images: ["/opengraph-image"] },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#ffffff" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const plausibleDomain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans">
        {children}
        <Analytics />
        {plausibleDomain ? <>
          <Script id="plausible-init" strategy="beforeInteractive" dangerouslySetInnerHTML={{ __html: "window.plausible=window.plausible||function(){(window.plausible.q=window.plausible.q||[]).push(arguments)}" }} />
          <Script defer data-domain={plausibleDomain} src="https://plausible.io/js/script.tagged-events.js" strategy="afterInteractive" />
        </> : null}
      </body>
    </html>
  );
}
