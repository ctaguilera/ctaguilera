# YouTube Niche Explorer

A dashboard for YouTube content creators to discover profitable niches using **VidIQ** and **NexLev** data — keyword metrics, channel analytics, revenue estimates, trending content, and breakout opportunities in one place.

## Features

- **Keyword Research** — Volume, competition, and opportunity scores (VidIQ)
- **Channel Discovery** — Established and emerging channels in your niche (VidIQ + NexLev)
- **Revenue & RPM data** — Estimated monthly revenue and ad rates per channel (NexLev)
- **Breakout Channels** — Fast-rising creators to watch (VidIQ)
- **Trending Videos** — Top content by views-per-hour velocity (VidIQ)
- **Opportunity Score** — Composite 0–100 score combining keyword + channel + revenue signals
- **Filters** — Format (long/short/mixed), subscriber range, country, faceless-only

## Setup

```bash
cp .env.local.example .env.local
# Fill in your API keys, then:
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

| Variable | Description |
|---|---|
| `ANTHROPIC_API_KEY` | Anthropic API key — powers the multi-tool orchestration agent |
| `VIDIQ_API_KEY` | VidIQ API key for keyword + channel data |
| `NEXLEV_API_KEY` | NexLev API key for revenue + niche analytics |
| `VIDIQ_MCP_URL` | (Optional) Override VidIQ MCP server URL |
| `NEXLEV_MCP_URL` | (Optional) Override NexLev MCP server URL |

## Architecture

1. User submits a niche query with optional filters via the search form
2. `POST /api/explore` calls `analyzeNiche()` in `src/lib/niche-analyzer.ts`
3. A Claude agent is spun up with VidIQ and NexLev as MCP servers
4. The agent calls tools in parallel: keyword research, channel search, niche finder, trending videos, breakout channels
5. Results are scored and returned as a structured `NicheReport`
6. The dashboard renders the opportunity score, keywords, channels, and trending content

## Deploying

The app works anywhere Node.js runs. For Vercel, set the three required environment variables in your project settings.
