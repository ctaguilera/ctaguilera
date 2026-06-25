"use client";
import { NicheOpportunity } from "@/lib/types";

interface Props {
  opportunity: NicheOpportunity;
}

export default function OpportunityScore({ opportunity }: Props) {
  const { score, label, reasons, warnings } = opportunity;
  const circumference = 2 * Math.PI * 50;
  const offset = circumference - (score / 100) * circumference;

  const color =
    score >= 75 ? "#22c55e" : score >= 55 ? "#f59e0b" : score >= 35 ? "#3b82f6" : "#ef4444";

  return (
    <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
      <h2 className="text-sm font-semibold uppercase tracking-widest text-gray-400 mb-4">
        Niche Opportunity
      </h2>
      <div className="flex items-center gap-6">
        <div className="relative flex-shrink-0">
          <svg width="120" height="120" viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="50" fill="none" stroke="#1f2937" strokeWidth="10" />
            <circle
              cx="60"
              cy="60"
              r="50"
              fill="none"
              stroke={color}
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              transform="rotate(-90 60 60)"
              style={{ transition: "stroke-dashoffset 1s ease" }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-bold" style={{ color }}>
              {score}
            </span>
            <span className="text-xs text-gray-400">/100</span>
          </div>
        </div>
        <div className="flex-1">
          <p className="text-lg font-semibold mb-3" style={{ color }}>
            {label}
          </p>
          <ul className="space-y-1">
            {reasons.map((r, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                <span className="text-green-400 mt-0.5">✓</span> {r}
              </li>
            ))}
            {warnings.map((w, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                <span className="text-amber-400 mt-0.5">⚠</span> {w}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
