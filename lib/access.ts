/**
 * The only authorized Android Testers administrator.
 * Identity must come from a verified Neon Auth server session.
 */
export const SOLE_ADMIN_EMAIL = "knsalee@gmail.com";

export function isSoleAdministrator(
  verifiedEmail: string | null | undefined,
  emailVerified: boolean,
): boolean {
  return (
    emailVerified === true &&
    typeof verifiedEmail === "string" &&
    verifiedEmail.trim().toLowerCase() === SOLE_ADMIN_EMAIL
  );
}

export function canViewRetestQueue(
  email: string | null | undefined,
  verified: boolean,
): boolean {
  return isSoleAdministrator(email, verified);
}

export function canApproveRetest(
  email: string | null | undefined,
  verified: boolean,
): boolean {
  return isSoleAdministrator(email, verified);
}