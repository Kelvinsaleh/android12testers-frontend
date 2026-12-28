import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import { HeaderAuth, HeaderAuthFallback } from "@/components/header-auth";
import { Suspense } from "react";

const links = [
  { href: "/how-it-works", label: "How it works" },
  { href: "/pricing", label: "Pricing" },
  { href: "/resources", label: "Resources" },
  { href: "/faq", label: "FAQ" },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container nav-wrap">

        <Link className="brand" href="/" aria-label="Android Testers home">
          <span className="brand-mark">
            <span /><span /><span /><span />
          </span>
          <span>
            android<span className="brand-light">testers</span>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="nav-actions">
          <Suspense fallback={<HeaderAuthFallback />}>
            <HeaderAuth />
          </Suspense>
        </div>

        <details className="mobile-menu">
          <summary aria-label="Open navigation">
            <span /><span />
          </summary>

          <nav aria-label="Mobile navigation">
            {links.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}

            <Suspense fallback={
              <Link href="/sign-in">
                Sign in / Start a campaign
              </Link>
            }>
              <MobileHeaderAuth />
            </Suspense>
          </nav>
        </details>

      </div>
    </header>
  );
}

async function MobileHeaderAuth() {
  const { getCurrentUser } = await import("@/lib/session");
  const { SignOutButton } = await import("@/components/sign-out-button");
  const user = await getCurrentUser();

  if (user) {
    return (
      <>
        <Link href="/dashboard">Dashboard</Link>
        <Link href="/submit">Submit an app</Link>

        {user.isAdmin && (
          <Link href="/admin">Administration</Link>
        )}

        <div className="mobile-account-footer">
          <small>Signed in as {user.email}</small>
          <SignOutButton />
        </div>
      </>
    );
  }

  return (
    <Link href="/sign-in">
      Sign in / Start a campaign
    </Link>
  );
}