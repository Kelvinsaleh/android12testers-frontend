import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import { CtaBanner } from "@/components/cta-banner";
import { siteConfig } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "A Complete Checklist Before Submitting Your App to Google Play | Android Testers",
  description: "A comprehensive pre-submission checklist for Google Play, covering app quality, store listing, policy compliance, testing, and technical requirements.",
  alternates: { canonical: "/blog/complete-checklist-before-submitting-app-google-play" },
};

export default function BlogPost() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "A Complete Checklist Before Submitting Your App to Google Play",
    description: "A comprehensive pre-submission checklist for Google Play.",
    author: { "@type": "Organization", name: "Android Testers Team" },
    datePublished: "2024-01-06",
    dateModified: "2024-01-06",
    publisher: { "@type": "Organization", name: "Android Testers", url: siteConfig.url },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema).replace(/</g, "\\u003c") }} />
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Guides · 13 min read</span>
          <h1>A Complete Checklist Before Submitting Your App to Google Play</h1>
          <p>A comprehensive pre-submission checklist for Google Play.</p>
          <div style={{ marginTop: 24 }}><Link className="button-link" href="/blog">← Back to all articles</Link></div>
        </div>
      </section>
      <article className="content-section">
        <div className="container prose">
          <h2>App Quality Checklist</h2>
          <ul>
            <li>All features work as intended</li>
            <li>No critical crashes or force-closes</li>
            <li>UI is responsive on all screen sizes</li>
            <li>App loads within 3 seconds</li>
            <li>Tested on different devices and Android versions</li>
          </ul>
          
          <h2>Store Listing Checklist</h2>
          <ul>
            <li>App title is descriptive and follows guidelines</li>
            <li>Short description is compelling</li>
            <li>Full description is detailed and accurate</li>
            <li>High-res icon uploaded</li>
            <li>Screenshots are representative of current app</li>
            <li>Privacy policy URL is valid and accessible</li>
          </ul>
          
          <h2>Technical Checklist</h2>
          <ul>
            <li>App bundle or APK is properly signed</li>
            <li>Target SDK level is current</li>
            <li>Only necessary permissions requested</li>
            <li>No hardcoded API keys or secrets</li>
            <li>Network communication is encrypted (HTTPS)</li>
          </ul>
          
          <h2>Policy Compliance Checklist</h2>
          <ul>
            <li>App content is appropriate for target audience</li>
            <li>Privacy policy covers all data collection</li>
            <li>No copyrighted content without permission</li>
            <li>No spam or deceptive behavior</li>
          </ul>
          
          <h2>Testing Checklist</h2>
          <p>For accounts requiring the 12-tester and 14-day rule:</p>
          <ul>
            <li>Closed testing track created</li>
            <li>At least 12 testers added</li>
            <li>14 consecutive days of continuous opt-in completed</li>
            <li>Feedback collected and acted upon</li>
          </ul>
          
          <div className="prose-cta">
            <Link className="button button-dark" href="/google-play-12-testers">Get help meeting testing requirements <ArrowUpRight /></Link>
          </div>
          
          <h2>Common Submission Mistakes to Avoid</h2>
          <ul>
            <li>Submitting with known crashes or bugs</li>
            <li>Incomplete features</li>
            <li>Placeholder content</li>
            <li>Missing permissions</li>
            <li>Inaccurate descriptions</li>
            <li>No privacy policy</li>
          </ul>
        </div>
      </article>
      <CtaBanner title="Ready to Submit?" description="Make sure your testing requirements are met first." />
    </>
  );
}
