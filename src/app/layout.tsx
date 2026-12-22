import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { CompareBar } from "@/components/homes/CompareBar";
import { LeadProvider } from "@/components/forms/LeadProvider";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { JsonLd } from "@/components/seo/JsonLd";
import { organization, website } from "@/lib/schema";
import { site } from "@/lib/site";
import { siteUrl } from "@/lib/url";

const besley = localFont({
  src: "../fonts/besley-latin.woff2",
  weight: "400 900",
  variable: "--font-besley",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});
const cabin = localFont({
  src: "../fonts/cabin-latin.woff2",
  weight: "400 700",
  variable: "--font-cabin",
  display: "swap",
  adjustFontFallback: "Arial",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `New flats by Blue Lake in ${site.location.city} | ${site.name}`, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  category: "real estate",
  publisher: site.developer.name,
  formatDetection: { telephone: false, address: false, email: false, date: false },
  robots: { index: true, follow: true, googleBot: { "max-snippet": -1, "max-image-preview": "large", "max-video-preview": -1 } },
  other: {
    "geo.region": site.location.country,
    "geo.placename": site.location.city,
    ...(site.location.geo
      ? {
          "geo.position": `${site.location.geo.lat};${site.location.geo.lng}`,
          ICBM: `${site.location.geo.lat}, ${site.location.geo.lng}`,
        }
      : {}),
  },
};

export const viewport: Viewport = { themeColor: "#ffffff", colorScheme: "light" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" data-scroll-behavior="smooth" className={`${besley.variable} ${cabin.variable} h-full`}>
      <body className="flex min-h-full flex-col">
        <LeadProvider>
          <a href="#main" className="btn btn-solid sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50">
            Skip to content
          </a>
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
          <CompareBar />
          <JsonLd data={[organization(), website()]} />
        </LeadProvider>
      </body>
    </html>
  );
}
