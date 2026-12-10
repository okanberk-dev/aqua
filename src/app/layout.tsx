import type { Metadata, Viewport } from "next";
import { preload } from "react-dom";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CallButton } from "@/components/layout/CallButton";
import { LeadProvider } from "@/components/forms/LeadProvider";
import { site } from "@/lib/site";
import { siteUrl } from "@/lib/url";
import { JsonLd } from "@/components/seo/JsonLd";
import { organization, website } from "@/lib/schema";
import { CompareBar } from "@/components/apartments/CompareBar";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${site.name} – lakeside apartments in ${site.location.city}`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  category: "real estate",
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
  openGraph: {
    title: site.name,
    description: site.description,
    type: "website",
    siteName: site.name,
    locale: "en_GB",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  preload("/fonts/jetbrains-mono-latin-wght-normal.woff2", {
    as: "font",
    type: "font/woff2",
    crossOrigin: "anonymous",
  });

  return (
    <html lang="en-GB" className="h-full">
      <body className="flex min-h-full flex-col">
        <LeadProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-sm focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
          >
            Skip to content
          </a>
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
          <CallButton />
          <CompareBar />
          <JsonLd data={[organization(), website()]} />
        </LeadProvider>
      </body>
    </html>
  );
}
