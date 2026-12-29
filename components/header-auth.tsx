import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import { getCurrentUser } from "@/lib/session";
import { SignOutButton } from "@/components/sign-out-button";

export async function HeaderAuth() {
  const user = await getCurrentUser();

  const displayName =
    user?.name?.trim() || user?.email || "Account";

  const initial = displayName.charAt(0).toUpperCase();

  if (user) {
    return (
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
    );
  }

  return (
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
  );
}

export function HeaderAuthFallback() {
  return (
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
  );
}

export async function MobileHeaderAuth() {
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
