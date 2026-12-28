import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import { CtaBanner } from "@/components/cta-banner";
import { siteConfig } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Google Play Closed Testing: 12 Testers and 14 Days Explained | Android Testers",
  description: "A detailed explanation of Google Play's 12-tester and 14-day closed testing requirement for qualifying new personal developer accounts.",
  alternates: { canonical: "/blog/google-play-closed-testing-12-testers-14-days-explained" },
};

export default function BlogPost() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Google Play Closed Testing: 12 Testers and 14 Days Explained",
    description: "A detailed explanation of Google Play's 12-tester and 14-day closed testing requirement.",
    author: { "@type": "Organization", name: "Android Testers Team" },
    datePublished: "2024-01-12",
    dateModified: "2024-01-12",
    publisher: { "@type": "Organization", name: "Android Testers", url: siteConfig.url },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema).replace(/</g, "\\u003c") }} />
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Requirements · 10 min read</span>
          <h1>Google Play Closed Testing: 12 Testers and 14 Days Explained</h1>
          <p>A detailed explanation of Google Play's 12-tester and 14-day closed testing requirement.</p>
          <div style={{ marginTop: 24 }}><Link className="button-link" href="/blog">← Back to all articles</Link></div>
        </div>
      </section>
      <article className="content-section">
        <div className="container prose">
          <h2>The Requirement in Plain Language</h2>
          <p>For qualifying personal developer accounts created after November 13, 2023: You must have at least 12 testers who remain opted in to your closed test continuously for at least 14 days before applying for production access.</p>
          
          <h2>What "12 Testers" Means</h2>
          <ul>
            <li><strong>Minimum</strong>: 12 testers (you can have more)</li>
            <li><strong>Type</strong>: Human tester accounts with Google Play access</li>
            <li><strong>Status</strong>: Must be opted in to your closed test</li>
          </ul>
          
          <h2>What "14 Days" Means</h2>
          <ul>
            <li><strong>Minimum</strong>: 14 consecutive days</li>
            <li><strong>Type</strong>: Continuous opt-in (not cumulative)</li>
            <li><strong>Starting point</strong>: When all 12 testers have opted in</li>
          </ul>
          
          <h2>Who This Requirement Applies To</h2>
          <p><strong>It Applies To:</strong> Personal developer accounts created after November 13, 2023, accounts that haven't published to production before.</p>
          <p><strong>It May NOT Apply To:</strong> Organization accounts, personal accounts created before November 13, 2023, accounts with existing production apps.</p>
          
          <div className="prose-callout">
            <strong>Check your Google Play Console</strong> to see your specific requirements.
          </div>
          
          <h2>Common Misconceptions</h2>
          <ul>
            <li><em>"I need exactly 12 testers"</em> → Reality: You need at least 12. More is fine.</li>
            <li><em>"The 14 days starts when I publish"</em> → Reality: It starts when all 12 testers have opted in.</li>
            <li><em>"Cumulative days count"</em> → Reality: Days must be consecutive.</li>
            <li><em>"This guarantees production access"</em> → Reality: It's one requirement among many.</li>
          </ul>
          
          <div className="prose-cta">
            <Link className="button button-dark" href="/google-play-12-testers">Get help with 12 testers <ArrowUpRight /></Link>
          </div>
        </div>
      </article>
      <CtaBanner title="Get Your 12 Android Testers" description="Start your 15-day testing campaign with coordinated human testers." />
    </>
  );
}
