import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { validateIndianMobile } from "@/lib/validators";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { initData, phone, email, fallbackUser } = body;

    const phoneCheck = validateIndianMobile(phone || "");
    if (!phoneCheck.isValid) {
      return NextResponse.json(
        { success: false, error: phoneCheck.error || "Invalid Indian mobile number." },
        { status: 400 }
      );
    }

    const botToken = process.env.TELEGRAM_BOT_TOKEN;
    if (!botToken) {
      return NextResponse.json(
        {
          success: false,
          error: "Server config error: TELEGRAM_BOT_TOKEN is missing on Vercel. Add it in Vercel Settings -> Environment Variables and Redeploy.",
        },
        { status: 500 }
      );
    }

    let tgUser: any = null;

    if (initData && typeof initData === "string" && initData.trim().length > 0) {
      const urlParams = new URLSearchParams(initData);
      const hash = urlParams.get("hash");
      urlParams.delete("hash");

      const dataCheckString = Array.from(urlParams.entries())
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([key, value]) => `${key}=${value}`)
        .join("\n");

      const secretKey = crypto
        .createHmac("sha256", "WebAppData")
        .update(botToken)
        .digest();

      const calculatedHash = crypto
        .createHmac("sha256", secretKey)
        .update(dataCheckString)
        .digest("hex");

      if (!hash || calculatedHash !== hash) {
        return NextResponse.json(
          { success: false, error: "Invalid Telegram signature. Please reopen the app from your Telegram bot." },
          { status: 401 }
        );
      }

      const userJson = urlParams.get("user");
      if (userJson) {
        tgUser = JSON.parse(userJson);
      }
    } else if (fallbackUser && fallbackUser.id) {
      tgUser = fallbackUser;
    }

    if (!tgUser || !tgUser.id) {
      return NextResponse.json(
        { success: false, error: "Telegram user data not received. Please close and reopen the Mini App from Telegram." },
        { status: 400 }
      );
    }

    const fullName =
      [tgUser.first_name, tgUser.last_name].filter(Boolean).join(" ") ||
      tgUser.username ||
      "Telegram Aspirant";

    const cleanEmail =
      email && email.trim() && email.includes("@")
        ? email.trim().toLowerCase()
        : `tg_${tgUser.id}@icaiforge.in`;

    return NextResponse.json({
      success: true,
      user: {
        name: fullName,
        email: cleanEmail,
        phone: phoneCheck.cleaned,
        telegramId: String(tgUser.id),
      },
    });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: "Telegram authentication failed." },
      { status: 500 }
    );
  }
}