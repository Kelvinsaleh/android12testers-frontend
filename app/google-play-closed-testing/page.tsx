import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckIcon, UsersIcon, CalendarIcon, ShieldIcon } from "@/components/icons";
import { CtaBanner } from "@/components/cta-banner";
import { SectionHeading } from "@/components/section-heading";
import { siteConfig } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Google Play Closed Testing Service | Android Testers",
  description: "Professional Google Play closed testing service with 12 Android testers. Complete your 15-day testing campaign and collect real-world app feedback.",
  keywords: [
    "Google Play closed testing service",
    "Google Play closed testing testers",
    "Google Play testing service",
    "Android app testing service",
    "Hire Android testers",
  ],
  alternates: { canonical: "/google-play-closed-testing" },
};

const benefits = [
  {
    icon: <UsersIcon />,
    title: "12 coordinated testers",
    description: "A fixed group of 12 human tester accounts joins your closed test. We coordinate participation rather than selling anonymous install counts.",
  },
  {
    icon: <CalendarIcon />,
    title: "15-day campaign window",
    description: "We plan for a 15-day participation window, one day beyond the 14-day continuous opt-in minimum for qualifying new personal developer accounts.",
  },
  {
    icon: <ShieldIcon />,
    title: "Transparent service",
    description: "You keep control of your Play Console. We do not ask for your password or promise production approval, ratings, or positive reviews.",
  },
];

const processSteps = [
  {
    num: "01",
    title: "Sign in with Google",
    description: "Create your customer account using Google sign-in. Your Play Console credentials stay with you.",
  },
  {
    num: "02",
    title: "Set up your test",
    description: "Add our 12 tester addresses, make the app available to Kenya, publish the closed-test release, and share its opt-in link.",
  },
  {
    num: "03",
    title: "Verify and pay",
    description: "Submit your app details and setup evidence. After the setup check, pay the one-time $10 campaign fee.",
  },
  {
    num: "04",
    title: "Run the 15-day campaign",
    description: "We coordinate opt-in, participation, continuity, and a completion summary for your records.",
  },
];

const faqs = [
  {
    question: "What is Google Play closed testing?",
    answer: "Google Play closed testing is a distribution method that lets you release your app to a specific group of testers before making it available to the public. Testers join through an opt-in link and provide feedback on your app's functionality and user experience.",
  },
  {
    question: "Why do I need a closed testing service?",
    answer: "For eligible personal developer accounts created after 13 November 2023, Google Play requires at least 12 testers to remain opted in to a closed test continuously for 14 days before applying for production access. Finding and coordinating 12 reliable testers can be challenging.",
  },
  {
    question: "How does your closed testing service work?",
    answer: "We provide 12 human tester accounts who will opt in to your closed test and participate throughout the 15-day campaign. You set up the test in your Play Console, we handle the tester coordination and provide a completion summary.",
  },
  {
    question: "Does this guarantee Google Play production access?",
    answer: "No. Android Testers coordinates the testing activity, but Google makes the production-access decision. Your app quality, policy compliance, test quality, and answers in the production-access application also matter.",
  },
  {
    question: "What information do I need to start?",
    answer: "You need a Google Play developer account, your app's closed-testing track created, a published test release, the 12 tester email addresses added to your tester list, and Kenya included in available countries.",
  },
];

export default function GooglePlayClosedTestingPage() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Google Play Closed Testing Service",
    description: "Professional Google Play closed testing service with 12 Android testers for a 15-day campaign.",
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
          <span className="eyebrow">Google Play closed testing service</span>
          <h1>Professional Google Play Closed Testing with 12 Android Testers</h1>
          <p>
            Get 12 coordinated human testers for your Google Play closed testing campaign. Complete a 15-day
            testing campaign and collect real-world app feedback from real Android device testers.
          </p>
          <div className="hero-actions">
            <Link className="button button-dark" href="/sign-in">
              Start Your Testing Campaign <ArrowUpRight />
            </Link>
            <Link className="button button-outline" href="/pricing">
              View pricing
            </Link>
          </div>
        </div>
      </section>

      <section className="section section-white">
        <div className="container">
          <SectionHeading
            eyebrow="Why choose our service"
            title="A defined process, not a list of empty installs"
            description="Your app is handled by people who opt in and participate in the closed test. We focus on continuity, clear setup, and genuine feedback throughout the campaign."
          />
          <div className="feature-grid">
            {benefits.map((benefit) => (
              <article className="feature-card" key={benefit.title}>
                <div className="feature-icon">{benefit.icon}</div>
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <SectionHeading
            eyebrow="How it works"
            title="From Play Console setup to a completed test"
            description="You prepare the closed-test track and keep ownership of the app. We coordinate the tester side after your setup is verified."
          />
          <div className="steps-grid">
            {processSteps.map((step) => (
              <article className="step" key={step.num}>
                <span className="step-num">{step.num}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-white">
        <div className="container">
          <SectionHeading
            eyebrow="Important to understand"
            title="Testing helps. It does not guarantee approval."
            description="For eligible personal developer accounts created after 13 November 2023, Google Play currently asks for at least 12 testers to remain opted in to a closed test continuously for 14 days before a production-access application."
          />
          <div className="check-list">
            <div className="check-item">
              <CheckIcon />
              Meet the applicable tester and time requirements.
            </div>
            <div className="check-item">
              <CheckIcon />
              Use the test to collect real feedback and improve your app.
            </div>
            <div className="check-item">
              <CheckIcon />
              Review Google Play's account-specific requirements before applying.
            </div>
          </div>
        </div>
      </section>

      <section className="section section-white" style={{ paddingTop: 0 }}>
        <div className="container">
          <SectionHeading
            eyebrow="Common questions"
            title="Frequently asked questions about our closed testing service"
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
        description="One fixed price. Twelve people. Fifteen days of coordinated participation."
      />
    </>
  );
}
