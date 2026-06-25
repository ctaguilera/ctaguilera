"use client";
import { useState } from "react";
import SearchForm from "@/components/SearchForm";
import NicheReport from "@/components/NicheReport";
import { NicheExploreParams, NicheReport as NicheReportType, ExploreResponse } from "@/lib/types";

const EXAMPLE_QUERIES = [
  "personal finance for beginners",
  "ASMR cooking",
  "true crime documentaries",
  "AI productivity tools",
  "minimalist lifestyle",
  "budget travel vlogs",
];

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState<NicheReportType | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSearch(params: NicheExploreParams) {
    setLoading(true);
    setError(null);
    setReport(null);

    try {
      const res = await fetch("/api/explore", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(params),
      });

      const data: ExploreResponse = await res.json();

      if (!data.success || !data.report) {
        throw new Error(data.error ?? "Failed to analyze niche");
      }

      setReport(data.report);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-950">
      {/* Header */}
      <header className="border-b border-gray-800 bg-gray-900/60 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M21.593 7.203a2.506 2.506 0 0 0-1.762-1.766C18.265 5.007 12 5 12 5s-6.264-.007-7.831.404a2.56 2.56 0 0 0-1.766 1.778c-.413 1.566-.417 4.814-.417 4.814s-.004 3.264.406 4.814c.23.857.905 1.534 1.763 1.765 1.582.43 7.83.437 7.83.437s6.265.007 7.831-.403a2.515 2.515 0 0 0 1.767-1.763c.414-1.565.417-4.812.417-4.812s.02-3.265-.407-4.831zM9.996 15.005l.005-6 5.207 3.005-5.212 2.995z" />
            </svg>
          </div>
          <div>
            <h1 className="text-base font-bold text-gray-100 leading-tight">Niche Explorer</h1>
            <p className="text-xs text-gray-500 leading-tight">VidIQ + NexLev · YouTube Intelligence</p>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8 space-y-8">
        {/* Search Panel */}
        <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
          <p className="text-gray-400 text-sm mb-4">
            Discover profitable YouTube niches. Get keyword metrics, channel insights, revenue data,
            and breakout opportunities — all in one place.
          </p>
          <SearchForm onSearch={handleSearch} loading={loading} />

          {/* Example queries */}
          {!report && !loading && (
            <div className="mt-4 flex items-center gap-2 flex-wrap">
              <span className="text-xs text-gray-600">Try:</span>
              {EXAMPLE_QUERIES.map((q) => (
                <button
                  key={q}
                  onClick={() => handleSearch({ query: q, contentFormat: "long" })}
                  className="text-xs px-3 py-1 rounded-full bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-gray-200 transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Loading skeleton */}
        {loading && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2 h-44 rounded-2xl shimmer" />
              <div className="h-44 rounded-2xl shimmer" />
            </div>
            <div className="h-64 rounded-2xl shimmer" />
            <div className="h-48 rounded-2xl shimmer" />
            <div className="grid grid-cols-3 gap-3">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="h-36 rounded-xl shimmer" />
              ))}
            </div>
            <p className="text-center text-sm text-gray-500 pt-2">
              Pulling data from VidIQ + NexLev… this takes ~30–60 seconds
            </p>
          </div>
        )}

        {/* Error */}
        {error && !loading && (
          <div className="bg-red-950/40 border border-red-800/50 rounded-xl p-4">
            <p className="text-red-400 font-medium text-sm">Analysis failed</p>
            <p className="text-red-300 text-sm mt-1">{error}</p>
            <p className="text-gray-500 text-xs mt-2">
              Ensure ANTHROPIC_API_KEY, VIDIQ_API_KEY, and NEXLEV_API_KEY are set in your .env.local
            </p>
          </div>
        )}

        {/* Report */}
        {report && !loading && <NicheReport report={report} />}
      </main>
    </div>
  );
}
