import { NextRequest, NextResponse } from "next/server";

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const WEBAPP_URL = "https://icaiforge-live.vercel.app";

export async function POST(req: NextRequest) {
  try {
    if (!BOT_TOKEN) {
      return NextResponse.json({ ok: false, error: "TELEGRAM_BOT_TOKEN missing" }, { status: 500 });
    }

    const update = await req.json();
    const message = update?.message;

    if (!message || !message.chat?.id) {
      return NextResponse.json({ ok: true });
    }

    const chatId = message.chat.id;
    const firstName = message.from?.first_name || "CA Aspirant";
    const text = String(message.text || "").trim();

    if (text.startsWith("/start") || text.length > 0) {
      const welcomeCaption =
        `👋 *Welcome, ${firstName}!* \n\n` +
        `🎯 *ICAIForge AI — ICAI New Scheme 2026–27*\n` +
        `Score 60+ in CA Foundation, Inter & Final with exam-grade practice:\n\n` +
        `✅ *Chapter-Locked AI Question Papers* (No out-of-syllabus mix)\n` +
        `✅ *Last 7 Years PYQs + RTP & MTP* with Highlighted Examiner Keywords\n` +
        `✅ *All 6 CA Inter Papers Revision Notes PDFs*\n` +
        `✅ *Instant A4 Exam-Ready PDFs*\n\n` +
        `🎁 *Free Starter Pack:* 2 Free AI Paper Topics + Free Notes Sample!\n` +
        `👇 Tap the button below to launch the app inside Telegram:`;

      await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text: welcomeCaption,
          parse_mode: "Markdown",
          reply_markup: {
            inline_keyboard: [
              [
                {
                  text: "🚀 Open ICAIForge App",
                  web_app: { url: WEBAPP_URL },
                },
              ],
              [
                {
                  text: "📚 CA Inter Notes & PYQs (Web)",
                  url: WEBAPP_URL,
                },
              ],
            ],
          },
        }),
      });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Telegram Webhook Error:", err);
    return NextResponse.json({ ok: true });
  }
}

export async function GET() {
  return NextResponse.json({ status: "ICAIForge Telegram Webhook Active" });
}