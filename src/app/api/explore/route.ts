import { NextRequest, NextResponse } from "next/server";
import { analyzeNiche } from "@/lib/niche-analyzer";
import { NicheExploreParams, ExploreResponse } from "@/lib/types";

export const runtime = "nodejs";
export const maxDuration = 120;

export async function POST(req: NextRequest): Promise<NextResponse<ExploreResponse>> {
  try {
    const body: NicheExploreParams = await req.json();

    if (!body.query?.trim()) {
      return NextResponse.json({ success: false, error: "Query is required" }, { status: 400 });
    }

    if (!process.env.ANTHROPIC_API_KEY) {
      return NextResponse.json(
        { success: false, error: "ANTHROPIC_API_KEY is not configured" },
        { status: 500 }
      );
    }

    const report = await analyzeNiche(body);
    return NextResponse.json({ success: true, report });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    console.error("[explore]", message);
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
