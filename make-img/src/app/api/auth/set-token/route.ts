import { NextRequest, NextResponse } from "next/server";
import { verifyJWT, ensureStudioUser } from "@/lib/auth";

export async function POST(request: NextRequest) {
  try {
    const { token } = await request.json();
    if (!token) {
      return NextResponse.json({ error: "Token required" }, { status: 400 });
    }

    const authUser = await verifyJWT(token);

    // Auto-provision user in Studio DB
    await ensureStudioUser(authUser.userId, authUser.email, authUser.name);

    const response = NextResponse.json({ ok: true });
    response.cookies.set("studio_token", token, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60, // 1 hour (matches SimpleJWT ACCESS_TOKEN_LIFETIME)
    });

    return response;
  } catch {
    return NextResponse.json({ error: "Invalid token" }, { status: 401 });
  }
}
