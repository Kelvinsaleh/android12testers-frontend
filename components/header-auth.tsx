import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import { getCurrentUser, type PortalUser } from "@/lib/session";
import { SignOutButton } from "@/components/sign-out-button";

function DesktopAuth({ user }: { user: PortalUser | null }) {
  if (!user) {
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

  const displayName =
    user.name?.trim() || user.email || "Account";

  const initial = displayName.charAt(0).toUpperCase();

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

function MobileAuth({ user }: { user: PortalUser | null }) {
  if (!user) {
    return (
      <Link href="/sign-in">
        Sign in / Start a campaign
      </Link>
    );
  }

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

/**
 * Single session read shared by the desktop and mobile header variants.
 * Rendered once inside one Suspense boundary so public pages stay
 * statically renderable while the session resolves.
 */
export async function HeaderAuth() {
  const user = await getCurrentUser();
  return (
    <>
      <DesktopAuth user={user} />
      <MobileAuth user={user} />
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

      <Link href="/sign-in">
        Sign in / Start a campaign
      </Link>
    </>
  );
}
