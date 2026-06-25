"use client";
import { NicheReport as NicheReportType } from "@/lib/types";
import OpportunityScore from "./OpportunityScore";
import KeywordTable from "./KeywordTable";
import ChannelCard from "./ChannelCard";
import TrendingVideos from "./TrendingVideos";

interface Props {
  report: NicheReportType;
}

export default function NicheReport({ report }: Props) {
  const {
    query,
    generatedAt,
    opportunity,
    keywords,
    channels,
    breakoutChannels,
    trendingVideos,
    summary,
    topTags,
  } = report;

  const vidiqChannels = channels.filter((c) => c.source === "vidiq");
  const nexlevChannels = channels.filter((c) => c.source === "nexlev");

  return (
    <div className="space-y-6 fade-in">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-100">
            Niche Report:{" "}
            <span className="text-blue-400">"{query}"</span>
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Generated {new Date(generatedAt).toLocaleString()}
          </p>
        </div>
      </div>

      {/* Summary */}
      {summary && (
        <div className="bg-blue-950/40 border border-blue-800/40 rounded-xl p-4">
          <p className="text-gray-300 text-sm leading-relaxed">{summary}</p>
        </div>
      )}

      {/* Top row: score + tags */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-2">
          <OpportunityScore opportunity={opportunity} />
        </div>
        {topTags.length > 0 && (
          <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-gray-400 mb-3">
              Top Tags
            </h2>
            <div className="flex flex-wrap gap-2">
              {topTags.map((tag, i) => (
                <span
                  key={i}
                  className="px-3 py-1 rounded-full bg-gray-800 text-gray-300 text-xs font-medium border border-gray-700"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Keywords */}
      {keywords.length > 0 && <KeywordTable keywords={keywords} />}

      {/* Trending Videos */}
      {trendingVideos.length > 0 && <TrendingVideos videos={trendingVideos} />}

      {/* Breakout / Emerging Channels */}
      {breakoutChannels.length > 0 && (
        <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-gray-400">
              Breakout Channels
            </h2>
            <span className="text-xs text-gray-500">Fast-rising · VidIQ</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {breakoutChannels.map((ch, i) => (
              <ChannelCard key={ch.id ?? i} channel={ch} badge="Breakout" />
            ))}
          </div>
        </div>
      )}

      {/* VidIQ Channels */}
      {vidiqChannels.length > 0 && (
        <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-gray-400">
              Established Channels
            </h2>
            <span className="text-xs text-gray-500">VidIQ</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {vidiqChannels.map((ch, i) => (
              <ChannelCard key={ch.id ?? i} channel={ch} />
            ))}
          </div>
        </div>
      )}

      {/* NexLev Channels */}
      {nexlevChannels.length > 0 && (
        <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-gray-400">
              Revenue & Growth Data
            </h2>
            <span className="text-xs text-gray-500">NexLev</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {nexlevChannels.map((ch, i) => (
              <ChannelCard key={ch.id ?? i} channel={ch} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
