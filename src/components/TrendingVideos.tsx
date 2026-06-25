"use client";
import { TrendingVideo } from "@/lib/types";

interface Props {
  videos: TrendingVideo[];
}

function fmt(n: number): string {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + "M";
  if (n >= 1_000) return (n / 1_000).toFixed(1) + "K";
  return n.toString();
}

function timeAgo(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const days = Math.floor(diff / 86_400_000);
  if (days === 0) return "Today";
  if (days === 1) return "Yesterday";
  if (days < 7) return `${days}d ago`;
  if (days < 30) return `${Math.floor(days / 7)}w ago`;
  return `${Math.floor(days / 30)}mo ago`;
}

export default function TrendingVideos({ videos }: Props) {
  if (!videos.length) return null;

  return (
    <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-gray-400">
          Trending Now
        </h2>
        <span className="text-xs text-gray-500">Powered by VidIQ</span>
      </div>
      <div className="space-y-3">
        {videos.map((v, i) => (
          <div
            key={v.videoId ?? i}
            className="flex items-start gap-3 p-3 rounded-xl bg-gray-800/40 hover:bg-gray-800 transition-colors"
          >
            <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-gray-700 flex items-center justify-center text-xs font-bold text-gray-400">
              #{i + 1}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-200 line-clamp-2">{v.title}</p>
              <p className="text-xs text-gray-500 mt-0.5">{v.channelTitle}</p>
              <div className="flex items-center gap-3 mt-1.5 flex-wrap">
                <span className="text-xs text-gray-400">{fmt(v.viewCount)} views</span>
                <span className="text-xs text-red-400 font-medium">{fmt(v.vph)} VPH</span>
                {v.engagementRate != null && (
                  <span className="text-xs text-blue-400">
                    {(v.engagementRate * 100).toFixed(1)}% eng
                  </span>
                )}
                <span className="text-xs text-gray-600">{timeAgo(v.publishedAt)}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
