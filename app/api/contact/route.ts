import https from "node:https";
import { NextRequest, NextResponse } from "next/server";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_MESSAGE_LENGTH = 2500;

interface ContactMeta {
  timezone?: string;
  screen?: string;
  viewport?: string;
  language?: string;
  referrer?: string;
  pageUrl?: string;
}

interface ContactPayload {
  isAnonymous?: boolean;
  alias?: string;
  name?: string;
  email?: string;
  message?: string;
  website?: string;
  meta?: ContactMeta;
}

interface RequestDetails {
  timestamp: string;
  ip: string;
  location: string;
  device: string;
  os: string;
  browser: string;
  rawUa: string;
  acceptLanguage: string;
  timezone: string;
  screen: string;
  viewport: string;
  referrer: string;
  pageUrl: string;
}

function escapeTelegramHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function safeDecode(value: string | null): string {
  if (!value) return "";
  try {
    return decodeURIComponent(value).trim();
  } catch {
    return value.trim();
  }
}

function cleanField(value: unknown, maxLen = 180): string {
  return typeof value === "string" ? value.trim().slice(0, maxLen) : "";
}

function getClientIp(headers: Headers): string {
  const forwardedFor = headers.get("x-forwarded-for");
  if (forwardedFor) {
    const firstIp = forwardedFor.split(",")[0]?.trim();
    if (firstIp) return firstIp;
  }

  return (
    headers.get("cf-connecting-ip")?.trim() ||
    headers.get("x-real-ip")?.trim() ||
    headers.get("x-client-ip")?.trim() ||
    "Unknown (Localhost)"
  );
}

function getGeoLocation(headers: Headers): string {
  const city = safeDecode(headers.get("x-vercel-ip-city"));
  const region = safeDecode(headers.get("x-vercel-ip-country-region"));
  const country = safeDecode(
    headers.get("x-vercel-ip-country") || headers.get("cf-ipcountry")
  );
  const parts = [city, region, country].filter(Boolean);
  return parts.length > 0 ? parts.join(", ") : "Unknown";
}

function parseUserAgent(ua: string, headers: Headers): {
  device: string;
  os: string;
  browser: string;
} {
  const chMobile = headers.get("sec-ch-ua-mobile");
  const chPlatform = headers.get("sec-ch-ua-platform")?.replace(/"/g, "").trim();

  let device = "Desktop";
  if (/bot|crawl|spider|slurp|curl|wget/i.test(ua)) {
    device = "Bot / CLI";
  } else if (/ipad|tablet|playbook|silk|(android(?!.*mobile))/i.test(ua)) {
    device = "Tablet";
  } else if (
    chMobile === "?1" ||
    /iphone|ipod|android.*mobile|windows phone|blackberry|mobile/i.test(ua)
  ) {
    device = /iphone/i.test(ua) ? "iPhone" : "Mobile";
  } else if (/macintosh/i.test(ua)) {
    device = "Mac";
  }

  let os = chPlatform || "Unknown OS";
  const iosMatch = ua.match(/(?:iPhone|iPad|CPU) OS (\d+[_\d]*)/i);
  const androidMatch = ua.match(/Android (\d+(?:\.\d+)?)/i);
  const macMatch = ua.match(/Mac OS X (\d+[_\d]*)/i);
  const winMatch = ua.match(/Windows NT (\d+\.\d+)/i);

  if (iosMatch) {
    os = `iOS ${iosMatch[1].replace(/_/g, ".")}`;
  } else if (androidMatch) {
    os = `Android ${androidMatch[1]}`;
  } else if (macMatch) {
    os = `macOS ${macMatch[1].replace(/_/g, ".")}`;
  } else if (winMatch) {
    const winVer = winMatch[1] === "10.0" ? "10/11" : winMatch[1];
    os = `Windows ${winVer}`;
  } else if (/CrOS/i.test(ua)) {
    os = "ChromeOS";
  } else if (/Linux/i.test(ua)) {
    os = "Linux";
  }

  let browser = "Unknown Browser";
  const edg = ua.match(/Edg(?:A|iOS)?\/([\d.]+)/i);
  const opr = ua.match(/(?:OPR|Opera)\/([\d.]+)/i);
  const samsung = ua.match(/SamsungBrowser\/([\d.]+)/i);
  const ff = ua.match(/(?:Firefox|FxiOS)\/([\d.]+)/i);
  const crios = ua.match(/CriOS\/([\d.]+)/i);
  const chrome = ua.match(/Chrome\/([\d.]+)/i);
  const safari = ua.match(/Version\/([\d.]+).*Safari/i);

  if (edg) browser = `Edge ${edg[1].split(".")[0]}`;
  else if (opr) browser = `Opera ${opr[1].split(".")[0]}`;
  else if (samsung) browser = `Samsung Internet ${samsung[1].split(".")[0]}`;
  else if (ff) browser = `Firefox ${ff[1].split(".")[0]}`;
  else if (crios) browser = `Chrome ${crios[1].split(".")[0]}`;
  else if (chrome && !/edg|opr|samsung/i.test(ua))
    browser = `Chrome ${chrome[1].split(".")[0]}`;
  else if (safari) browser = `Safari ${safari[1]}`;
  else if (/Safari/i.test(ua)) browser = "Safari";

  return { device, os, browser };
}

function formatDhakaDateTime(date: Date): string {
  try {
    return (
      new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Dhaka",
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      }).format(date) + " (BDT)"
    );
  } catch {
    return date.toISOString();
  }
}

