import { NextResponse } from "next/server";
import { getAuthUser } from "@/lib/auth";
import { getUsageSummary } from "@/lib/usage";

export async function GET() {
  const authUser = await getAuthUser();
  if (!authUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const summary = await getUsageSummary(authUser.userId);
  return NextResponse.json(summary);
}
