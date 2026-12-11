import crypto from "crypto";

export interface TelegramUser {
  id: number;
  first_name: string;
  last_name?: string;
  username?: string;
  photo_url?: string;
}

export function verifyTelegramWebAppData(
  initData: string,
  botToken: string
): { valid: boolean; user?: TelegramUser; error?: string } {
  try {
    if (!initData || !botToken) {
      return { valid: false, error: "Missing Telegram initData or bot token." };
    }

    const urlParams = new URLSearchParams(initData);
    const hash = urlParams.get("hash");

    if (!hash) {
      return { valid: false, error: "Missing hash in Telegram initData." };
    }

    urlParams.delete("hash");
    const dataCheckArr: string[] = [];
    Array.from(urlParams.keys())
      .sort()
      .forEach((key) => {
        dataCheckArr.push(`${key}=${urlParams.get(key)}`);
      });

    const dataCheckString = dataCheckArr.join("\n");

    const secretKey = crypto
      .createHmac("sha256", "WebAppData")
      .update(botToken)
      .digest();

    const calculatedHash = crypto
      .createHmac("sha256", secretKey)
      .update(dataCheckString)
      .digest("hex");

    if (calculatedHash !== hash) {
      return { valid: false, error: "Invalid Telegram signature." };
    }

    const authDate = Number(urlParams.get("auth_date") || 0);
    const nowInSeconds = Math.floor(Date.now() / 1000);
    if (nowInSeconds - authDate > 86400) {
      return { valid: false, error: "Telegram session expired. Please reopen the bot." };
    }

    const userRaw = urlParams.get("user");
    if (!userRaw) {
      return { valid: false, error: "User object missing in Telegram initData." };
    }

    const user: TelegramUser = JSON.parse(userRaw);
    return { valid: true, user };
  } catch (err: any) {
    return { valid: false, error: err?.message || "Telegram verification failed." };
  }
}