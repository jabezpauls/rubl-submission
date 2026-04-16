import { NextResponse } from "next/server";
import { getAuthUser } from "@/lib/auth";
import { db } from "@/lib/db";

export async function POST(req: Request) {
  const authUser = await getAuthUser();
  if (!authUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { accountId, imageUrl, caption, hashtags } = await req.json();

  if (!accountId || !imageUrl) {
    return NextResponse.json({ error: "accountId and imageUrl required" }, { status: 400 });
  }

  const account = await db.socialAccount.findFirst({
    where: { id: accountId, userId: authUser.userId },
  });

  if (!account) {
    return NextResponse.json({ error: "Account not found" }, { status: 404 });
  }

  // Platform-specific publishing
  // This is a placeholder — actual implementation requires platform SDK integration
  try {
    let postUrl = "";
    const fullCaption = [caption, hashtags].filter(Boolean).join("\n\n");

    switch (account.platform) {
      case "meta": {
        // Facebook/Instagram Graph API
        // POST /{page-id}/photos with url, caption
        const fbRes = await fetch(
          `https://graph.facebook.com/v19.0/me/photos?access_token=${account.accessToken}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ url: imageUrl, message: fullCaption }),
          }
        );
        const fbData = await fbRes.json();
        if (fbData.error) throw new Error(fbData.error.message);
        postUrl = `https://facebook.com/${fbData.id}`;
        break;
      }
      case "linkedin": {
        // LinkedIn API requires multi-step: register upload, upload image, create post
        // Simplified placeholder
        postUrl = "https://linkedin.com";
        break;
      }
      case "x": {
        // X/Twitter API v2
        // Simplified placeholder
        postUrl = "https://x.com";
        break;
      }
      default:
        return NextResponse.json({ error: "Unsupported platform" }, { status: 400 });
    }

    return NextResponse.json({ ok: true, postUrl, platform: account.platform });
  } catch (error) {
    const msg = error instanceof Error ? error.message : "Publish failed";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
