import { NextRequest, NextResponse } from "next/server";
import { verifyAdminSession } from "@/lib/auth-service";
import { getSiteSettings, updateSiteSettings, SiteSettings } from "@/lib/data-service";

export async function GET() {
  const session = await verifyAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
  }

  try {
    const settings = await getSiteSettings();
    return NextResponse.json({ settings });
  } catch (err) {
    console.error("Error fetching settings:", err);
    return NextResponse.json({ error: "Failed to fetch settings" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const session = await verifyAdminSession();
  if (!session.authenticated || !session.user) {
    return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
  }

  try {
    const body = (await req.json()) as Record<string, unknown>;
    const sanitized: Partial<SiteSettings> = {};

    if (typeof body.siteTitle === "string") sanitized.siteTitle = body.siteTitle.trim().slice(0, 200);
    if (typeof body.metaDescription === "string") sanitized.metaDescription = body.metaDescription.trim().slice(0, 600);
    if (typeof body.availabilityStatus === "string") sanitized.availabilityStatus = body.availabilityStatus.trim().slice(0, 120);
    if (typeof body.allowContactForm === "boolean") sanitized.allowContactForm = body.allowContactForm;
    if (typeof body.analyticsEnabled === "boolean") sanitized.analyticsEnabled = body.analyticsEnabled;
    if (typeof body.cinematicIntroEnabled === "boolean") sanitized.cinematicIntroEnabled = body.cinematicIntroEnabled;
    if (typeof body.soundEffectsEnabled === "boolean") sanitized.soundEffectsEnabled = body.soundEffectsEnabled;

    const updated = await updateSiteSettings(sanitized, session.user.email);
    return NextResponse.json({ success: true, settings: updated });
  } catch (err) {
    console.error("Error updating settings:", err);
    return NextResponse.json({ error: "Failed to update settings" }, { status: 500 });
  }
}
