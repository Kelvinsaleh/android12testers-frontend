import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import { CtaBanner } from "@/components/cta-banner";
import { siteConfig } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Google Play Closed Testing Requirements: The Complete Guide | Android Testers",
  description: "Understand Google Play's closed testing requirements, including the 12-tester and 14-day rule for qualifying new personal developer accounts.",
  alternates: { canonical: "/blog/google-play-closed-testing-requirements-complete-guide" },
};

export default function BlogPost() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Google Play Closed Testing Requirements: The Complete Guide",
    description: "Understand Google Play's closed testing requirements, including the 12-tester and 14-day rule for qualifying new personal developer accounts.",
    author: {
      "@type": "Organization",
      name: "Android Testers Team",
    },
    datePublished: "2024-01-15",
    dateModified: "2024-01-15",
    publisher: {
      "@type": "Organization",
      name: "Android Testers",
      url: siteConfig.url,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema).replace(/</g, "\\u003c") }}
      />
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Requirements · 8 min read</span>
          <h1>Google Play Closed Testing Requirements: The Complete Guide</h1>
          <p>
            Understand Google Play's closed testing requirements, including the 12-tester and 14-day rule for qualifying
            new personal developer accounts.
          </p>
          <div style={{ marginTop: 24 }}>
            <Link className="button-link" href="/blog">
              ← Back to all articles
            </Link>
          </div>
        </div>
      </section>

      <article className="content-section">
        <div className="container prose">
          <h2>What Are the Requirements?</h2>
          <p>
            For qualifying personal developer accounts created after November 13, 2023, Google Play requires:
          </p>
          <ul>
            <li>
              <strong>At least 12 testers</strong> to opt in to your closed test
            </li>
            <li>
              <strong>14 consecutive days</strong> of continuous opt-in from those testers
            </li>
            <li>The testers must remain opted in throughout the entire period</li>
          </ul>

          <p>
            This requirement is designed to ensure that apps have been tested by real users before being made available
            to the general public.
          </p>

          <h2>Who Does This Apply To?</h2>
          <p>The 12-tester and 14-day requirement applies to:</p>
          <ul>
            <li>Personal developer accounts created after November 13, 2023</li>
            <li>Accounts that have not previously published apps to production</li>
          </ul>

          <p>It may NOT apply to:</p>
          <ul>
            <li>Organization accounts</li>
            <li>Personal accounts created before November 13, 2023</li>
            <li>Accounts with a history of published apps</li>
          </ul>

          <div className="prose-callout">
            <strong>Always check your specific Google Play Console</strong> to see the exact requirements that apply to
            your account. The requirements displayed in your console are authoritative.
          </div>

          <h2>Why These Requirements Exist</h2>
          <p>Google introduced these requirements to:</p>
          <ul>
            <li><strong>Improve app quality</strong>: Real testing helps identify bugs and usability issues</li>
            <li><strong>Reduce policy violations</strong>: Testing helps developers understand and comply with policies</li>
            <li><strong>Protect users</strong>: Apps that have been tested are less likely to have critical issues</li>
          </ul>

          <h2>How to Meet the Requirements</h2>
          <p>To meet the closed testing requirements:</p>
          <ol>
            <li>Create a closed testing track in your Google Play Console</li>
            <li>Add at least 12 tester email addresses to your tester list</li>
            <li>Publish your test release and make it available to testers</li>
            <li>Share the opt-in link with your testers</li>
            <li>Ensure testers remain opted in for 14 consecutive days</li>
            <li>Collect feedback and improve your app during the testing period</li>
          </ol>

          <h2>Common Challenges</h2>
          <p>Finding 12 reliable testers who will remain opted in for 14 consecutive days can be difficult. Common challenges include:</p>
          <ul>
            <li>Testers opting out early</li>
            <li>Testers not actually using the app</li>
            <li>Difficulty recruiting testers</li>
            <li>Managing the testing process</li>
          </ul>

          <h2>Getting Help with Testing</h2>
          <p>
            If you're struggling to find 12 testers for your Google Play closed testing campaign, professional testing
            services can help coordinate a group of testers who will participate throughout the required period.
          </p>

          <div className="prose-cta">
            <Link className="button button-dark" href="/google-play-12-testers">
              Get Your 12 Android Testers <ArrowUpRight />
            </Link>
          </div>

          <h2>Important Notes</h2>
          <ul>
            <li>Completing closed testing does <strong>not guarantee</strong> production access</li>
            <li>Google evaluates your app quality, policy compliance, and other factors</li>
            <li>The requirements may change over time</li>
            <li>Always refer to your Google Play Console for the most current requirements</li>
          </ul>

          <h2>Next Steps</h2>
          <ol>
            <li>Check your Google Play Console for your specific requirements</li>
            <li>Prepare your app for testing</li>
            <li>Set up your closed testing track</li>
            <li>Recruit or hire testers for your campaign</li>
            <li>Monitor participation throughout the testing period</li>
          </ol>

          <p>
            For more detailed guidance on setting up your closed test, see our{" "}
            <Link href="/guides/add-testers-to-google-play">setup guide</Link>.
          </p>
        </div>
      </article>

      <CtaBanner
        title="Need Help Meeting the Testing Requirements?"
        description="Get 12 coordinated testers for your Google Play closed testing campaign."
      />
    </>
  );
}
