import { revalidatePath, revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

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

  return NextResponse.json({
    revalidated: true,
    timestamp: new Date().toISOString(),
    message: "Portfolio cache refreshed successfully.",
  });
}

export async function POST(request: NextRequest) {
  return GET(request);
}
