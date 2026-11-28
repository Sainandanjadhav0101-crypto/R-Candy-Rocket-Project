import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { site } from "@/data/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: `%s | ${site.shortTitle}`,
  },
  description: site.description,
  applicationName: site.shortTitle,
  keywords: [
    "rocket propulsion",
    "aerospace engineering",
    "student research project",
    "De Laval nozzle",
    "compressible flow",
    "combustion science",
    "thermodynamics",
    "measurement uncertainty",
    "engineering safety",
    "R-Candy",
  ],
  authors: [{ name: "R-Candy Rocket Project Team", url: site.githubProfile }],
  creator: site.githubUser,
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.shortTitle,
    title: site.title,
    description: site.description,
    locale: "en",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "R-Candy Solid Propellant Rocket — Experimental Aerospace Engineering Project" }],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: ["/og-image.png"],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#03070f",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="bg-space-950">
      <body className="min-h-screen antialiased">
        <a
          href="#main-content"
          className="sr-only z-50 rounded-md bg-accent px-4 py-2 font-semibold text-space-950 focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
