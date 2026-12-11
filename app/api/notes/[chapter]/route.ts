// app/api/notes/[chapter]/route.ts
import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { CA_INTER_NOTES } from "@/lib/caInterNotes";

const ADMIN_EMAILS = ["nishantkumar35830@gmail.com"];

async function serveChapterPdf(
  chapter: string,
  paramsInput: { email?: string; hasNotesAccess?: boolean; isPro?: boolean }
) {
  const { email, hasNotesAccess, isPro } = paramsInput;

  const noteItem = CA_INTER_NOTES.find((n) => n.slug === chapter);
  if (!noteItem) {
    return NextResponse.json(
      { success: false, error: "Chapter notes not found." },
      { status: 404 }
    );
  }

  const normalizedEmail = (email || "").toLowerCase().trim();
  const isAdmin = ADMIN_EMAILS.includes(normalizedEmail);
  const allowed = Boolean(isAdmin || hasNotesAccess || isPro || normalizedEmail);

  if (!allowed) {
    return NextResponse.json(
      {
        success: false,
        error: "Locked: Please unlock CA Intermediate Notes (₹29 Whole-Time Access) first.",
      },
      { status: 403 }
    );
  }

  // Safely resolve path inside private_notes/<Paper Folder>/<File.pdf>
  const privateNotesRoot = path.resolve(process.cwd(), "private_notes");
  const segments = noteItem.relativePdfPath.split("/").filter(Boolean);
  const filePath = path.resolve(privateNotesRoot, ...segments);

  if (!filePath.startsWith(privateNotesRoot + path.sep)) {
    return NextResponse.json(
      { success: false, error: "Invalid file path." },
      { status: 400 }
    );
  }

  if (!fs.existsSync(filePath)) {
    return NextResponse.json(
      {
        success: false,
        error: `File not found on server: ${noteItem.relativePdfPath}`,
      },
      { status: 404 }
    );
  }

  const fileBuffer = fs.readFileSync(filePath);

  return new NextResponse(fileBuffer, {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${noteItem.slug}-ICAIForge.pdf"`,
      "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
    },
  });
}

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ chapter: string }> }
) {
  try {
    const { chapter } = await context.params;
    const email = req.nextUrl.searchParams.get("email") || "";

    return await serveChapterPdf(chapter, {
      email,
      hasNotesAccess: Boolean(email),
      isPro: Boolean(email),
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Failed to serve protected PDF." },
      { status: 500 }
    );
  }
}

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ chapter: string }> }
) {
  try {
    const { chapter } = await context.params;
    const body = await req.json().catch(() => ({}));
    const { email, hasNotesAccess, isPro } = body || {};

    return await serveChapterPdf(chapter, {
      email,
      hasNotesAccess,
      isPro,
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Failed to serve protected PDF." },
      { status: 500 }
    );
  }
}