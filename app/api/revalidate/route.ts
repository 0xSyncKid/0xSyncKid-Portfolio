import { revalidatePath, revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { normalizeRemoteUrl } from "@/app/data";

export async function GET(request: NextRequest) {
  const secret = request.nextUrl.searchParams.get("secret");
  const expectedSecret = process.env.REVALIDATION_SECRET;

  if (expectedSecret && secret !== expectedSecret) {
    return NextResponse.json(
      { error: "Invalid secret parameter." },
      { status: 401 }
    );
  }

  // Revalidate the data tag and homepage path
  revalidateTag("portfolio_data", "page");
  revalidatePath("/");

  const rawUrl =
    process.env.PORTFOLIO_DATA_URL ||
    process.env.NEXT_PUBLIC_PORTFOLIO_DATA_URL;

  const remoteUrl = rawUrl ? normalizeRemoteUrl(rawUrl) : null;

  return NextResponse.json({
    revalidated: true,
    timestamp: new Date().toISOString(),
    dataSource: remoteUrl ? "remote" : "local",
    remoteUrl: remoteUrl || null,
    message: remoteUrl
      ? `Cache cleared. Next request will pull fresh data from: ${remoteUrl}`
      : "Cache cleared. Running on local codebase fallback data (app/data/portfolio.ts).",
  });
}

export async function POST(request: NextRequest) {
  return GET(request);
}
