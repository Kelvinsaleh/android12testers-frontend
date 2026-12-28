import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import { CtaBanner } from "@/components/cta-banner";
import { siteConfig } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "How to Prepare Your Android App for Google Play Production Access | Android Testers",
  description: "A comprehensive checklist and guide for preparing your Android app for Google Play production access, including testing, policy compliance, and quality requirements.",
  alternates: { canonical: "/blog/how-to-prepare-android-app-google-play-production-access" },
};

export default function BlogPost() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "How to Prepare Your Android App for Google Play Production Access",
    description: "A comprehensive checklist and guide for preparing your Android app for Google Play production access.",
    author: { "@type": "Organization", name: "Android Testers Team" },
    datePublished: "2024-01-08",
    dateModified: "2024-01-08",
    publisher: { "@type": "Organization", name: "Android Testers", url: siteConfig.url },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema).replace(/</g, "\\u003c") }} />
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Guides · 12 min read</span>
          <h1>How to Prepare Your Android App for Google Play Production Access</h1>
          <p>A comprehensive checklist and guide for preparing your Android app for Google Play production access.</p>
          <div style={{ marginTop: 24 }}><Link className="button-link" href="/blog">← Back to all articles</Link></div>
        </div>
      </section>
      <article className="content-section">
        <div className="container prose">
          <h2>App Quality Requirements</h2>
          <ul>
            <li>All core features work as intended</li>
            <li>No critical crashes or force-closes</li>
            <li>App loads within acceptable time</li>
            <li>Navigation is intuitive and functional</li>
            <li>UI is responsive and polished</li>
            <li>App performs well on target devices</li>
          </ul>
          
          <h2>Policy Compliance</h2>
          <ul>
            <li>App content is appropriate for target audience</li>
            <li>Privacy policy is publicly accessible</li>
            <li>Only necessary permissions requested</li>
            <li>No copyrighted content without permission</li>
          </ul>
          
          <h2>Technical Requirements</h2>
          <ul>
            <li>App bundle or APK is properly signed</li>
            <li>Target SDK level is current</li>
            <li>App title is descriptive and appropriate</li>
            <li>Screenshots are high-quality and representative</li>
            <li>App icon meets guidelines</li>
          </ul>
          
          <h2>Testing Requirements</h2>
          <p>For qualifying new personal accounts requiring the 12-tester and 14-day rule:</p>
          <ul>
            <li>Closed testing track created</li>
            <li>At least 12 testers added</li>
            <li>Testers have opted in</li>
            <li>14 consecutive days of continuous opt-in completed</li>
            <li>Meaningful testing activity documented</li>
          </ul>
          
          <div className="prose-cta">
            <Link className="button button-dark" href="/google-play-12-testers">Get help meeting testing requirements <ArrowUpRight /></Link>
          </div>
          
          <h2>The Production Access Application</h2>
          <p>Google evaluates app quality, policy compliance, testing activity, developer account, and application answers. Be honest and specific in your responses.</p>
          
          <h2>Common Reasons for Rejection</h2>
          <ul>
            <li>App quality issues (crashes, poor UX)</li>
            <li>Policy violations</li>
            <li>Insufficient testing</li>
            <li>Inaccurate information</li>
          </ul>
        </div>
      </article>
      <CtaBanner title="Need Help with Testing Requirements?" description="Get 12 coordinated testers for your closed testing campaign." />
    </>
  );
}
