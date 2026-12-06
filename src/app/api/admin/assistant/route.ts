import { NextRequest, NextResponse } from "next/server";
import { verifyAdminSession } from "@/lib/auth-service";
import {
  getAssistantKnowledge,
  saveAssistantKnowledge,
  deleteAssistantKnowledge,
  KnowledgeQnA,
} from "@/lib/data-service";

const VALID_CATEGORIES = new Set<NonNullable<KnowledgeQnA["category"]>>([
  "SERVICES",
  "PRICING",
  "TIMELINE",
  "PAYMENT",
  "PORTFOLIO",
  "ABOUT",
  "CONTACT",
]);

export async function GET() {
  const session = await verifyAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
  }

  try {
    const knowledge = await getAssistantKnowledge();
    return NextResponse.json({ knowledge });
  } catch (err) {
    console.error("Error fetching assistant:", err);
    return NextResponse.json({ error: "Failed to fetch assistant" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const session = await verifyAdminSession();
  if (!session.authenticated || !session.user) {
    return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
  }

  try {
    const body = (await req.json()) as {
      id?: unknown;
      question?: unknown;
      answer?: unknown;
      keywords?: unknown;
      category?: unknown;
    };

    const question = typeof body.question === "string" ? body.question.trim() : "";
    const answer = typeof body.answer === "string" ? body.answer.trim() : "";

    if (!question || !answer || question.length > 500 || answer.length > 6000) {
      return NextResponse.json(
        { error: "Valid question (1-500 chars) and answer (1-6000 chars) are required" },
        { status: 400 }
      );
    }

    const keywords = Array.isArray(body.keywords)
      ? body.keywords
          .filter((k): k is string => typeof k === "string")
          .map((k) => k.trim().toLowerCase())
          .filter(Boolean)
          .slice(0, 30)
      : [];

    const id =
      typeof body.id === "string" && body.id.trim()
        ? body.id.trim().slice(0, 120)
        : `qna-${Date.now()}`;

    const category =
      typeof body.category === "string" &&
      VALID_CATEGORIES.has(body.category as NonNullable<KnowledgeQnA["category"]>)
        ? (body.category as KnowledgeQnA["category"])
        : undefined;

    const item: KnowledgeQnA = {
      id,
      question,
      keywords,
      answer,
      ...(category ? { category } : {}),
    };

    const saved = await saveAssistantKnowledge(item, session.user.email);
    return NextResponse.json({ success: true, item: saved });
  } catch (err) {
    console.error("Error saving knowledge item:", err);
    return NextResponse.json({ error: "Failed to save item" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const session = await verifyAdminSession();
  if (!session.authenticated || !session.user) {
    return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const id = (searchParams.get("id") || "").trim();
  if (!id) return NextResponse.json({ error: "Item ID required" }, { status: 400 });

  try {
    await deleteAssistantKnowledge(id, session.user.email);
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Error deleting assistant:", err);
    return NextResponse.json({ error: "Failed to delete assistant" }, { status: 500 });
  }
}
