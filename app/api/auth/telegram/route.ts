// app/api/auth/telegram/route.ts
import { NextRequest, NextResponse } from "next/server";
import { verifyTelegramWebAppData } from "@/lib/telegramAuth";
import { validateIndianMobile } from "@/lib/validators";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { initData, phone, email } = body;

    const phoneCheck = validateIndianMobile(phone || "");
    if (!phoneCheck.isValid) {
      return NextResponse.json(
        { success: false, error: phoneCheck.error },
        { status: 400 }
      );
    }

    const botToken = process.env.TELEGRAM_BOT_TOKEN || "";
    const tgResult = verifyTelegramWebAppData(initData, botToken);

    if (!tgResult.valid || !tgResult.user) {
      return NextResponse.json(
        { success: false, error: tgResult.error || "Invalid Telegram session." },
        { status: 401 }
      );
    }

    const tgUser = tgResult.user;
    const fullName = [tgUser.first_name, tgUser.last_name].filter(Boolean).join(" ") || "CA Aspirant";
    const userIdentifier =
      email && email.includes("@")
        ? email.trim().toLowerCase()
        : `tg_${tgUser.id}@telegram.icaiforge.in`;

    return NextResponse.json({
      success: true,
      user: {
        telegramId: String(tgUser.id),
        username: tgUser.username || "",
        name: fullName,
        email: userIdentifier,
        phone: phoneCheck.cleaned,
      },
    });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: "Server error during Telegram verification." },
      { status: 500 }
    );
  }
}