import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import { getCurrentUser } from "@/lib/session";
import { SignOutButton } from "@/components/sign-out-button";

const links = [
  { href: "/how-it-works", label: "How it works" },
  { href: "/pricing", label: "Pricing" },
  { href: "/resources", label: "Resources" },
  { href: "/faq", label: "FAQ" },
];

export async function SiteHeader() {
  const user = await getCurrentUser();

  const displayName =
    user?.name?.trim() || user?.email || "Account";

  const initial = displayName.charAt(0).toUpperCase();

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

          {user ? (
            <>
              <Link className="nav-login" href="/dashboard">
                Dashboard
              </Link>

              <Link
                className="button button-small button-dark"
                href="/submit"
              >
                Submit an app <ArrowUpRight />
              </Link>

              <details className="account-menu">
                <summary aria-label="Account menu">
                  <span className="account-avatar">
                    {initial}
                  </span>

                  <span className="account-summary-name">
                    {user.name?.split(" ")[0] || "Account"}
                  </span>

                  <span className="account-chevron">▾</span>
                </summary>

                <div className="account-dropdown">

                  <div className="account-menu-identity">
                    <strong>{displayName}</strong>
                    <span>{user.email}</span>
                  </div>

                  <Link href="/dashboard">
                    My dashboard
                  </Link>

                  <Link href="/submit">
                    Submit an app
                  </Link>

                  {user.isAdmin && (
                    <Link href="/admin" className="admin-menu-link">
                      Administration
                    </Link>
                  )}

                  <div className="account-menu-logout">
                    <SignOutButton />
                  </div>

                </div>
              </details>
            </>
          ) : (
            <>
              <Link className="nav-login" href="/sign-in">
                Sign in
              </Link>

              <Link
                className="button button-small button-dark"
                href="/sign-in"
              >
                Start a campaign <ArrowUpRight />
              </Link>
            </>
          )}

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

            {user ? (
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
            ) : (
              <Link href="/sign-in">
                Sign in / Start a campaign
              </Link>
            )}
          </nav>
        </details>

      </div>
    </header>
  );
}