import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckIcon, UsersIcon, CalendarIcon, AlertCircleIcon } from "@/components/icons";
import { CtaBanner } from "@/components/cta-banner";
import { SectionHeading } from "@/components/section-heading";
import { siteConfig } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "12 Testers for Google Play | Android Testers",
  description: "Find 12 testers for Google Play closed testing. Hire 12 Android testers to complete your 14-day testing requirement and prepare for production access.",
  keywords: [
    "12 testers for Google Play",
    "Google Play 12 testers requirement",
    "Find 12 testers for Google Play",
    "Hire 12 Android testers",
    "Google Play closed testing 12 testers",
  ],
  alternates: { canonical: "/google-play-12-testers" },
};

const requirements = [
  {
    icon: <UsersIcon />,
    title: "12 human testers",
    description: "Google Play requires at least 12 testers for qualifying new personal developer accounts. We provide exactly 12 coordinated human tester accounts.",
  },
  {
    icon: <CalendarIcon />,
    title: "14 consecutive days",
    description: "The 12 testers must remain opted in continuously for at least 14 days. We run a 15-day campaign to provide one additional day of margin.",
  },
  {
    icon: <AlertCircleIcon />,
    title: "Account eligibility",
    description: "This requirement applies to qualifying personal developer accounts created after 13 November 2023. Check your specific account requirements.",
  },
];

const whyChooseUs = [
  "Coordinated group of 12 verified tester accounts",
  "15-day campaign window with continuity monitoring",
  "Setup verification before payment is requested",
  "Completion summary for your records",
  "Transparent pricing with no hidden fees",
  "You maintain full control of your Play Console",
];

const faqs = [
  {
    question: "How many testers does Google Play require?",
    answer: "For qualifying personal developer accounts created after 13 November 2023, Google Play requires at least 12 testers to remain opted in to a closed test continuously for at least 14 days before applying for production access. This requirement may not apply to all developer accounts.",
  },
  {
    question: "Where can I find 12 testers for Google Play?",
    answer: "Android Testers provides a coordinated group of 12 human tester accounts who will opt in to your closed test and participate throughout the campaign. We handle the recruitment and coordination so you can focus on your app.",
  },
  {
    question: "Can I hire 12 Android testers?",
    answer: "Yes, you can hire 12 Android testers through our service. We provide 12 human tester accounts who will genuinely participate in your closed testing campaign, not just install the app and disappear.",
  },
  {
    question: "How long must Google Play closed testing last?",
    answer: "For eligible accounts, Google Play requires at least 14 consecutive days of continuous opt-in from at least 12 testers. We run a 15-day campaign to provide a buffer day and ensure the requirement is met.",
  },
  {
    question: "What happens if a tester opts out?",
    answer: "The continuous opt-in requirement can be affected if a tester opts out. We coordinate check-ins and ask testers to report any interruptions. An interrupted tester may need a fresh continuous period to count toward the requirement.",
  },
  {
    question: "Does this apply to all Google Play developer accounts?",
    answer: "No. The 12-tester and 14-day requirement applies to qualifying new personal developer accounts created after 13 November 2023. Organization accounts and older personal accounts may have different requirements. Check your specific Play Console for your account's requirements.",
  },
];

export default function GooglePlay12TestersPage() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "12 Testers for Google Play Closed Testing",
    description: "Hire 12 Android testers to complete Google Play's closed testing requirement for production access.",
    provider: {
      "@type": "Organization",
      name: "Android Testers",
      url: siteConfig.url,
    },
    offers: {
      "@type": "Offer",
      price: "10.00",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema).replace(/</g, "\\u003c") }}
      />
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Google Play 12 testers requirement</span>
          <h1>Find 12 Testers for Google Play Closed Testing</h1>
          <p>
            Hire 12 Android testers to complete your Google Play closed testing requirement. We provide a
            coordinated group of 12 human testers for a 15-day campaign to help you prepare for production access.
          </p>
          <div className="hero-actions">
            <Link className="button button-dark" href="/sign-in">
              Get Your 12 Testers <ArrowUpRight />
            </Link>
            <Link className="button button-outline" href="/how-it-works">
              See how it works
            </Link>
          </div>
        </div>
      </section>

      <section className="section section-white">
        <div className="container">
          <SectionHeading
            eyebrow="Understanding the requirement"
            title="Google Play's 12-tester and 14-day rule"
            description="For qualifying new personal developer accounts, Google Play requires specific testing activity before production access."
          />
          <div className="feature-grid">
            {requirements.map((req) => (
              <article className="feature-card" key={req.title}>
                <div className="feature-icon">{req.icon}</div>
                <h3>{req.title}</h3>
                <p>{req.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <SectionHeading
            eyebrow="Why choose Android Testers"
            title="A reliable way to meet the tester requirement"
          />
          <div className="prose" style={{ maxWidth: 800, margin: "0 auto" }}>
            <ul>
              {whyChooseUs.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section section-white">
        <div className="container">
          <SectionHeading
            eyebrow="Important eligibility note"
            title="Check your specific account requirements"
            description="The 12-tester requirement does not apply to every Google Play developer account."
          />
          <div className="split-panel">
            <div>
              <p>
                This requirement applies to qualifying personal developer accounts created after 13 November 2023.
                Organization accounts and older personal accounts may have different requirements. Always check your
                specific Play Console for the exact requirements that apply to your account.
              </p>
              <p>
                Android Testers can help you meet the testing requirement if it applies to your account, but we do
                not guarantee production access. Google evaluates your app, developer account, test quality, and
                production-access answers independently.
              </p>
            </div>
            <aside className="note-panel">
              <h3>Check your Play Console</h3>
              <p>
                Log in to your Google Play Console and navigate to the production access section to see the specific
                requirements that apply to your developer account.
              </p>
              <Link
                href="/guides/google-play-closed-testing-requirements"
                className="button-link"
                style={{ marginTop: 16, display: "inline-block" }}
              >
                Read the full requirements guide <ArrowUpRight style={{ width: 14, height: 14 }} />
              </Link>
            </aside>
          </div>
        </div>
      </section>

      <section className="section section-white" style={{ paddingTop: 0 }}>
        <div className="container">
          <SectionHeading
            eyebrow="Common questions"
            title="Frequently asked questions about 12 testers"
          />
          <div className="faq-list">
            {faqs.map((faq) => (
              <article className="faq-item" key={faq.question}>
                <h3>{faq.question}</h3>
                <p>{faq.answer}</p>
              </article>
            ))}
          </div>
          <div style={{ marginTop: 24 }}>
            <Link className="button button-outline" href="/faq">
              View all questions <ArrowUpRight />
            </Link>
          </div>
        </div>
      </section>

      <CtaBanner
        title="Get Your 12 Android Testers"
        description="Start your 15-day testing campaign with coordinated human testers."
      />
    </>
  );
}
