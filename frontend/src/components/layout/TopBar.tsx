"use client";
import { useEffect, useState } from "react";
import { useAppStore } from "@/store/appStore";
import { fetchSummary } from "@/lib/api";

const TAB_TITLES: Record<string, string> = {
  executive: "Executive Summary",
  trends: "Usage & Trends",
  channels: "Channel / User Analysis",
  funnel: "Publishing Funnel",
  explorer: "Video Explorer",
  health: "Media Health Monitor",
  intel: "Content Intelligence",
  knowledge: "Knowledge Graph",
};

export function TopBar() {
  const { activeTab, toggleCopilot } = useAppStore();
  const [summary, setSummary] = useState<{ total_created: number; overall_pcr: number; overall_car: number; dormant_channels: number } | null>(null);

  useEffect(() => {
    fetchSummary().then(setSummary).catch(() => {});
  }, []);

  const ticks = summary
    ? [
        { t: "Total Created", v: summary.total_created.toLocaleString(), c: "#6ee7b7" },
        { t: "PCR Overall", v: `${summary.overall_pcr}%`, c: "#fca5a5" },
        { t: "CAR Overall", v: `${summary.overall_car}×`, c: "#93c5fd" },
        { t: "Dormant Channels", v: `${summary.dormant_channels}/18`, c: "#fde68a" },
        { t: "Published Total", v: "111", c: "#6ee7b7" },
        { t: "Best: Discussion Show", v: "3.80% PCR", c: "#6ee7b7" },
        { t: "PYR Average", v: "1.68×", c: "#67e8f9" },
        { t: "Team Name DCS", v: "0.7%", c: "#fca5a5" },
        { t: "Top User Prithviraj", v: "6.19% PCR", c: "#c4b5fd" },
        { t: "Feb 2026 Created", v: "2,756", c: "#6ee7b7" },
      ]
    : [{ t: "Loading metrics…", v: "", c: "var(--tx3)" }];

  return (
    <header style={{ flexShrink: 0 }}>
      {/* Main top bar */}
      <div
        className="flex items-center justify-between"
        style={{
          height: "56px",
          background: "var(--topbar)",
          backdropFilter: "blur(30px) saturate(160%)",
          borderBottom: "1px solid var(--bd)",
          padding: "0 26px",
          gap: "14px",
        }}
      >
        <div>
          <div className="text-[17px] font-bold" style={{ color: "var(--tx)", letterSpacing: "-.5px" }}>
            {TAB_TITLES[activeTab] || "Dashboard"}
          </div>
          <div className="text-[11px] font-light" style={{ color: "var(--tx3)" }}>
            Client 1 · Mar 2025–Feb 2026
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Live indicator */}
          <div
            className="flex items-center gap-1 text-[10px] font-mono"
            style={{ background: "var(--sf)", border: "1px solid var(--bd)", padding: "5px 11px", borderRadius: "20px", color: "var(--tx2)" }}
          >
            <span className="live-dot w-[5px] h-[5px] rounded-full flex-shrink-0" style={{ background: "var(--green)" }} />
            Live
          </div>

          {/* Copilot button */}
          <button
            onClick={toggleCopilot}
            className="flex items-center gap-1 text-[10px] font-mono rounded-[9px] cursor-pointer transition-all"
            style={{
              background: "var(--acc3)", border: "1px solid rgba(232,54,106,.3)",
              color: "var(--acc2)", padding: "6px 14px",
            }}
          >
            ✦ AI Copilot
          </button>
        </div>
      </div>

      {/* Ticker */}
      <div
        className="overflow-hidden"
        style={{ height: "26px", borderBottom: "1px solid var(--bd)", background: "rgba(0,0,0,.15)" }}
      >
        <div className="ticker-track flex items-center h-full whitespace-nowrap" style={{ display: "inline-flex" }}>
          {[...ticks, ...ticks].map((t, i) => (
            <div
              key={i}
              className="flex items-center gap-2 h-full"
              style={{ padding: "0 22px", fontSize: "10px", fontFamily: "var(--fm)", color: "var(--tx2)", borderRight: "1px solid var(--bd)" }}
            >
              <span className="w-[5px] h-[5px] rounded-full flex-shrink-0" style={{ background: t.c }} />
              <span style={{ color: "var(--tx3)" }}>{t.t}</span>
              {t.v && <span style={{ fontWeight: 600, color: t.c }}>{t.v}</span>}
            </div>
          ))}
        </div>
      </div>
    </header>
  );
}
