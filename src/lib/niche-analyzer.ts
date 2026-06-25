import Anthropic from "@anthropic-ai/sdk";
import {
  NicheExploreParams,
  NicheReport,
  KeywordMetric,
  ChannelResult,
  TrendingVideo,
  NicheOpportunity,
} from "./types";

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

// VidIQ MCP server config
const VIDIQ_MCP: Anthropic.Beta.BetaRequestMCPServerURLDefinition = {
  type: "url",
  url: process.env.VIDIQ_MCP_URL ?? "https://mcp.vidiq.com/mcp",
  name: "vidiq",
  authorization_token: process.env.VIDIQ_API_KEY,
};

// NexLev MCP server config
const NEXLEV_MCP: Anthropic.Beta.BetaRequestMCPServerURLDefinition = {
  type: "url",
  url: process.env.NEXLEV_MCP_URL ?? "https://mcp.nexlev.io/mcp",
  name: "nexlev",
  authorization_token: process.env.NEXLEV_API_KEY,
};

const SYSTEM_PROMPT = `You are a YouTube niche analysis expert. When given a niche query, you will:
1. Research keyword metrics using VidIQ keyword research tools
2. Find relevant channels using both VidIQ channel search and NexLev niche finder
3. Identify trending and breakout content in the niche
4. Find faceless/breakout channels with high outlier scores using NexLev

Always call tools in parallel where possible. Return results as structured JSON matching the requested schema exactly.
Focus on actionable insights for content creators entering this niche.`;

function scoreOpportunity(
  keywords: KeywordMetric[],
  channels: ChannelResult[],
  breakoutChannels: ChannelResult[]
): NicheOpportunity {
  let score = 50;
  const reasons: string[] = [];
  const warnings: string[] = [];

  // Keyword score component (0-30 pts)
  if (keywords.length > 0) {
    const avgScore = keywords.reduce((s, k) => s + k.score, 0) / keywords.length;
    const kwPoints = Math.round((avgScore / 100) * 30);
    score += kwPoints - 15;
    if (avgScore > 60) reasons.push("Strong keyword opportunity scores");
    if (avgScore < 30) warnings.push("Keywords are highly competitive");
  }

  // Revenue potential (0-20 pts)
  const withRevenue = channels.filter((c) => c.monthlyRevenue);
  if (withRevenue.length > 0) {
    const avgRevenue = withRevenue.reduce((s, c) => s + (c.monthlyRevenue ?? 0), 0) / withRevenue.length;
    if (avgRevenue > 2000) { score += 15; reasons.push("High revenue potential ($2K+/mo avg)"); }
    else if (avgRevenue > 500) { score += 8; reasons.push("Moderate revenue potential"); }
    else if (avgRevenue < 100) { score -= 5; warnings.push("Low monetization in this niche"); }
  }

  // Breakout signals (0-20 pts)
  const highOutliers = breakoutChannels.filter((c) => (c.outlierScore ?? 0) >= 2);
  if (highOutliers.length >= 3) { score += 15; reasons.push(`${highOutliers.length} breakout channels spotted`); }
  else if (highOutliers.length >= 1) { score += 8; reasons.push("Some breakout channels present"); }

  // Growth signals
  const growing = channels.filter((c) => (c.subsGrowth30d ?? 0) > 5);
  if (growing.length > channels.length * 0.5) { score += 5; reasons.push("Most channels show strong growth"); }

  // Saturation check
  const bigChannels = channels.filter((c) => c.subscribers > 500_000);
  if (bigChannels.length > channels.length * 0.7) {
    score -= 10;
    warnings.push("Niche dominated by large channels (500K+)");
  }

  score = Math.max(5, Math.min(99, score));

  let label = "Low Opportunity";
  if (score >= 75) label = "High Opportunity";
  else if (score >= 55) label = "Moderate Opportunity";
  else if (score >= 35) label = "Growing Niche";

  return { score, label, reasons, warnings };
}

