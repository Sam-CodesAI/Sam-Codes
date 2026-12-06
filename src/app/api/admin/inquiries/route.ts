import { NextRequest, NextResponse } from "next/server";
import { verifyAdminSession } from "@/lib/auth-service";
import { getInquiries, updateInquiryStatus, deleteInquiry, Inquiry } from "@/lib/data-service";

const VALID_INQUIRY_STATUSES = new Set<Inquiry["status"]>([
  "NEW",
  "CONTACTED",
  "DISCUSSING",
  "PROPOSAL",
  "WON",
  "LOST",
  "ARCHIVED",
]);

export async function GET() {
  const session = await verifyAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
  }

  try {
    const inquiries = await getInquiries();
    return NextResponse.json({ inquiries });
  } catch (err) {
    console.error("Error fetching inquiries:", err);
    return NextResponse.json({ error: "Failed to fetch inquiries" }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  const session = await verifyAdminSession();
  if (!session.authenticated || !session.user) {
    return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
  }

  try {
    const body = (await req.json()) as { id?: unknown; status?: unknown; notes?: unknown };
    const id = typeof body.id === "string" ? body.id.trim() : "";
    const status = typeof body.status === "string" ? (body.status.trim() as Inquiry["status"]) : null;

    if (!id || !status || !VALID_INQUIRY_STATUSES.has(status)) {
      return NextResponse.json(
        { error: "Valid inquiry ID and allowed status are required" },
        { status: 400 }
      );
    }

    let notes: string | undefined = undefined;
    if (body.notes !== undefined) {
      if (typeof body.notes !== "string" || body.notes.length > 5000) {
        return NextResponse.json(
          { error: "Private notes must be a string <= 5000 characters" },
          { status: 400 }
        );
      }
      notes = body.notes;
    }

    const updated = await updateInquiryStatus(id, status, notes, session.user.email);
    if (!updated) {
      return NextResponse.json({ error: "Inquiry not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, inquiry: updated });
  } catch (err) {
    console.error("Error updating inquiry:", err);
    return NextResponse.json({ error: "Failed to update inquiry" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest): Promise<NextResponse> {
  const session = await verifyAdminSession();
  if (!session.authenticated || !session.user) {
    return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(req.url);
    const id = (searchParams.get("id") || "").trim();
    if (!id) {
      return NextResponse.json({ error: "Inquiry ID is required" }, { status: 400 });
    }

    const deleted = await deleteInquiry(id, session.user.email);
    if (!deleted) {
      return NextResponse.json({ error: "Inquiry not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Error deleting inquiry:", err);
    return NextResponse.json({ error: "Failed to delete inquiry" }, { status: 500 });
  }
}
