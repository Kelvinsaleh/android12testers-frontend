import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Android Testing Blog | Android Testers",
  description: "Expert guides and articles on Google Play closed testing, Android app testing, and production access preparation.",
  alternates: { canonical: "/blog" },
};

const blogPosts = [
  {
    slug: "google-play-closed-testing-requirements-complete-guide",
    title: "Google Play Closed Testing Requirements: The Complete Guide",
    description: "Understand Google Play's closed testing requirements, including the 12-tester and 14-day rule for qualifying new personal developer accounts.",
    category: "Requirements",
    readTime: "8 min read",
    publishedAt: "2024-01-15",
  },
  {
    slug: "how-to-get-12-testers-for-google-play",
    title: "How to Get 12 Testers for Google Play",
    description: "Strategies for finding 12 testers for your Google Play closed testing campaign, including professional services and community approaches.",
    category: "Guides",
    readTime: "7 min read",
    publishedAt: "2024-01-14",
  },
  {
    slug: "how-to-find-android-app-testers",
    title: "How to Find Android App Testers for Your Application",
    description: "A comprehensive guide to finding reliable Android app testers, including where to look, what to look for, and how to manage the testing process.",
    category: "Guides",
    readTime: "9 min read",
    publishedAt: "2024-01-13",
  },
  {
    slug: "google-play-closed-testing-12-testers-14-days-explained",
    title: "Google Play Closed Testing: 12 Testers and 14 Days Explained",
    description: "A detailed explanation of Google Play's 12-tester and 14-day closed testing requirement for qualifying new personal developer accounts.",
    category: "Requirements",
    readTime: "10 min read",
    publishedAt: "2024-01-12",
  },
  {
    slug: "how-to-complete-google-play-closed-testing-campaign",
    title: "How to Complete Your Google Play Closed Testing Campaign",
    description: "A step-by-step guide to completing a successful Google Play closed testing campaign, from setup to completion documentation.",
    category: "Guides",
    readTime: "11 min read",
    publishedAt: "2024-01-11",
  },
  {
    slug: "closed-testing-vs-internal-testing-google-play",
    title: "Closed Testing vs Internal Testing on Google Play",
    description: "Understanding the differences between Google Play's closed testing and internal testing tracks, and when to use each for your app.",
    category: "Guides",
    readTime: "9 min read",
    publishedAt: "2024-01-10",
  },
  {
    slug: "why-your-google-play-app-needs-real-testers",
    title: "Why Your Google Play App Needs Real Testers",
    description: "Understanding the importance of real human testers for Google Play apps, including quality assurance, user experience, and production access benefits.",
    category: "Best Practices",
    readTime: "10 min read",
    publishedAt: "2024-01-09",
  },
  {
    slug: "how-to-prepare-android-app-google-play-production-access",
    title: "How to Prepare Your Android App for Google Play Production Access",
    description: "A comprehensive checklist and guide for preparing your Android app for Google Play production access, including testing, policy compliance, and quality requirements.",
    category: "Guides",
    readTime: "12 min read",
    publishedAt: "2024-01-08",
  },
  {
    slug: "how-to-collect-useful-feedback-android-app-testing",
    title: "How to Collect Useful Feedback During Android App Testing",
    description: "Strategies and methods for collecting meaningful, actionable feedback from your Android app testers to improve your app quality.",
    category: "Best Practices",
    readTime: "11 min read",
    publishedAt: "2024-01-07",
  },
  {
    slug: "complete-checklist-before-submitting-app-google-play",
    title: "A Complete Checklist Before Submitting Your App to Google Play",
    description: "A comprehensive pre-submission checklist for Google Play, covering app quality, store listing, policy compliance, testing, and technical requirements.",
    category: "Guides",
    readTime: "13 min read",
    publishedAt: "2024-01-06",
  },
];

export default function BlogPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Android testing blog</span>
          <h1>Expert Guides on Android App Testing</h1>
          <p>
            Practical articles to help you navigate Google Play closed testing, find testers, and prepare your app for
            production access.
          </p>
        </div>
      </section>

      <section className="content-section">
        <div className="container">
          <div className="resource-grid">
            {blogPosts.map((post) => (
              <article className="resource-card" key={post.slug}>
                <span>
                  {post.category} · {post.readTime}
                </span>
                <h3>{post.title}</h3>
                <p>{post.description}</p>
                <Link href={`/blog/${post.slug}`}>
                  Read article <ArrowUpRight />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
