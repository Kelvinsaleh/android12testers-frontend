import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Suspense } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { WhatsAppSupport } from "@/components/whatsapp-support";
import { GoogleAnalytics } from "@/components/google-analytics";
import { PageViewTracker } from "@/components/page-view-tracker";
import { siteConfig } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Google Play Closed Testing Service | Android Testers",
    template: "%s | Android Testers",
  },
  description: "Get 12 Android testers for your Google Play closed testing campaign. Complete a 15-day testing campaign and collect real-world app feedback.",
  applicationName: siteConfig.name,
  keywords: [
    "Google Play closed testing",
    "Android app testing",
    "12 testers",
    "Google Play production access testing",
    "closed testing service",
    "Google Play testing requirements",
    "Android app testing service",
    "Closed testing participants",
    "Real Android device testing",
    "Hire Android app testers",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    title: "Google Play Closed Testing Service | Android Testers",
    description: "Get 12 Android testers for your Google Play closed testing campaign. Complete a 15-day testing campaign and collect real-world app feedback.",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Google Play Closed Testing Service | Android Testers",
    description: "Get 12 Android testers for your Google Play closed testing campaign. Complete a 15-day testing campaign and collect real-world app feedback.",
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Android Testers",
  url: siteConfig.url,
  description: siteConfig.description,
  contactPoint: {
    "@type": "ContactPoint",
    telephone: `+${siteConfig.whatsappNumber}`,
    contactType: "customer support",
    url: siteConfig.whatsappUrl,
    availableLanguage: ["English"],
  },
};

const webSiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Android Testers",
  url: siteConfig.url,
  description: siteConfig.description,
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Google Play closed-testing campaign",
  serviceType: "Human-led Android app closed testing",
  provider: { "@type": "Organization", name: "Android Testers", url: siteConfig.url },
  description: "A coordinated 15-day closed-testing campaign with 12 human testers.",
  offers: {
    "@type": "Offer",
    price: "10.00",
    priceCurrency: "USD",
  },
};

function jsonLd(value: object) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <GoogleAnalytics measurementId={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID} />
      </head>
      <body>
        <Suspense fallback={null}>
          <PageViewTracker />
        </Suspense>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
        <WhatsAppSupport />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(organizationSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(webSiteSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(serviceSchema) }} />
      </body>
    </html>
  );
}
