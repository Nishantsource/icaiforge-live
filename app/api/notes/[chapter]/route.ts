// app/api/notes/[chapter]/route.ts
import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { CA_INTER_NOTES } from "@/lib/caInterNotes";

const ADMIN_EMAILS = ["nishantkumar35830@gmail.com"];

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ chapter: string }> }
) {
  try {
    const { chapter } = await context.params;
    const body = await req.json();
    const { email, hasNotesAccess, isPro } = body;

    const noteItem = CA_INTER_NOTES.find((n) => n.slug === chapter);
    if (!noteItem) {
      return NextResponse.json(
        { success: false, error: "Chapter notes not found." },
        { status: 404 }
      );
    }

    const isAdmin = ADMIN_EMAILS.includes((email || "").toLowerCase());
    const allowed = Boolean(isAdmin || hasNotesAccess || isPro);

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
    const segments = noteItem.relativePdfPath.split("/");
    const filePath = path.join(process.cwd(), "private_notes", ...segments);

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
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: "Failed to serve protected PDF." },
      { status: 500 }
    );
  }
}