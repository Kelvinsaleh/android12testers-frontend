import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import { CtaBanner } from "@/components/cta-banner";
import { siteConfig } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "How to Get 12 Testers for Google Play | Android Testers",
  description: "Strategies for finding 12 testers for your Google Play closed testing campaign, including professional services and community approaches.",
  alternates: { canonical: "/blog/how-to-get-12-testers-for-google-play" },
};

export default function BlogPost() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "How to Get 12 Testers for Google Play",
    description: "Strategies for finding 12 testers for your Google Play closed testing campaign.",
    author: { "@type": "Organization", name: "Android Testers Team" },
    datePublished: "2024-01-14",
    dateModified: "2024-01-14",
    publisher: {
      "@type": "Organization",
      name: "Android Testers",
      url: siteConfig.url,
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema).replace(/</g, "\\u003c") }} />
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Guides · 7 min read</span>
          <h1>How to Get 12 Testers for Google Play</h1>
          <p>Strategies for finding 12 testers for your Google Play closed testing campaign.</p>
          <div style={{ marginTop: 24 }}><Link className="button-link" href="/blog">← Back to all articles</Link></div>
        </div>
      </section>
      <article className="content-section">
        <div className="container prose">
          <h2>Why 12 Testers?</h2>
          <p>Google Play requires at least 12 testers for qualifying new personal developer accounts to ensure meaningful testing activity.</p>
          
          <h2>Strategy 1: Use Your Existing Network</h2>
          <ul>
            <li>Email your current users</li>
            <li>Post on your social channels</li>
            <li>Beta communities</li>
            <li>Friends and family</li>
          </ul>
          
          <h2>Strategy 2: Android Communities</h2>
          <ul>
            <li>Reddit: r/androiddev, r/AndroidApps</li>
            <li>Discord servers</li>
            <li>XDA Developers forums</li>
            <li>LinkedIn professional networks</li>
          </ul>
          
          <h2>Strategy 3: Professional Testing Services</h2>
          <p>Hire a professional testing service that provides coordinated testers with:</p>
          <ul>
            <li>Coordinated participation</li>
            <li>Reliable opt-in</li>
            <li>Setup verification</li>
            <li>Completion documentation</li>
          </ul>
          
          <div className="prose-cta">
            <Link className="button button-dark" href="/google-play-12-testers">Get 12 testers for your campaign <ArrowUpRight /></Link>
          </div>
          
          <h2>What Makes a Good Tester?</h2>
          <ul>
            <li><strong>Reliability</strong>: Will they stay opted in for 14+ days?</li>
            <li><strong>Android device ownership</strong>: Do they have actual Android devices?</li>
            <li><strong>Willingness to provide feedback</strong>: Can they report issues?</li>
            <li><strong>Technical literacy</strong>: Can they follow opt-in instructions?</li>
          </ul>
          
          <h2>Common Pitfalls to Avoid</h2>
          <ul>
            <li>Counting testers who opt out</li>
            <li>Using emulators only</li>
            <li>Not verifying setup</li>
            <li>Ignoring feedback</li>
          </ul>
        </div>
      </article>
      <CtaBanner title="Get Your 12 Android Testers" description="Start your 15-day testing campaign with coordinated human testers." />
    </>
  );
}