function collectRequestDetails(
  request: NextRequest,
  meta?: ContactMeta
): RequestDetails {
  const headers = request.headers;
  const ua = headers.get("user-agent")?.trim() || "Unknown";
  const { device, os, browser } = parseUserAgent(ua, headers);

  const serverTimezone = safeDecode(headers.get("x-vercel-ip-timezone"));
  const clientTimezone = cleanField(meta?.timezone, 80);
  const acceptLang =
    cleanField(meta?.language, 40) ||
    headers.get("accept-language")?.split(",")[0]?.trim() ||
    "Unknown";

  const referrerHeader = headers.get("referer")?.trim() || "";
  const clientReferrer = cleanField(meta?.referrer, 160);

  return {
    timestamp: formatDhakaDateTime(new Date()),
    ip: getClientIp(headers),
    location: getGeoLocation(headers),
    device,
    os,
    browser,
    rawUa: ua.slice(0, 160),
    acceptLanguage: acceptLang,
    timezone: clientTimezone || serverTimezone || "Unknown",
    screen: cleanField(meta?.screen, 40) || "Unknown",
    viewport: cleanField(meta?.viewport, 40) || "Unknown",
    referrer: clientReferrer || referrerHeader.slice(0, 160) || "Direct",
    pageUrl: cleanField(meta?.pageUrl, 160),
  };
}

function formatTelegramMessage(payload: {
  isAnonymous: boolean;
  alias: string;
  name: string;
  email: string;
  message: string;
  details: RequestDetails;
}): string {
  const safeMessage = escapeTelegramHtml(payload.message);
  const { details } = payload;

  const headerLines = payload.isAnonymous
    ? [
        "🕶️ <b>New Anonymous Message</b>",
        `<b>Alias:</b> <code>${escapeTelegramHtml(payload.alias || "Anonymous")}</code>`,
      ]
    : [
        "✉️ <b>New Portfolio Message</b>",
        `<b>From:</b> ${escapeTelegramHtml(payload.name)}`,
        `<b>Email:</b> <code>${escapeTelegramHtml(payload.email)}</code>`,
      ];

  const metaLines = [
    "",
    "──────────────",
    `🕒 <b>Time:</b> ${escapeTelegramHtml(details.timestamp)}`,
    `🌐 <b>IP:</b> <code>${escapeTelegramHtml(details.ip)}</code>`,
    `📍 <b>Location:</b> ${escapeTelegramHtml(details.location)}`,
    `📱 <b>Device:</b> ${escapeTelegramHtml(`${details.device} · ${details.os} · ${details.browser}`)}`,
    `🖥️ <b>Screen:</b> ${escapeTelegramHtml(details.screen)} (Viewport: ${escapeTelegramHtml(details.viewport)})`,
    `🌍 <b>TZ / Lang:</b> ${escapeTelegramHtml(details.timezone)} · ${escapeTelegramHtml(details.acceptLanguage)}`,
    `🔗 <b>Referrer:</b> ${escapeTelegramHtml(details.referrer)}`,
    ...(details.pageUrl
      ? [`📄 <b>Page:</b> ${escapeTelegramHtml(details.pageUrl)}`]
      : []),
    `🔍 <b>UA:</b> <code>${escapeTelegramHtml(details.rawUa)}</code>`,
  ];

  return [...headerLines, "", safeMessage, ...metaLines].join("\n");
}

