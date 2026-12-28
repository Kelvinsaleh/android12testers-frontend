import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckIcon, UsersIcon, SmartphoneIcon, MessageSquareIcon } from "@/components/icons";
import { CtaBanner } from "@/components/cta-banner";
import { SectionHeading } from "@/components/section-heading";
import { siteConfig } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Android App Testing Service | Android Testers",
  description: "Professional Android app testing service with real device testers. Hire Android application testers for beta testing and collect genuine feedback on your app.",
  keywords: [
    "Android app testing service",
    "Android application testers",
    "Android app beta testing",
    "Hire Android testers",
    "Real Android device testing",
    "Mobile app testing service",
  ],
  alternates: { canonical: "/android-app-testing" },
};

const features = [
  {
    icon: <UsersIcon />,
    title: "Real human testers",
    description: "Our testers are real people using actual Android devices, not automated scripts or emulators.",
  },
  {
    icon: <SmartphoneIcon />,
    title: "Real device testing",
    description: "Test your app on genuine Android hardware to catch device-specific issues that emulators miss.",
  },
  {
    icon: <MessageSquareIcon />,
    title: "Genuine feedback",
    description: "Testers provide real feedback on usability, bugs, and user experience to help improve your app.",
  },
];

const benefits = [
  "12 coordinated human testers for each campaign",
  "15-day testing window for thorough evaluation",
  "Real Android device testing on actual hardware",
  "Genuine user feedback and bug reports",
  "Setup verification before payment",
  "Completion summary for your records",
];

const useCases = [
  {
    title: "Google Play production access",
    description: "Meet the closed-testing requirements for qualifying new personal developer accounts with 12 testers over 14 consecutive days.",
  },
  {
    title: "Pre-release beta testing",
    description: "Get real user feedback before launching your app to the public. Identify usability issues and bugs early.",
  },
  {
    title: "Device compatibility testing",
    description: "Test your app on real Android devices to catch device-specific compatibility issues that emulators might miss.",
  },
];

const faqs = [
  {
    question: "Can I hire people to test my Android application?",
    answer: "Yes, you can hire Android testers through our service. We provide 12 human testers who will genuinely use your app and provide feedback during the testing campaign.",
  },
  {
    question: "What is Android app beta testing?",
    answer: "Android app beta testing is the process of releasing your app to a limited group of testers before making it available to the public. This helps identify bugs, usability issues, and gather feedback to improve the app.",
  },
  {
    question: "Do you use real Android devices for testing?",
    answer: "Yes, our testers use real Android devices for testing, not emulators. This helps catch device-specific issues and provides more accurate feedback on real-world performance.",
  },
  {
    question: "How do I prepare my app for testing?",
    answer: "Prepare a stable build of your app, create a closed-testing track in Google Play Console, add our tester email addresses, make the app available to Kenya, publish the release, and share the opt-in link with us.",
  },
  {
    question: "What kind of feedback will I receive?",
    answer: "Testers provide genuine feedback on app functionality, user experience, bugs, crashes, and usability issues. You receive a completion summary with the testing activity and feedback collected during the campaign.",
  },
  {
    question: "How much does Android app testing cost?",
    answer: "Our standard testing campaign costs $10 USD for 12 testers over a 15-day period. This is a one-time payment with no subscription or recurring charges.",
  },
];

export default function AndroidAppTestingPage() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Android App Testing Service",
    description: "Professional Android app testing service with real device testers and genuine feedback.",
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
          <span className="eyebrow">Android app testing service</span>
          <h1>Hire Android Testers for Real Device App Testing</h1>
          <p>
            Professional Android app testing service with real device testers. Get genuine feedback from 12 human
            testers using actual Android devices during a 15-day campaign.
          </p>
          <div className="hero-actions">
            <Link className="button button-dark" href="/sign-in">
              Start Your Testing Campaign <ArrowUpRight />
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
            eyebrow="Why real testing matters"
            title="Test on real devices with real users"
            description="Emulators and automated tests have their place, but nothing replaces human testing on actual hardware."
          />
          <div className="feature-grid">
            {features.map((feature) => (
              <article className="feature-card" key={feature.title}>
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <SectionHeading
            eyebrow="Service benefits"
            title="What you get with our testing service"
          />
          <div className="prose" style={{ maxWidth: 800, margin: "0 auto" }}>
            <ul>
              {benefits.map((benefit) => (
                <li key={benefit}>{benefit}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section section-white">
        <div className="container">
          <SectionHeading
            eyebrow="Use cases"
            title="When to use our Android testing service"
          />
          <div className="feature-grid">
            {useCases.map((useCase) => (
              <article className="feature-card" key={useCase.title}>
                <h3>{useCase.title}</h3>
                <p>{useCase.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-white" style={{ paddingTop: 0 }}>
        <div className="container">
          <SectionHeading
            eyebrow="Common questions"
            title="Frequently asked questions about Android app testing"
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
        title="Find Testers for Your Android App"
        description="Get genuine feedback from real Android device testers."
      />
    </>
  );
}