export async function analyzeNiche(params: NicheExploreParams): Promise<NicheReport> {
  const { query, contentFormat = "long", minSubscribers, maxSubscribers, country, faceless } = params;

  const userPrompt = `Analyze the YouTube niche: "${query}"
Format: ${contentFormat} | Country: ${country ?? "any"} | Faceless only: ${faceless ?? false}
Subscriber range: ${minSubscribers ?? 0} – ${maxSubscribers ?? "unlimited"}

Please perform ALL of these steps by calling the appropriate tools:

1. **VidIQ Keyword Research**: Call vidiq_keyword_research with keyword="${query}", mode="research" to get volume/competition/score for "${query}" and related keywords.

2. **VidIQ Channel Search**: Call vidiq_channel_search with query="${query}"${contentFormat !== "mixed" ? `, channelType="${contentFormat}"` : ""}${minSubscribers ? `, subscriberCountMin=${minSubscribers}` : ""}${maxSubscribers ? `, subscriberCountMax=${maxSubscribers}` : ""}${country ? `, country=["${country}"]` : ""}, limit=15 to find established channels.

3. **NexLev Niche Finder**: Call search_niche_finder_channels with query="${query}"${faceless ? ", isFaceless=true" : ""}${minSubscribers ? `, minSubscribers=${minSubscribers}` : ""}${maxSubscribers ? `, maxSubscribers=${maxSubscribers}` : ""}${country ? `, location="${country}"` : ""}, limit=15 to find channels with revenue/RPM data.

4. **VidIQ Breakout Channels**: Call vidiq_channel_search with query="${query}", breakoutChannel=true, limit=10 to find emerging channels.

5. **VidIQ Trending Videos**: Call vidiq_trending_videos with videoFormat="${contentFormat === "short" ? "short" : "long"}", titleQuery="${query}", limit=8 to find hot content.

After gathering all data, return a JSON object with EXACTLY this structure (fill in real data from tool results):
{
  "keywords": [{ "keyword": string, "volume": number(0-100), "competition": number(0-100), "score": number(0-100), "estimatedMonthlySearches": number }],
  "channels": [{ "id": string, "title": string, "subscribers": number, "totalViews": number, "avgViewsPerVideo": number, "monthlyRevenue": number|null, "rpm": number|null, "outlierScore": number|null, "uploadsPerWeek": number|null, "channelType": string, "country": string|null, "subsGrowth30d": number|null, "source": "vidiq"|"nexlev", "tags": string[], "isFaceless": boolean, "url": string }],
  "breakoutChannels": [same structure as channels],
  "trendingVideos": [{ "videoId": string, "title": string, "channelTitle": string, "viewCount": number, "vph": number, "publishedAt": string, "engagementRate": number|null }],
  "topTags": [string],
  "summary": "2-3 sentence expert summary of this niche opportunity"
}

Return ONLY the JSON, no markdown fences.`;

  const response = await anthropic.beta.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 8000,
    mcp_servers: [VIDIQ_MCP, NEXLEV_MCP],
    system: SYSTEM_PROMPT,
    messages: [{ role: "user", content: userPrompt }],
    betas: ["mcp-client-2025-04-04"],
  });

  // Extract the JSON text block from the response
  const textBlock = response.content.find((b) => b.type === "text");
  if (!textBlock || textBlock.type !== "text") {
    throw new Error("No text response from analysis agent");
  }

  let raw: {
    keywords?: unknown[];
    channels?: unknown[];
    breakoutChannels?: unknown[];
    trendingVideos?: unknown[];
    topTags?: string[];
    summary?: string;
  };
  try {
    // Strip any accidental markdown fences
    const cleaned = textBlock.text.replace(/^```json?\s*/i, "").replace(/```\s*$/i, "").trim();
    raw = JSON.parse(cleaned);
  } catch {
    throw new Error("Failed to parse analysis response: " + textBlock.text.slice(0, 200));
  }

  const keywords = (raw.keywords ?? []) as KeywordMetric[];
  const channels = (raw.channels ?? []) as ChannelResult[];
  const breakoutChannels = (raw.breakoutChannels ?? []) as ChannelResult[];
  const trendingVideos = (raw.trendingVideos ?? []) as TrendingVideo[];

  const opportunity = scoreOpportunity(keywords, channels, breakoutChannels);

  return {
    query,
    generatedAt: new Date().toISOString(),
    opportunity,
    keywords,
    channels,
    breakoutChannels,
    trendingVideos,
    summary: raw.summary ?? "",
    topTags: raw.topTags ?? [],
  };
}
