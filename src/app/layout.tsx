import type { Metadata, Viewport } from "next";
import { preload } from "react-dom";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CallButton } from "@/components/layout/CallButton";
import { LeadProvider } from "@/components/forms/LeadProvider";
import { site } from "@/lib/site";
import { siteUrl } from "@/lib/url";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${site.brand} Residence – ${site.tagline}`,
    template: `%s · ${site.brand} Residence`,
  },
  description: site.description,
  openGraph: {
    title: `${site.brand} Residence`,
    description: site.description,
    type: "website",
    siteName: `${site.brand} Residence`,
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
    <html lang="en" className="h-full">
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
        </LeadProvider>
      </body>
    </html>
  );
}
