import { jwtVerify } from "jose";
import { cookies } from "next/headers";
import { db } from "@/lib/db";

const COOKIE_NAME = "studio_token";

function getJwtSecret() {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error("JWT_SECRET environment variable is required");
  return new TextEncoder().encode(secret);
}

export interface AuthUser {
  userId: string;
  email: string;
  name?: string;
}

/**
 * Verify a JWT token from the CRM (Django SimpleJWT).
 * SimpleJWT uses HS256 and puts user ID in `user_id` claim.
 */
export async function verifyJWT(token: string): Promise<AuthUser> {
  const { payload } = await jwtVerify(token, getJwtSecret(), {
    algorithms: ["HS256"],
  });

  const userId = payload.user_id as string;
  if (!userId) {
    throw new Error("Invalid token: missing user_id claim");
  }

  return {
    userId,
    email: (payload.email as string) || "",
    name: (payload.name as string) || undefined,
  };
}

/**
 * Read the studio_token cookie and verify it.
 * Returns null if no token or invalid.
 */
export async function getAuthUser(): Promise<AuthUser | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(COOKIE_NAME)?.value;
    if (!token) return null;
    return await verifyJWT(token);
  } catch {
    return null;
  }
}

/**
 * Auto-provision a Studio User record from CRM JWT data.
 * Uses the CRM user_id (UUID) as the Studio User.id.
 */
export async function ensureStudioUser(
  userId: string,
  email: string,
  name?: string
) {
  return db.user.upsert({
    where: { id: userId },
    update: { email, name: name || undefined },
    create: {
      id: userId,
      email,
      name: name || null,
    },
  });
}
