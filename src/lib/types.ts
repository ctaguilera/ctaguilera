export interface NicheExploreParams {
  query: string;
  contentFormat?: "long" | "short" | "mixed";
  minSubscribers?: number;
  maxSubscribers?: number;
  country?: string;
  faceless?: boolean;
}

export interface KeywordMetric {
  keyword: string;
  volume: number;
  competition: number;
  score: number;
  estimatedMonthlySearches?: number;
}

export interface ChannelResult {
  id: string;
  title: string;
  subscribers: number;
  totalViews: number;
  avgViewsPerVideo?: number;
  monthlyRevenue?: number;
  rpm?: number;
  outlierScore?: number;
  uploadsPerWeek?: number;
  channelType?: string;
  country?: string;
  description?: string;
  thumbnailUrl?: string;
  subsGrowth30d?: number;
  source: "vidiq" | "nexlev";
  tags?: string[];
  quality?: string;
  isFaceless?: boolean;
  url?: string;
}

export interface TrendingVideo {
  videoId: string;
  title: string;
  channelTitle: string;
  viewCount: number;
  vph: number;
  publishedAt: string;
  thumbnailUrl?: string;
  engagementRate?: number;
}

export interface NicheOpportunity {
  score: number; // 0–100
  label: string;
  reasons: string[];
  warnings: string[];
}

export interface NicheReport {
  query: string;
  generatedAt: string;
  opportunity: NicheOpportunity;
  keywords: KeywordMetric[];
  channels: ChannelResult[];
  trendingVideos: TrendingVideo[];
  breakoutChannels: ChannelResult[];
  summary: string;
  topTags: string[];
}

export interface ExploreResponse {
  success: boolean;
  report?: NicheReport;
  error?: string;
}
