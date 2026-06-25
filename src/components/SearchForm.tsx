"use client";
import { useState } from "react";
import { NicheExploreParams } from "@/lib/types";

interface Props {
  onSearch: (params: NicheExploreParams) => void;
  loading: boolean;
}

export default function SearchForm({ onSearch, loading }: Props) {
  const [query, setQuery] = useState("");
  const [format, setFormat] = useState<"long" | "short" | "mixed">("long");
  const [minSubs, setMinSubs] = useState("");
  const [maxSubs, setMaxSubs] = useState("");
  const [country, setCountry] = useState("");
  const [faceless, setFaceless] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!query.trim() || loading) return;
    onSearch({
      query: query.trim(),
      contentFormat: format,
      minSubscribers: minSubs ? parseInt(minSubs) : undefined,
      maxSubscribers: maxSubs ? parseInt(maxSubs) : undefined,
      country: country.toUpperCase() || undefined,
      faceless: faceless || undefined,
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex gap-3">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="e.g. personal finance, ASMR cooking, true crime..."
          className="flex-1 bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-gray-100 placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
          disabled={loading}
        />
        <button
          type="submit"
          disabled={loading || !query.trim()}
          className="px-6 py-3 bg-blue-600 hover:bg-blue-500 disabled:bg-gray-700 disabled:text-gray-500 text-white rounded-xl font-semibold transition-colors flex items-center gap-2 flex-shrink-0"
        >
          {loading ? (
            <>
              <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeDasharray="31 11" />
              </svg>
              Analyzing...
            </>
          ) : (
            "Explore Niche"
          )}
        </button>
      </div>

      {/* Format toggle */}
      <div className="flex items-center gap-2">
        <span className="text-xs text-gray-500 mr-1">Format:</span>
        {(["long", "short", "mixed"] as const).map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFormat(f)}
            className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
              format === f
                ? "bg-blue-600 text-white"
                : "bg-gray-800 text-gray-400 hover:bg-gray-700"
            }`}
          >
            {f === "long" ? "Long-form" : f === "short" ? "Shorts" : "Mixed"}
          </button>
        ))}
        <button
          type="button"
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="ml-auto text-xs text-gray-500 hover:text-gray-300 transition-colors"
        >
          {showAdvanced ? "Hide filters ↑" : "More filters ↓"}
        </button>
      </div>

      {showAdvanced && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-1">
          <div>
            <label className="text-xs text-gray-500 block mb-1">Min Subscribers</label>
            <input
              type="number"
              value={minSubs}
              onChange={(e) => setMinSubs(e.target.value)}
              placeholder="e.g. 1000"
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-200 placeholder-gray-600 focus:outline-none focus:border-blue-500"
            />
          </div>
          <div>
            <label className="text-xs text-gray-500 block mb-1">Max Subscribers</label>
            <input
              type="number"
              value={maxSubs}
              onChange={(e) => setMaxSubs(e.target.value)}
              placeholder="e.g. 500000"
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-200 placeholder-gray-600 focus:outline-none focus:border-blue-500"
            />
          </div>
          <div>
            <label className="text-xs text-gray-500 block mb-1">Country Code</label>
            <input
              type="text"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              placeholder="US, UK, IN..."
              maxLength={2}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-200 placeholder-gray-600 focus:outline-none focus:border-blue-500"
            />
          </div>
          <div className="flex items-end pb-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={faceless}
                onChange={(e) => setFaceless(e.target.checked)}
                className="w-4 h-4 rounded accent-blue-600"
              />
              <span className="text-sm text-gray-300">Faceless only</span>
            </label>
          </div>
        </div>
      )}
    </form>
  );
}