interface TelegramApiResponse {
  ok?: boolean;
  description?: string;
}

function postJsonIpv4(
  url: string,
  payload: string,
  timeoutMs = 15000
): Promise<{ status: number; data: TelegramApiResponse | null }> {
  return new Promise((resolve, reject) => {
    const req = https.request(
      url,
      {
        method: "POST",
        family: 4,
        timeout: timeoutMs,
        headers: {
          "Content-Type": "application/json",
          "Content-Length": Buffer.byteLength(payload),
        },
      },
      (res) => {
        const chunks: Buffer[] = [];
        res.on("data", (chunk: Buffer) => chunks.push(chunk));
        res.on("end", () => {
          const raw = Buffer.concat(chunks).toString("utf8");
          let parsed: TelegramApiResponse | null = null;
          try {
            parsed = JSON.parse(raw) as TelegramApiResponse;
          } catch {
            parsed = null;
          }
          resolve({ status: res.statusCode ?? 500, data: parsed });
        });
      }
    );

    req.on("timeout", () => {
      req.destroy(new Error(`Request timed out after ${timeoutMs}ms`));
    });
    req.on("error", reject);
    req.write(payload);
    req.end();
  });
}

async function sendTelegramMessage(
  botToken: string,
  chatId: string,
  text: string
): Promise<{ ok: boolean; status: number; description?: string }> {
  const endpoint = `https://api.telegram.org/bot${botToken}/sendMessage`;
  const payload = JSON.stringify({
    chat_id: chatId,
    text,
    parse_mode: "HTML",
    link_preview_options: { is_disabled: true },
  });

  let lastError: unknown = null;

  // Prefer IPv4 first (avoids Node undici dual-stack IPv6 ConnectTimeoutError on macOS)
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      const res = await postJsonIpv4(endpoint, payload, 15000);
      return {
        ok: res.status >= 200 && res.status < 300 && Boolean(res.data?.ok),
        status: res.status,
        description: res.data?.description,
      };
    } catch (err) {
      lastError = err;
    }
  }

  // Fallback to default fetch (e.g., if running on an IPv6-only network)
  try {
    const tgRes = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      cache: "no-store",
      body: payload,
    });
    const tgData = (await tgRes.json().catch(() => null)) as
      | TelegramApiResponse
      | null;
    return {
      ok: tgRes.ok && Boolean(tgData?.ok),
      status: tgRes.status,
      description: tgData?.description,
    };
  } catch (err) {
    throw lastError ?? err;
  }
}

export async function POST(request: NextRequest) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }

  // Silently accept honeypot submissions without dispatching to Telegram
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const isAnonymous = Boolean(body.isAnonymous);
  const alias = typeof body.alias === "string" ? body.alias.trim().slice(0, 80) : "";
  const name = typeof body.name === "string" ? body.name.trim().slice(0, 120) : "";
  const email = typeof body.email === "string" ? body.email.trim().slice(0, 180) : "";
  const message =
    typeof body.message === "string"
      ? body.message.trim().slice(0, MAX_MESSAGE_LENGTH)
      : "";

  if (!message) {
    return NextResponse.json(
      { error: "Please enter a message before sending." },
      { status: 400 }
    );
  }

  if (!isAnonymous) {
    if (!name) {
      return NextResponse.json(
        { error: "Please enter your name." },
        { status: 400 }
      );
    }
    if (!email || !EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }
  }

  const botToken = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = process.env.TELEGRAM_CHAT_ID?.trim();

  if (!botToken || !chatId) {
    return NextResponse.json(
      {
        error:
          "Telegram delivery is not configured yet (missing bot token or chat ID).",
      },
      { status: 500 }
    );
  }

  const details = collectRequestDetails(request, body.meta);

  const text = formatTelegramMessage({
    isAnonymous,
    alias,
    name,
    email,
    message,
    details,
  });

  try {
    const result = await sendTelegramMessage(botToken, chatId, text);

    if (!result.ok) {
      console.error(
        "Telegram sendMessage failed:",
        result.status,
        result.description ?? "Unknown error"
      );
      return NextResponse.json(
        { error: "Failed to deliver message to Telegram. Please try again." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Telegram delivery error:", err);
    return NextResponse.json(
      { error: "Network error while delivering message. Please try again." },
      { status: 502 }
    );
  }
}
