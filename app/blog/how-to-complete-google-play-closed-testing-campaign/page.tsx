import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import { CtaBanner } from "@/components/cta-banner";
import { siteConfig } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "How to Complete Your Google Play Closed Testing Campaign | Android Testers",
  description: "A step-by-step guide to completing a successful Google Play closed testing campaign, from setup to completion documentation.",
  alternates: { canonical: "/blog/how-to-complete-google-play-closed-testing-campaign" },
};

export default function BlogPost() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "How to Complete Your Google Play Closed Testing Campaign",
    description: "A step-by-step guide to completing a successful Google Play closed testing campaign.",
    author: { "@type": "Organization", name: "Android Testers Team" },
    datePublished: "2024-01-11",
    dateModified: "2024-01-11",
    publisher: { "@type": "Organization", name: "Android Testers", url: siteConfig.url },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema).replace(/</g, "\\u003c") }} />
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Guides · 11 min read</span>
          <h1>How to Complete Your Google Play Closed Testing Campaign</h1>
          <p>A step-by-step guide to completing a successful Google Play closed testing campaign.</p>
          <div style={{ marginTop: 24 }}><Link className="button-link" href="/blog">← Back to all articles</Link></div>
        </div>
      </section>
      <article className="content-section">
        <div className="container prose">
          <h2>Phase 1: Preparation</h2>
          <ol>
            <li>Verify your requirements in Play Console</li>
            <li>Prepare a stable app build</li>
            <li>Choose your testing approach</li>
          </ol>
          
          <h2>Phase 2: Play Console Setup</h2>
          <ol>
            <li>Create a closed testing track</li>
            <li>Add testers to your list</li>
            <li>Configure country availability</li>
            <li>Create and publish your test release</li>
            <li>Get your opt-in link</li>
          </ol>
          
          <h2>Phase 3: Tester Coordination</h2>
          <ol>
            <li>Share the opt-in link</li>
            <li>Monitor opt-in status</li>
            <li>Track the 14-day clock</li>
          </ol>
          
          <h2>Phase 4: During the Campaign</h2>
          <ol>
            <li>Encourage active testing</li>
            <li>Collect feedback</li>
            <li>Monitor for issues</li>
            <li>Document everything</li>
          </ol>
          
          <h2>Phase 5: Completion</h2>
          <ol>
            <li>Verify the requirement</li>
            <li>Collect final feedback</li>
            <li>Prepare your application</li>
            <li>Keep records</li>
          </ol>
          
          <div className="prose-cta">
            <Link className="button button-dark" href="/google-play-closed-testing">Get help with your campaign <ArrowUpRight /></Link>
          </div>
          
          <h2>Common Issues and Solutions</h2>
          <p><strong>Testers Opt Out Early:</strong> Contact them to understand why, help resolve access issues, add a replacement if needed.</p>
          <p><strong>Opt-in Link Not Working:</strong> Verify the release is published, check country availability, confirm tester is logged into correct Google account.</p>
        </div>
      </article>
      <CtaBanner title="Need Help with Your Campaign?" description="Get coordinated testers for your Google Play closed testing." />
    </>
  );
}
