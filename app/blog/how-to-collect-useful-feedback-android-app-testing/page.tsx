import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import { CtaBanner } from "@/components/cta-banner";
import { siteConfig } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "How to Collect Useful Feedback During Android App Testing | Android Testers",
  description: "Strategies and methods for collecting meaningful, actionable feedback from your Android app testers to improve your app quality.",
  alternates: { canonical: "/blog/how-to-collect-useful-feedback-android-app-testing" },
};

export default function BlogPost() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "How to Collect Useful Feedback During Android App Testing",
    description: "Strategies and methods for collecting meaningful, actionable feedback from your Android app testers.",
    author: { "@type": "Organization", name: "Android Testers Team" },
    datePublished: "2024-01-07",
    dateModified: "2024-01-07",
    publisher: { "@type": "Organization", name: "Android Testers", url: siteConfig.url },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema).replace(/</g, "\\u003c") }} />
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Best Practices · 11 min read</span>
          <h1>How to Collect Useful Feedback During Android App Testing</h1>
          <p>Strategies and methods for collecting meaningful, actionable feedback from your Android app testers.</p>
          <div style={{ marginTop: 24 }}><Link className="button-link" href="/blog">← Back to all articles</Link></div>
        </div>
      </section>
      <article className="content-section">
        <div className="container prose">
          <h2>Why Feedback Quality Matters</h2>
          <p><strong>Useful Feedback:</strong> Specific and actionable, includes context and reproduction steps, identifies root causes, suggests improvements.</p>
          <p><strong>Less Useful Feedback:</strong> Vague complaints, subjective preferences without explanation, missing context, unreproducible issues.</p>
          
          <h2>Setting Up for Good Feedback</h2>
          <ol>
            <li><strong>Define Your Objectives</strong> - Decide what you want to learn before testing begins</li>
            <li><strong>Prepare Your Testers</strong> - Set clear expectations on what to test and how to report</li>
            <li><strong>Provide the Right Tools</strong> - Make it easy for testers to give feedback</li>
          </ol>
          
          <h2>Feedback Collection Methods</h2>
          <ul>
            <li><strong>Structured Surveys</strong> - Focused surveys for specific aspects</li>
            <li><strong>Open-Ended Channels</strong> - Email, DM, communication platforms</li>
            <li><strong>Session-Based Testing</strong> - Guided testers through specific scenarios</li>
            <li><strong>Automated Data Collection</strong> - Analytics, crash reporting, performance monitoring</li>
          </ul>
          
          <h2>Asking the Right Questions</h2>
          <p><strong>Instead of:</strong> "Do you like the app?"</p>
          <p><strong>Ask:</strong> "What was the most confusing part of using the app?"</p>
          
          <h2>Encouraging Detailed Feedback</h2>
          <ul>
            <li>Ask for context (device, Android version, what they were trying to do)</li>
            <li>Use the "Five Whys" technique</li>
            <li>Thank and validate every piece of feedback</li>
            <li>Close the loop - tell testers what changed based on their feedback</li>
          </ul>
          
          <div className="prose-cta">
            <Link className="button button-dark" href="/android-app-testing">Get testers who provide great feedback <ArrowUpRight /></Link>
          </div>
        </div>
      </article>
      <CtaBanner title="Get Quality Feedback on Your App" description="Professional testers who provide detailed, actionable feedback." />
    </>
  );
}
