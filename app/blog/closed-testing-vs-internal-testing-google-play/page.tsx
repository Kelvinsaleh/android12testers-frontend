import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import { CtaBanner } from "@/components/cta-banner";
import { siteConfig } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Closed Testing vs Internal Testing on Google Play | Android Testers",
  description: "Understanding the differences between Google Play's closed testing and internal testing tracks, and when to use each for your app.",
  alternates: { canonical: "/blog/closed-testing-vs-internal-testing-google-play" },
};

export default function BlogPost() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Closed Testing vs Internal Testing on Google Play",
    description: "Understanding the differences between Google Play's closed testing and internal testing tracks.",
    author: { "@type": "Organization", name: "Android Testers Team" },
    datePublished: "2024-01-10",
    dateModified: "2024-01-10",
    publisher: { "@type": "Organization", name: "Android Testers", url: siteConfig.url },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema).replace(/</g, "\\u003c") }} />
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Guides · 9 min read</span>
          <h1>Closed Testing vs Internal Testing on Google Play</h1>
          <p>Understanding the differences between Google Play's closed testing and internal testing tracks.</p>
          <div style={{ marginTop: 24 }}><Link className="button-link" href="/blog">← Back to all articles</Link></div>
        </div>
      </section>
      <article className="content-section">
        <div className="container prose">
          <h2>Internal Testing</h2>
          <p>Designed for your development team, trusted collaborators, company employees, and a small controlled group.</p>
          <ul>
            <li>No review required</li>
            <li>Small scale (typically up to 100 testers)</li>
            <li>Quick access via email invitation</li>
            <li><strong>Does NOT count</strong> toward production access requirements</li>
          </ul>
          
          <h2>Closed Testing</h2>
          <p>Designed for external testers, beta users, customer groups, and larger testing campaigns.</p>
          <ul>
            <li>Larger scale (unlimited testers)</li>
            <li>Opt-in process via shareable link</li>
            <li><strong>Does count</strong> toward the 12-tester requirement</li>
          </ul>
          
          <h2>Key Differences</h2>
          <table>
            <thead>
              <tr><th>Aspect</th><th>Internal Testing</th><th>Closed Testing</th></tr>
            </thead>
            <tbody>
              <tr><td>Purpose</td><td>Team testing</td><td>External testing</td></tr>
              <tr><td>Tester count</td><td>Small (~100)</td><td>Large (unlimited)</td></tr>
              <tr><td>Production access</td><td>Doesn't count</td><td>Counts</td></tr>
            </tbody>
          </table>
          
          <h2>Which Should You Use?</h2>
          <p><strong>Use Internal Testing When:</strong> You're in early development, need quick team feedback, features aren't ready for external eyes.</p>
          <p><strong>Use Closed Testing When:</strong> You need to meet production access requirements, want external user feedback, preparing for public launch.</p>
          
          <div className="prose-cta">
            <Link className="button button-dark" href="/google-play-closed-testing">Get help with closed testing <ArrowUpRight /></Link>
          </div>
        </div>
      </article>
      <CtaBanner title="Need Testers for Closed Testing?" description="Get 12 coordinated testers for your campaign." />
    </>
  );
}
