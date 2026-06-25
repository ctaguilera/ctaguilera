"use client";
import { KeywordMetric } from "@/lib/types";

interface Props {
  keywords: KeywordMetric[];
}

function ScoreBar({ value, color }: { value: number; color: string }) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 bg-gray-800 rounded-full h-1.5">
        <div
          className="h-1.5 rounded-full transition-all"
          style={{ width: `${value}%`, backgroundColor: color }}
        />
      </div>
      <span className="text-xs text-gray-400 w-6 text-right">{value}</span>
    </div>
  );
}

export default function KeywordTable({ keywords }: Props) {
  if (!keywords.length) return null;

  return (
    <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-gray-400">
          Keyword Research
        </h2>
        <span className="text-xs text-gray-500">Powered by VidIQ</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-xs text-gray-500 uppercase border-b border-gray-800">
              <th className="text-left py-2 pr-4 font-medium">Keyword</th>
              <th className="text-left py-2 pr-4 w-36 font-medium">Volume</th>
              <th className="text-left py-2 pr-4 w-36 font-medium">Competition</th>
              <th className="text-left py-2 w-36 font-medium">Score</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800/50">
            {keywords.map((kw, i) => (
              <tr key={i} className="hover:bg-gray-800/30 transition-colors">
                <td className="py-2.5 pr-4 font-medium text-gray-200">{kw.keyword}</td>
                <td className="py-2.5 pr-4">
                  <ScoreBar value={kw.volume} color="#3b82f6" />
                </td>
                <td className="py-2.5 pr-4">
                  <ScoreBar value={kw.competition} color="#ef4444" />
                </td>
                <td className="py-2.5">
                  <ScoreBar
                    value={kw.score}
                    color={kw.score >= 60 ? "#22c55e" : kw.score >= 40 ? "#f59e0b" : "#6b7280"}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
