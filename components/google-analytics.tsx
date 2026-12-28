import Script from "next/script";

export function GoogleAnalytics({ measurementId }: { measurementId?: string }) {
  if (!measurementId) {
    return null;
  }

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtm.js?id=${measurementId}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
        `}
      </Script>
    </>
  );
}

// Event tracking functions
export function trackEvent(eventName: string, parameters?: Record<string, string | number>) {
  if (typeof window !== "undefined" && (window as any).gtag) {
    (window as any).gtag("event", eventName, parameters);
  }
}

export function trackPageView(pagePath: string, pageTitle?: string) {
  if (typeof window !== "undefined" && (window as any).gtag) {
    (window as any).gtag("event", "page_view", {
      page_path: pagePath,
      page_title: pageTitle,
    });
  }
}

export function trackRegistration() {
  trackEvent("sign_up", {
    method: "Google",
  });
}

export function trackCampaignCreation() {
  trackEvent("campaign_create", {
    item_name: "Android Testing Campaign",
  });
}

export function trackCheckoutInitiation(campaignId: string) {
  trackEvent("begin_checkout", {
    transaction_id: campaignId,
    value: 10,
    currency: "USD",
  });
}

export function trackPurchase(campaignId: string, value: number = 10) {
  trackEvent("purchase", {
    transaction_id: campaignId,
    value: value,
    currency: "USD",
  });
}
