import React, { useState, useMemo } from "react";
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Newspaper,
  Pause,
  Play,
  RefreshCw,
  Search,
  X
} from "lucide-react";
import {
  INITIAL_SCRIPTURE_NEWS,
  ScriptureNewsCategory,
  ScriptureNewsItem
} from "../data/scriptureNewsFeed";
import type { NavTab } from "./Navbar";

interface GroundingSource {
  title: string;
  uri: string;
}

interface ScriptureNewsMarqueeProps {
  onNavigateToTab: (tab: NavTab) => void;
}

const VALID_TABS: NavTab[] = [
  "scriptures",
  "manka_daily",
  "vedic_ebooks",
  "calligraphy",
  "csu_sanskrit_nic",
  "veda_pathana",
  "shodasha_sanskars",
  "sanskar_and_devatas",
  "pooja_vidhi"
];

export default function ScriptureNewsMarquee({ onNavigateToTab }: ScriptureNewsMarqueeProps) {
  const [items, setItems] = useState<ScriptureNewsItem[]>(INITIAL_SCRIPTURE_NEWS);
  const [groundingSources, setGroundingSources] = useState<GroundingSource[]>([]);
  const [lastUpdatedLabel, setLastUpdatedLabel] = useState<string>("Curated 2025–2026 Archive");
  const [isPaused, setIsPaused] = useState(false);
  const [isSlowSpeed, setIsSlowSpeed] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [refreshError, setRefreshError] = useState<string | null>(null);

  // Digest Modal State
  const [isDigestOpen, setIsDigestOpen] = useState(false);
  const [selectedNewsId, setSelectedNewsId] = useState<string>(INITIAL_SCRIPTURE_NEWS[0].id);
  const [categoryFilter, setCategoryFilter] = useState<"All" | ScriptureNewsCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const activeStory = useMemo(() => {
    return items.find((i) => i.id === selectedNewsId) || items[0];
  }, [items, selectedNewsId]);

  const activeStoryIndex = items.findIndex((i) => i.id === activeStory?.id);

  const filteredDigestItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      const catMatch = categoryFilter === "All" || item.category === categoryFilter;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        item.headline.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.sourceName.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [items, categoryFilter, searchQuery]);

  const handleOpenStory = (item: ScriptureNewsItem) => {
    setSelectedNewsId(item.id);
    setIsDigestOpen(true);
  };

  const handleRefreshLive = async () => {
    setIsRefreshing(true);
    setRefreshError(null);
    try {
      const res = await fetch("/api/scripture-news");
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || "Unable to retrieve live scripture news.");
      }
      if (Array.isArray(data?.items) && data.items.length > 0) {
        const sanitized: ScriptureNewsItem[] = data.items.map((raw: any, idx: number) => ({
          id: raw.id || `live-news-${idx}`,
          category: raw.category || "Vedic Research",
          dateLabel: raw.dateLabel || "2026",
          headline: String(raw.headline || "Scripture Heritage Dispatch"),
          summary: String(raw.summary || ""),
          scripturalSignificance: String(raw.scripturalSignificance || ""),
          sourceName: String(raw.sourceName || "Web Verified Source"),
          relatedTab: VALID_TABS.includes(raw.relatedTab) ? raw.relatedTab : "scriptures",
          relatedTabLabel: String(raw.relatedTabLabel || "Open Related Section")
        }));
        setItems(sanitized);
        setSelectedNewsId(sanitized[0].id);
        setGroundingSources(Array.isArray(data.groundingSources) ? data.groundingSources : []);
        setLastUpdatedLabel(`Live grounded · ${new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`);
      }
    } catch (err: any) {
      setRefreshError(err?.message || "Failed to refresh live scripture news.");
    } finally {
      setIsRefreshing(false);
    }
  };

  const durationSeconds = isSlowSpeed ? "88s" : "58s";

  const renderTrackItems = (keyPrefix: string) =>
    items.map((item) => (
      <button
        key={`${keyPrefix}-${item.id}`}
        type="button"
        onClick={() => handleOpenStory(item)}
        className="inline-flex items-center gap-2.5 px-4 py-1 text-left text-xs text-stone-200 hover:text-amber-300 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-amber-500 rounded"
      >
        <span className="text-[11px] font-medium text-amber-400">
          {item.category}
        </span>
        <span aria-hidden="true" className="text-stone-600">
          ·
        </span>
        <span className="font-mono text-[11px] tabular-nums text-stone-400">
          {item.dateLabel}
        </span>
        <span aria-hidden="true" className="text-stone-600">
          ·
        </span>
        <span className="font-sans text-xs text-stone-100 hover:text-amber-200">
          {item.headline}
        </span>
        <span aria-hidden="true" className="text-amber-700/70 pl-3">
          /
        </span>
      </button>
    ));

  return (
    <>
      {/* TOP MARQUEE STRIP */}
      <div
        role="region"
        aria-label="Top News on Scriptures of Sanatan Dharma"
        className="w-full bg-[#120e0b] border-b border-[#2e2319] text-stone-200"
      >
        <div className="px-3 md:px-6 h-9 flex items-center gap-3">
          {/* Left Label */}
          <button
            type="button"
            onClick={() => setIsDigestOpen(true)}
            className="flex items-center gap-2 text-xs font-serif font-semibold text-amber-300 hover:text-amber-200 whitespace-nowrap shrink-0 cursor-pointer"
            title="Open Full Scripture News Digest"
          >
            <Newspaper className="w-3.5 h-3.5 text-amber-400" />
            <span>Scripture News</span>
          </button>

          <span aria-hidden="true" className="text-stone-700 shrink-0">
            |
          </span>

          {/* Scrolling Marquee Track */}
          <div className="scripture-marquee-container flex-1 min-w-0 overflow-hidden relative">
            <div
              className="scripture-marquee-track"
              data-paused={isPaused ? "true" : "false"}
              style={{ "--marquee-duration": durationSeconds } as React.CSSProperties}
            >
              <div className="flex items-center">{renderTrackItems("track-a")}</div>
              <div className="flex items-center" aria-hidden="true">
                {renderTrackItems("track-b")}
              </div>
            </div>
          </div>

          {/* Right Action Controls */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              aria-pressed={isPaused}
              title={isPaused ? "Resume marquee scrolling" : "Pause marquee scrolling"}
              className="px-2 py-1 rounded bg-[#1d1712] hover:bg-[#2a2119] border border-[#32261c] text-[11px] text-stone-300 hover:text-amber-200 flex items-center gap-1 whitespace-nowrap cursor-pointer"
            >
              {isPaused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
              <span className="hidden sm:inline">{isPaused ? "Play" : "Pause"}</span>
            </button>

            <button
              type="button"
              onClick={() => setIsSlowSpeed((s) => !s)}
              title="Toggle scroll pace"
              className="hidden md:inline-flex px-2 py-1 rounded bg-[#1d1712] hover:bg-[#2a2119] border border-[#32261c] text-[11px] text-stone-300 hover:text-amber-200 whitespace-nowrap cursor-pointer"
            >
              {isSlowSpeed ? "Slow" : "Normal"}
            </button>

            <button
              type="button"
              onClick={handleRefreshLive}
              disabled={isRefreshing}
              title="Fetch latest scripture headlines from the web"
              className="px-2 py-1 rounded bg-[#1d1712] hover:bg-[#2a2119] border border-[#32261c] text-[11px] text-amber-300 hover:text-amber-200 flex items-center gap-1 whitespace-nowrap cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className={`w-3 h-3 ${isRefreshing ? "animate-spin" : ""}`} />
              <span className="hidden lg:inline">{isRefreshing ? "Updating..." : "Refresh"}</span>
            </button>

            <button
              type="button"
              onClick={() => setIsDigestOpen(true)}
              className="px-2.5 py-1 rounded bg-amber-600 hover:bg-amber-500 text-stone-950 text-[11px] font-semibold tabular-nums whitespace-nowrap cursor-pointer"
            >
              All ({items.length})
            </button>
          </div>
        </div>

        {/* Inline Error Notice (if live refresh failed) */}
        {refreshError && (
          <div className="px-4 py-1.5 bg-[#231512] border-t border-red-900/50 flex items-center justify-between text-xs text-red-200 gap-3">
            <span>{refreshError}</span>
            <button
              type="button"
              onClick={() => setRefreshError(null)}
              className="text-red-300 hover:text-white text-xs underline shrink-0 cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}
      </div>

      {/* FULL SCRIPTURE NEWS DIGEST & STORY READER MODAL */}
      {isDigestOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Sanatan Dharma Scripture News Digest"
          className="fixed inset-0 z-[100] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="w-full max-w-5xl max-h-[88vh] bg-[#16120e] border border-[#382b1f] rounded-2xl shadow-2xl flex flex-col overflow-hidden text-stone-100">
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-[#2e2319] flex flex-wrap items-center justify-between gap-3 bg-[#120e0b]">
              <div>
                <div className="text-xs text-amber-400 font-medium">
                  Sanatan Dharma Scripture Dispatch · {lastUpdatedLabel}
                </div>
                <h2 className="text-xl sm:text-2xl font-serif font-semibold text-amber-100">
                  Top News on Vedic &amp; Classical Scriptures
                </h2>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleRefreshLive}
                  disabled={isRefreshing}
                  className="px-3 py-1.5 rounded-lg bg-[#221a13] hover:bg-[#2e2319] border border-[#3a2c20] text-amber-200 text-xs font-medium flex items-center gap-1.5 whitespace-nowrap cursor-pointer disabled:opacity-50"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? "animate-spin" : ""}`} />
                  {isRefreshing ? "Fetching Live News..." : "Fetch Latest Web News"}
                </button>
                <button
                  type="button"
                  onClick={() => setIsDigestOpen(false)}
                  aria-label="Close news digest"
                  className="p-2 rounded-lg bg-[#221a13] hover:bg-[#2e2319] text-stone-300 hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {refreshError && (
              <div className="px-6 py-2 bg-[#231512] border-b border-red-900/50 text-xs text-red-200 flex items-center justify-between">
                <span>{refreshError}</span>
                <button
                  type="button"
                  onClick={() => setRefreshError(null)}
                  className="underline text-xs cursor-pointer"
                >
                  Dismiss
                </button>
              </div>
            )}

            {/* Modal Body: Split List + Detail Reader */}
            <div className="flex-1 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
              {/* Left Column: Filter + Story List */}
              <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-[#2e2319] flex flex-col overflow-hidden bg-[#130f0c]">
                <div className="p-4 space-y-3 border-b border-[#261d15]">
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Filter Gita, BORI, Gyan Bharatam, ASI..."
                      className="w-full bg-[#1b1510] border border-[#32261c] rounded-lg pl-8 pr-3 py-1.5 text-xs text-stone-100 placeholder-stone-500 focus:outline-none focus:border-amber-500/70"
                    />
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {(
                      [
                        "All",
                        "UNESCO Register",
                        "Digitization & AI",
                        "Epigraphy & ASI",
                        "Vedic Research",
                        "Sanskrit Institutions"
                      ] as const
                    ).map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setCategoryFilter(cat)}
                        className={`px-2.5 py-1 rounded text-[11px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                          categoryFilter === cat
                            ? "bg-amber-600 text-stone-950 font-semibold"
                            : "bg-[#1d1712] hover:bg-[#282019] text-stone-300"
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto divide-y divide-[#231b14]">
                  {filteredDigestItems.map((item) => {
                    const selected = activeStory?.id === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedNewsId(item.id)}
                        className={`w-full text-left p-4 transition-colors cursor-pointer space-y-1 ${
                          selected
                            ? "bg-[#251c14] text-amber-100"
                            : "hover:bg-[#1b1510] text-stone-300"
                        }`}
                      >
                        <div className="text-[11px] text-amber-400/90 flex items-center gap-1.5">
                          <span>{item.category}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums text-stone-400">
                            {item.dateLabel}
                          </span>
                        </div>
                        <div className="text-xs sm:text-sm font-serif font-semibold text-stone-100 leading-snug">
                          {item.headline}
                        </div>
                        <div className="text-[11px] text-stone-400">{item.sourceName}</div>
                      </button>
                    );
                  })}
                  {filteredDigestItems.length === 0 && (
                    <div className="p-6 text-center text-xs text-stone-400">
                      No headlines match your filter.
                    </div>
                  )}
                </div>
              </div>

              {/* Right Column: Selected Story Detail */}
              <div className="lg:col-span-7 overflow-y-auto p-6 space-y-5 bg-[#16120e]">
                {activeStory && (
                  <>
                    <div className="flex items-center justify-between gap-2 text-xs text-stone-400 border-b border-[#261d15] pb-3">
                      <div className="flex items-center gap-2">
                        <span className="text-amber-400 font-medium">{activeStory.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{activeStory.dateLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{activeStory.sourceName}</span>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          disabled={activeStoryIndex <= 0}
                          onClick={() =>
                            activeStoryIndex > 0 &&
                            setSelectedNewsId(items[activeStoryIndex - 1].id)
                          }
                          className="p-1.5 rounded bg-[#221a13] hover:bg-[#2e2319] disabled:opacity-40 cursor-pointer"
                          title="Previous dispatch"
                        >
                          <ChevronLeft className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          disabled={activeStoryIndex >= items.length - 1}
                          onClick={() =>
                            activeStoryIndex < items.length - 1 &&
                            setSelectedNewsId(items[activeStoryIndex + 1].id)
                          }
                          className="p-1.5 rounded bg-[#221a13] hover:bg-[#2e2319] disabled:opacity-40 cursor-pointer"
                          title="Next dispatch"
                        >
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-serif font-semibold text-amber-100 leading-snug text-balance">
                      {activeStory.headline}
                    </h3>

                    <p className="text-sm text-stone-200 leading-relaxed max-w-prose">
                      {activeStory.summary}
                    </p>

                    <div className="p-4 rounded-xl bg-[#120e0b] border border-[#2c2219] space-y-1.5">
                      <div className="text-[11px] uppercase tracking-wider text-amber-400 font-semibold">
                        Scriptural &amp; Heritage Significance
                      </div>
                      <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                        {activeStory.scripturalSignificance}
                      </p>
                    </div>

                    {groundingSources.length > 0 && (
                      <div className="space-y-2 pt-2 border-t border-[#261d15]">
                        <div className="text-[11px] uppercase tracking-wider text-stone-400 font-semibold">
                          Verified Web Sources
                        </div>
                        <ul className="space-y-1 text-xs">
                          {groundingSources.slice(0, 5).map((src, i) => (
                            <li key={i}>
                              <a
                                href={src.uri}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-amber-300 hover:text-amber-200 underline underline-offset-2"
                              >
                                <ExternalLink className="w-3 h-3 shrink-0" />
                                <span className="truncate max-w-md">{src.title}</span>
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="pt-3 border-t border-[#261d15] flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          onNavigateToTab(activeStory.relatedTab);
                          setIsDigestOpen(false);
                        }}
                        className="px-4 py-2 rounded-lg bg-amber-600 hover:bg-amber-500 text-stone-950 text-xs font-semibold flex items-center gap-2 cursor-pointer"
                      >
                        <BookOpen className="w-4 h-4" />
                        {activeStory.relatedTabLabel}
                      </button>

                      <span className="text-[11px] text-stone-500 font-mono tabular-nums">
                        Dispatch {activeStoryIndex + 1} of {items.length}
                      </span>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
