"use client";
import { ChannelResult } from "@/lib/types";

interface Props {
  channel: ChannelResult;
  badge?: string;
}

function fmt(n: number): string {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + "M";
  if (n >= 1_000) return (n / 1_000).toFixed(1) + "K";
  return n.toString();
}

function Stat({ label, value }: { label: string; value: string | number | null | undefined }) {
  if (value == null) return null;
  return (
    <div>
      <p className="text-xs text-gray-500">{label}</p>
      <p className="text-sm font-semibold text-gray-200">{value}</p>
    </div>
  );
}

export default function ChannelCard({ channel, badge }: Props) {
  const outlierColor =
    (channel.outlierScore ?? 0) >= 3
      ? "text-green-400"
      : (channel.outlierScore ?? 0) >= 2
      ? "text-yellow-400"
      : (channel.outlierScore ?? 0) >= 1
      ? "text-blue-400"
      : "text-gray-500";

  return (
    <div className="bg-gray-900 rounded-xl p-4 border border-gray-800 hover:border-gray-600 transition-colors flex flex-col gap-3">
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="font-semibold text-gray-100 truncate">{channel.title}</h3>
            {badge && (
              <span className="text-xs px-2 py-0.5 rounded-full bg-purple-900/60 text-purple-300 border border-purple-700/40 flex-shrink-0">
                {badge}
              </span>
            )}
            {channel.isFaceless && (
              <span className="text-xs px-2 py-0.5 rounded-full bg-gray-800 text-gray-400 flex-shrink-0">
                Faceless
              </span>
            )}
          </div>
          <div className="flex items-center gap-2 mt-1 flex-wrap">
            <span className="text-xs px-2 py-0.5 rounded-full bg-gray-800 text-gray-400">
              {channel.source === "vidiq" ? "VidIQ" : "NexLev"}
            </span>
            {channel.country && (
              <span className="text-xs text-gray-500">{channel.country}</span>
            )}
            {channel.quality && (
              <span
                className={`text-xs ${
                  channel.quality === "high"
                    ? "text-green-500"
                    : channel.quality === "mid"
                    ? "text-yellow-500"
                    : "text-gray-500"
                }`}
              >
                {channel.quality} quality
              </span>
            )}
          </div>
        </div>
        {channel.outlierScore != null && (
          <div className="text-right flex-shrink-0">
            <p className={`text-lg font-bold ${outlierColor}`}>
              {channel.outlierScore.toFixed(1)}×
            </p>
            <p className="text-xs text-gray-500">outlier</p>
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-x-4 gap-y-2">
        <Stat label="Subscribers" value={fmt(channel.subscribers)} />
        <Stat
          label="Avg Views/Video"
          value={channel.avgViewsPerVideo ? fmt(channel.avgViewsPerVideo) : null}
        />
        <Stat
          label="Monthly Revenue"
          value={channel.monthlyRevenue != null ? `$${fmt(channel.monthlyRevenue)}` : null}
        />
        <Stat label="RPM" value={channel.rpm != null ? `$${channel.rpm.toFixed(2)}` : null} />
        <Stat
          label="30d Growth"
          value={
            channel.subsGrowth30d != null
              ? `${channel.subsGrowth30d > 0 ? "+" : ""}${channel.subsGrowth30d.toFixed(1)}%`
              : null
          }
        />
        <Stat
          label="Uploads/wk"
          value={channel.uploadsPerWeek != null ? `${channel.uploadsPerWeek.toFixed(1)}x` : null}
        />
      </div>

      {channel.tags && channel.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {channel.tags.slice(0, 4).map((tag, i) => (
            <span
              key={i}
              className="text-xs px-2 py-0.5 rounded-full bg-gray-800 text-gray-400"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      {channel.url && (
        <a
          href={channel.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-blue-400 hover:text-blue-300 transition-colors"
        >
          View Channel →
        </a>
      )}
    </div>
  );
}
