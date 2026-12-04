import https from "node:https";
import { NextRequest, NextResponse } from "next/server";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_MESSAGE_LENGTH = 2200;

interface ContactMeta {
  timezone?: string;
  localTime?: string;
  screen?: string;
  viewport?: string;
  pixelRatio?: string;
  orientation?: string;
  colorScheme?: string;
  language?: string;
  languages?: string;
  platform?: string;
  deviceModel?: string;
  osVersion?: string;
  architecture?: string;
  cpuCores?: string;
  deviceMemoryGb?: string;
  touchPoints?: string;
  gpu?: string;
  connection?: string;
  cookiesEnabled?: boolean;
  webdriver?: boolean;
  timeOnPageSec?: number;
  historyLength?: number;
  aliasShuffles?: number;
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

interface IpLookupInfo {
  success?: boolean;
  country?: string;
  country_code?: string;
  region?: string;
  city?: string;
  postal?: string;
  latitude?: number;
  longitude?: number;
  flag?: { emoji?: string };
  connection?: { asn?: number; org?: string; isp?: string };
  timezone?: { id?: string; utc?: string };
}

interface RequestDetails {
  dhakaTime: string;
  visitorLocalTime: string;
  utcTime: string;
  ip: string;
  ipChain: string;
  location: string;
  coordinates: string;
  isp: string;
  asnOrg: string;
  device: string;
  os: string;
  browser: string;
  hardware: string;
  gpu: string;
  display: string;
  colorScheme: string;
  connection: string;
  timezone: string;
  languages: string;
  flags: string;
  sessionStats: string;
  referrer: string;
  pageUrl: string;
  host: string;
  vercelRegion: string;
  rawUa: string;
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

function getClientIpInfo(headers: Headers): { ip: string; ipChain: string } {
  const forwardedFor = headers.get("x-forwarded-for")?.trim() || "";
  const chainParts = forwardedFor
    ? forwardedFor
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
    : [];

  const primary =
    chainParts[0] ||
    headers.get("cf-connecting-ip")?.trim() ||
    headers.get("x-real-ip")?.trim() ||
    headers.get("x-client-ip")?.trim() ||
    "Unknown (Localhost)";

  const ipChain = chainParts.length > 1 ? chainParts.join(" → ") : "";
  return { ip: primary, ipChain };
}

function isPrivateOrLocalIp(ip: string): boolean {
  const normalized = ip.replace(/^::ffff:/i, "").toLowerCase();
  if (!normalized || normalized.startsWith("unknown")) return true;
  if (
    normalized === "::1" ||
    normalized === "localhost" ||
    normalized.startsWith("127.") ||
    normalized.startsWith("10.") ||
    normalized.startsWith("192.168.") ||
    normalized.startsWith("169.254.") ||
    normalized.startsWith("fc") ||
    normalized.startsWith("fd") ||
    normalized.startsWith("fe80:")
  ) {
    return true;
  }
  const match172 = normalized.match(/^172\.(\d+)\./);
  if (match172) {
    const second = Number(match172[1]);
    if (second >= 16 && second <= 31) return true;
  }
  return false;
}

function requestJsonIpv4<T>(
  url: string,
  options: { method?: "GET" | "POST"; payload?: string; timeoutMs?: number } = {}
): Promise<{ status: number; data: T | null }> {
  const { method = "GET", payload, timeoutMs = 15000 } = options;
  return new Promise((resolve, reject) => {
    const headers: Record<string, string | number> = {};
    if (payload !== undefined) {
      headers["Content-Type"] = "application/json";
      headers["Content-Length"] = Buffer.byteLength(payload);
    }

    const req = https.request(
      url,
      {
        method,
        family: 4,
        timeout: timeoutMs,
        headers,
      },
      (res) => {
        const chunks: Buffer[] = [];
        res.on("data", (chunk: Buffer) => chunks.push(chunk));
        res.on("end", () => {
          const raw = Buffer.concat(chunks).toString("utf8");
          let parsed: T | null = null;
          try {
            parsed = JSON.parse(raw) as T;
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
    if (payload !== undefined) {
      req.write(payload);
    }
    req.end();
  });
}

async function lookupIpInfo(ip: string): Promise<IpLookupInfo | null> {
  const cleanIp = ip.replace(/^::ffff:/i, "").trim();
  if (isPrivateOrLocalIp(cleanIp)) return null;

  try {
    const res = await requestJsonIpv4<IpLookupInfo>(
      `https://ipwho.is/${encodeURIComponent(cleanIp)}`,
      { method: "GET", timeoutMs: 1500 }
    );
    if (res.status >= 200 && res.status < 300 && res.data?.success) {
      return res.data;
    }
  } catch {
    // Non-fatal: never block contact delivery if IP lookup fails or times out
  }
  return null;
}

function getHeaderGeoLocation(headers: Headers): string {
  const city = safeDecode(headers.get("x-vercel-ip-city"));
  const region = safeDecode(headers.get("x-vercel-ip-country-region"));
  const country = safeDecode(
    headers.get("x-vercel-ip-country") || headers.get("cf-ipcountry")
  );
  const parts = [city, region, country].filter(Boolean);
  return parts.length > 0 ? parts.join(", ") : "";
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

async function collectRequestDetails(
  request: NextRequest,
  meta: ContactMeta | undefined,
  message: string
): Promise<RequestDetails> {
  const now = new Date();
  const headers = request.headers;
  const ua = headers.get("user-agent")?.trim() || "Unknown";
  const { device, os, browser } = parseUserAgent(ua, headers);
  const { ip, ipChain } = getClientIpInfo(headers);

  const [ipGeo] = await Promise.all([lookupIpInfo(ip)]);

  const headerLocation = getHeaderGeoLocation(headers);
  const ipGeoLocation = ipGeo
    ? [
        ipGeo.flag?.emoji,
        [ipGeo.city, ipGeo.region, ipGeo.country, ipGeo.postal]
          .filter(Boolean)
          .join(", "),
      ]
        .filter(Boolean)
        .join(" ")
    : "";

  const location =
    ipGeoLocation ||
    headerLocation ||
    (isPrivateOrLocalIp(ip) ? "Localhost (Dev)" : "Unknown");

  const latHeader = safeDecode(headers.get("x-vercel-ip-latitude"));
  const lonHeader = safeDecode(headers.get("x-vercel-ip-longitude"));
  const lat =
    typeof ipGeo?.latitude === "number" ? String(ipGeo.latitude) : latHeader;
  const lon =
    typeof ipGeo?.longitude === "number" ? String(ipGeo.longitude) : lonHeader;
  const coordinates = lat && lon ? `${lat}, ${lon}` : "";

  const isp = ipGeo?.connection?.isp?.trim() || "";
  const org = ipGeo?.connection?.org?.trim() || "";
  const asn = ipGeo?.connection?.asn ? `AS${ipGeo.connection.asn}` : "";
  const asnOrg = [asn, org && org !== isp ? org : ""].filter(Boolean).join(" · ");

  const serverTimezone = safeDecode(headers.get("x-vercel-ip-timezone"));
  const clientTimezone = cleanField(meta?.timezone, 80);
  const ipTimezone = ipGeo?.timezone?.id
    ? `${ipGeo.timezone.id}${ipGeo.timezone.utc ? ` (${ipGeo.timezone.utc})` : ""}`
    : "";

  const languages =
    cleanField(meta?.languages, 100) ||
    cleanField(meta?.language, 40) ||
    headers.get("accept-language")?.split(",").slice(0, 3).join(",").trim() ||
    "Unknown";

  const deviceModel = cleanField(meta?.deviceModel, 80);
  const osVersion = cleanField(meta?.osVersion, 40);
  const architecture = cleanField(meta?.architecture, 40);
  const platform = cleanField(meta?.platform, 40);

  const enrichedDevice = deviceModel ? `${device} (${deviceModel})` : device;
  const enrichedOs =
    osVersion && !os.includes(osVersion) ? `${os} (ver ${osVersion})` : os;

  const hardware = [
    architecture,
    !architecture ? platform : "",
    cleanField(meta?.cpuCores, 30),
    cleanField(meta?.deviceMemoryGb, 30),
    cleanField(meta?.touchPoints, 40),
  ]
    .filter(Boolean)
    .join(" · ");

  const screen = cleanField(meta?.screen, 40);
  const viewport = cleanField(meta?.viewport, 40);
  const pixelRatio = cleanField(meta?.pixelRatio, 16);
  const orientation = cleanField(meta?.orientation, 30);
  const display = [
    screen ? `${screen}${pixelRatio ? ` @${pixelRatio}` : ""}` : "",
    viewport ? `VP ${viewport}` : "",
    orientation,
  ]
    .filter(Boolean)
    .join(" · ");

  const flagParts = [
    meta?.cookiesEnabled === false ? "Cookies OFF" : "Cookies ON",
    meta?.webdriver ? "⚠️ WebDriver/Bot" : "",
  ].filter(Boolean);

  const wordCount = message.split(/\s+/).filter(Boolean).length;
  const sessionParts = [
    `${message.length} chars (${wordCount} words)`,
    typeof meta?.timeOnPageSec === "number"
      ? `${meta.timeOnPageSec}s on page`
      : "",
    typeof meta?.historyLength === "number"
      ? `Hist: ${meta.historyLength}`
      : "",
    typeof meta?.aliasShuffles === "number" && meta.aliasShuffles > 0
      ? `Alias shuffled ${meta.aliasShuffles}×`
      : "",
  ].filter(Boolean);

  const referrerHeader = headers.get("referer")?.trim() || "";
  const clientReferrer = cleanField(meta?.referrer, 160);

  return {
    dhakaTime: formatDhakaDateTime(now),
    visitorLocalTime: cleanField(meta?.localTime, 60),
    utcTime: now.toISOString().replace("T", " ").slice(0, 19) + " UTC",
    ip,
    ipChain,
    location,
    coordinates,
    isp,
    asnOrg,
    device: enrichedDevice,
    os: enrichedOs,
    browser,
    hardware,
    gpu: cleanField(meta?.gpu, 100),
    display,
    colorScheme: cleanField(meta?.colorScheme, 20),
    connection: cleanField(meta?.connection, 80),
    timezone: clientTimezone || ipTimezone || serverTimezone || "Unknown",
    languages,
    flags: flagParts.join(" · "),
    sessionStats: sessionParts.join(" · "),
    referrer: clientReferrer || referrerHeader.slice(0, 160) || "Direct",
    pageUrl: cleanField(meta?.pageUrl, 160),
    host: headers.get("host")?.trim() || "",
    vercelRegion: process.env.VERCEL_REGION || "",
    rawUa: ua.slice(0, 170),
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

  const metaLines: string[] = [
    "",
    "──────────────",
    `🕒 <b>Time (BDT):</b> ${escapeTelegramHtml(details.dhakaTime)}`,
    ...(details.visitorLocalTime
      ? [`🕰️ <b>Visitor Local:</b> ${escapeTelegramHtml(details.visitorLocalTime)}`]
      : []),
    `🌐 <b>IP:</b> <code>${escapeTelegramHtml(details.ip)}</code>`,
    ...(details.ipChain
      ? [`🔀 <b>IP Chain:</b> <code>${escapeTelegramHtml(details.ipChain)}</code>`]
      : []),
    `📍 <b>Location:</b> ${escapeTelegramHtml(details.location)}`,
    ...(details.coordinates
      ? [
          `🗺️ <b>Coords:</b> <a href="https://maps.google.com/?q=${encodeURIComponent(
            details.coordinates
          )}">${escapeTelegramHtml(details.coordinates)}</a>`,
        ]
      : []),
    ...(details.isp ? [`📡 <b>ISP:</b> ${escapeTelegramHtml(details.isp)}`] : []),
    ...(details.asnOrg
      ? [`🏢 <b>Network:</b> ${escapeTelegramHtml(details.asnOrg)}`]
      : []),
    `📱 <b>Device / OS:</b> ${escapeTelegramHtml(
      `${details.device} · ${details.os} · ${details.browser}`
    )}`,
    ...(details.hardware
      ? [`⚙️ <b>Hardware:</b> ${escapeTelegramHtml(details.hardware)}`]
      : []),
    ...(details.gpu ? [`🎮 <b>GPU:</b> ${escapeTelegramHtml(details.gpu)}`] : []),
    ...(details.display
      ? [`🖥️ <b>Display:</b> ${escapeTelegramHtml(details.display)}`]
      : []),
    ...(details.connection || details.colorScheme
      ? [
          `📶 <b>Net / Theme:</b> ${escapeTelegramHtml(
            [details.connection, details.colorScheme ? `${details.colorScheme} Mode` : ""]
              .filter(Boolean)
              .join(" · ")
          )}`,
        ]
      : []),
    `🌍 <b>TZ / Langs:</b> ${escapeTelegramHtml(details.timezone)} · ${escapeTelegramHtml(details.languages)}`,
    `📊 <b>Session:</b> ${escapeTelegramHtml(details.sessionStats)}`,
    `🛡️ <b>Env:</b> ${escapeTelegramHtml(
      [details.flags, details.vercelRegion ? `Edge: ${details.vercelRegion}` : ""]
        .filter(Boolean)
        .join(" · ")
    )}`,
    `🔗 <b>Referrer:</b> ${escapeTelegramHtml(details.referrer)}`,
    ...(details.pageUrl
      ? [`📄 <b>Page:</b> ${escapeTelegramHtml(details.pageUrl)}`]
      : details.host
        ? [`📄 <b>Host:</b> ${escapeTelegramHtml(details.host)}`]
        : []),
    `🔍 <b>UA:</b> <code>${escapeTelegramHtml(details.rawUa)}</code>`,
  ];

  const bodyPrefix = [...headerLines, ""].join("\n");
  const metaSuffix = metaLines.join("\n");
  const allowedMessageChars = Math.max(200, 3950 - bodyPrefix.length - metaSuffix.length);
  const boundedMessage =
    safeMessage.length > allowedMessageChars
      ? `${safeMessage.slice(0, allowedMessageChars - 3).replace(/&[^;\s]{0,5}$/, "")}...`
      : safeMessage;

  return `${bodyPrefix}\n${boundedMessage}\n${metaSuffix}`;
}

interface TelegramApiResponse {
  ok?: boolean;
  description?: string;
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
      const res = await requestJsonIpv4<TelegramApiResponse>(endpoint, {
        method: "POST",
        payload,
        timeoutMs: 15000,
      });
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

  const details = await collectRequestDetails(request, body.meta, message);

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
