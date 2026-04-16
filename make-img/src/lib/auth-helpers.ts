import { redirect } from "next/navigation";
import { getAuthUser, ensureStudioUser } from "@/lib/auth";

const CRM_LOGIN_URL =
  process.env.CRM_URL || "http://localhost:4004";

/**
 * Server-side auth guard. Redirects to CRM login if not authenticated.
 * Auto-provisions Studio user on first visit.
 */
export async function requireAuth() {
  const authUser = await getAuthUser();
  if (!authUser) {
    redirect(CRM_LOGIN_URL);
  }

  // Ensure user exists in Studio DB
  await ensureStudioUser(authUser.userId, authUser.email, authUser.name);

  return authUser;
}
