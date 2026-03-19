// import React from "react";
// import { InfoButton } from "./KpiModal";

// // ── Stat Widget (tall card with big number) ──────────────────────────────────
// interface StatWidgetProps {
//   label: string;
//   value: string | number;
//   sub?: string;
//   color?: string;
//   gradient?: string;
//   kpiId?: string;
//   tag?: { text: string; type: "good" | "bad" | "warn" };
//   icon?: string;
// }

// export function StatWidget({ label, value, sub, color = "var(--tx)", gradient, kpiId, tag, icon }: StatWidgetProps) {
//   return (
//     <div
//       className="flex items-stretch rounded-[var(--rl)] overflow-hidden relative"
//       style={{
//         background: "var(--card)",
//         border: "1px solid var(--bd)",
//         boxShadow: "var(--shc)",
//         transition: "border-color .25s, transform .25s",
//       }}
//       onMouseEnter={e => (e.currentTarget.style.transform = "translateY(-3px)")}
//       onMouseLeave={e => (e.currentTarget.style.transform = "")}
//     >
//       <div
//         className="absolute top-0 left-0 right-0 h-[2px] z-10"
//         style={{ background: gradient || "linear-gradient(90deg,var(--acc),var(--acc2))" }}
//       />
//       <div className="flex-1 p-5 flex flex-col justify-between">
//         <div
//           className="text-[9px] font-semibold uppercase tracking-[.12em] font-mono mb-2"
//           style={{ color: "var(--tx3)" }}
//         >
//           {label} {kpiId && <InfoButton kpiId={kpiId} />}
//         </div>
//         <div
//           className="text-[28px] font-bold leading-none mb-1"
//           style={{ color, fontFamily: "var(--fm)", letterSpacing: "-1px" }}
//         >
//           {value}
//         </div>
//         {sub && <div className="text-[10px]" style={{ color: "var(--tx2)" }}>{sub}</div>}
//         {tag && (
//           <span
//             className="inline-block mt-2 text-[8px] font-mono font-semibold px-2 py-[2px] rounded-md"
//             style={{
//               background: tag.type === "good" ? "rgba(16,185,129,.15)" : tag.type === "bad" ? "rgba(232,54,106,.15)" : "rgba(245,158,11,.15)",
//               color: tag.type === "good" ? "#6ee7b7" : tag.type === "bad" ? "#fca5a5" : "#fde68a",
//               border: `1px solid ${tag.type === "good" ? "rgba(16,185,129,.3)" : tag.type === "bad" ? "rgba(232,54,106,.3)" : "rgba(245,158,11,.3)"}`,
//             }}
//           >
//             {tag.text}
//           </span>
//         )}
//       </div>
//       {icon && (
//         <div
//           className="w-[90px] flex items-center justify-center text-[28px]"
//           style={{ borderLeft: "1px solid var(--bd)", background: "rgba(0,0,0,.12)" }}
//         >
//           {icon}
//         </div>
//       )}
//     </div>
//   );
// }

// // ── Accent Widget (pink/accent glowing card) ─────────────────────────────────
// interface AccentWidgetProps {
//   label: string;
//   value: string | number;
//   sub?: string;
//   kpiId?: string;
// }
// export function AccentWidget({ label, value, sub, kpiId }: AccentWidgetProps) {
//   return (
//     <div
//       className="p-5 rounded-[var(--rl)] relative overflow-hidden"
//       style={{
//         background: "linear-gradient(135deg,rgba(232,54,106,.16),rgba(232,54,106,.03))",
//         border: "1px solid rgba(232,54,106,.28)",
//         boxShadow: "0 0 24px rgba(232,54,106,.12)",
//       }}
//     >
//       <div className="text-[9px] font-semibold uppercase tracking-[.12em] font-mono mb-2" style={{ color: "rgba(255,107,157,.6)" }}>
//         {label} {kpiId && <InfoButton kpiId={kpiId} />}
//       </div>
//       <div className="text-[28px] font-bold leading-none font-mono mb-1" style={{ color: "var(--acc2)", letterSpacing: "-1px" }}>
//         {value}
//       </div>
//       {sub && <div className="text-[10px]" style={{ color: "rgba(232,54,106,.6)" }}>{sub}</div>}
//     </div>
//   );
// }

// // ── Progress bar row (DQ/Health dimension) ───────────────────────────────────
// export function DimBar({
//   label, value, max = 100, color = "var(--green)", fmt,
// }: {
//   label: string; value: number; max?: number; color?: string; fmt?: string;
// }) {
//   const pct = Math.min(100, (value / max) * 100);
//   const display = fmt || value.toString();
//   return (
//     <div className="flex items-center gap-2">
//       <div className="text-[9px] font-mono w-[155px] flex-shrink-0" style={{ color: "var(--tx2)" }}>{label}</div>
//       <div className="flex-1 h-[5px] rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,.06)" }}>
//         <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, background: color }} />
//       </div>
//       <div className="text-[9px] font-mono font-semibold w-[38px] text-right" style={{ color }}>{display}</div>
//     </div>
//   );
// }

// // ── Funnel row ────────────────────────────────────────────────────────────────
// export function FunnelRow({
//   label, value, max, color, pct,
// }: {
//   label: string; value: number; max: number; color: string; pct: string;
// }) {
//   const w = Math.max(4, (value / max) * 100);
//   return (
//     <div className="flex items-center gap-2">
//       <div className="text-[9px] font-mono text-right w-[58px] flex-shrink-0" style={{ color: "var(--tx3)" }}>{label}</div>
//       <div className="flex-1 h-[26px] rounded-md overflow-hidden" style={{ background: "rgba(255,255,255,.04)" }}>
//         <div
//           className="h-full rounded-md flex items-center pl-3 text-[9px] font-semibold font-mono whitespace-nowrap"
//           style={{ width: `${w}%`, background: color, transition: "width .8s cubic-bezier(0.16,1,0.3,1)", color: "rgba(255,255,255,.9)" }}
//         >
//           {value.toLocaleString()}
//         </div>
//       </div>
//       <div className="text-[9px] font-mono w-[44px] text-right" style={{ color: "var(--tx2)" }}>{pct}</div>
//     </div>
//   );
// }

"use client";
import React from "react";
import { Doughnut, Chart } from "react-chartjs-2";
import { CardTitle, CardSub } from "@/components/ui/Card";
import { InfoButton } from "@/components/ui/KpiModal";
import { useAppStore } from "@/store/appStore";

const COL =["#3b82f6","#10b981","#f59e0b","#e8366a","#8b5cf6","#06b6d4","#f97316","#64748b","#84cc16","#ec4899"];
const gc = () => ({ G: "rgba(255,255,255,.05)", T: "rgba(140,180,255,.42)" });

// 1. KPI Widget: PCR
// export function PcrWidget({ summary }: { summary: any }) {
//   return (
//     <div className="fill-parent p-5 flex flex-col justify-center" style={{ background: "linear-gradient(135deg,rgba(232,54,106,.16),rgba(232,54,106,.03))", border: "1px solid rgba(232,54,106,.28)" }}>
//       <div className="text-[9px] font-mono uppercase tracking-[.12em] mb-2 text-pink-400/60">Overall PCR <InfoButton kpiId="pcr" /></div>
//       <div className="text-4xl font-bold font-mono mb-1 text-pink-400 tracking-tighter">{summary.overall_pcr}%</div>
//       <div className="text-[10px] text-pink-400/60">{summary?.total_published} / {summary?.total_created} published</div>
//     </div>
//   );
// }

export function PcrWidget({ summary }: { summary: any }) {
  return (
    // 'w-full h-full flex flex-col' guarantees it fills the box and text is visible
    <div className="w-full h-full p-6 flex flex-col justify-center" style={{ background: "linear-gradient(135deg,rgba(232,54,106,.16),rgba(232,54,106,.03))", border: "1px solid rgba(232,54,106,.28)", borderRadius: '24px' }}>
      <div className="text-[10px] font-mono text-pink-400/60 uppercase tracking-[.12em] mb-2">Overall PCR</div>
      <div className="text-4xl font-bold font-mono mb-1 text-pink-400 tracking-tighter">{summary?.overall_pcr}%</div>
      <div className="text-[10px] text-pink-400/60">{summary?.total_published} / {summary?.total_created} published</div>
    </div>
  );
}


// 2. KPI Widget: Total Created
export function CreatedWidget({ summary }: { summary: any }) {
  return (
    <div className="glass-card h-full p-5 flex flex-col justify-center border-t-2 border-emerald-500">
      <div className="text-[9px] font-mono uppercase tracking-[.12em] mb-2 text-white/40">Total Created</div>
      <div className="text-4xl font-bold font-mono mb-1 text-emerald-300 tracking-tighter">{summary.total_created.toLocaleString()}</div>
      <div className="text-[10px] text-white/50">AI-generated outputs</div>
    </div>
  );
}

// 3. Chart Widget: Trend Bar
export function TrendChartWidget({ monthly }: { monthly: any }) {
  const { G, T } = gc();
  return (
    <div className="w-full h-full p-6 flex flex-col  rounded-[24px]">
      <CardTitle>Upload → Create → Publish</CardTitle>
      <CardSub>12-month · Published on right axis</CardSub>
      <div className="flex-1 min-h-0 mt-4 relative w-full">
        <Chart
         type="bar"
          data={{
            labels: monthly.months,
            datasets:[
              { label: "Created", data: monthly.created, backgroundColor: "rgba(16,185,129,.18)", borderColor: "#10b981", borderWidth: 1.5, yAxisID: "y" },
              { label: "Uploaded", data: monthly.uploaded, backgroundColor: "rgba(59,130,246,.28)", borderColor: "#3b82f6", borderWidth: 1.5, yAxisID: "y" },
              { label: "Published", data: monthly.published, type: "line" as any, borderColor: "#e8366a", borderWidth: 2.5, pointRadius: 4, pointBackgroundColor: "#e8366a", tension: 0.3, fill: false, yAxisID: "y2" },
            ],
          }}
          options={{
            responsive: true, maintainAspectRatio: false,
            plugins: { legend: { display: true, labels: { color: T, font: { size: 9 } } } },
            scales: {
              x: { grid: { color: G }, ticks: { color: T, font: { size: 8 } } },
              y: { grid: { color: G }, ticks: { color: T, font: { size: 9 } } },
              y2: { position: "right", grid: { display: false }, ticks: { color: T, font: { size: 9 } } },
            },
          }}
        />
      </div>
    </div>
  );
}

// 4. Chart Widget: Input Donut
export function InputDonutWidget({ filters, setFilter }: { filters: any; setFilter: any }) {
  const { T } = gc();
  return (
    <div className="fill-parent p-5 flex flex-col">
      <CardTitle>Input Mix (Uploaded)</CardTitle>
      <CardSub>Click segment to filter</CardSub>
      <div className="flex-1 mt-4 min-h-[200px]">
        <Doughnut
          data={{
            labels:["Interview","News Bulletin","Special Reports","Speech","Debate","Press Conf","Other"],
            datasets: [{ data:[1299,1026,755,742,290,280,61], backgroundColor: COL, borderWidth: 0, hoverOffset: 8 }],
          }}
          options={{
            responsive: true, maintainAspectRatio: false, cutout: "62%",
            plugins: { legend: { position: "bottom", labels: { color: T, font: { size: 8 } } } },
            onClick: (_, elements) => {
              if (!elements.length) return;
              const TYPES =["interview","news bulletin","special reports","speech","debate","press conference","other"];
              const t = TYPES[elements[0].index] || "";
              setFilter("inputType", filters.inputType === t ? "" : t);
            },
          }}
        />
      </div>
    </div>
  );
}

export function FunnelRow({
  label, value, max, color, pct,
}: {
  label: string; value: number; max: number; color: string; pct: string;
}) {
  const w = Math.max(4, (value / max) * 100);
  return (
    <div className="flex items-center gap-2">
      <div className="text-[9px] font-mono text-right w-[58px] flex-shrink-0" style={{ color: "var(--tx3)" }}>{label}</div>
      <div className="flex-1 h-[26px] rounded-md overflow-hidden" style={{ background: "rgba(255,255,255,.04)" }}>
        <div
          className="h-full rounded-md flex items-center pl-3 text-[9px] font-semibold font-mono whitespace-nowrap"
          style={{ width: `${w}%`, background: color, transition: "width .8s cubic-bezier(0.16,1,0.3,1)", color: "rgba(255,255,255,.9)" }}
        >
          {value.toLocaleString()}
        </div>
      </div>
      <div className="text-[9px] font-mono w-[44px] text-right" style={{ color: "var(--tx2)" }}>{pct}</div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// GENERIC UTILITY WIDGETS (Used by FunnelTab, HealthTab, etc.)
// ─────────────────────────────────────────────────────────────────────────────

export function StatWidget({ 
  title, value, sub, color = "var(--tx)", icon, kpiId, gradient, tag
}: { 
  title: string; 
  value: string | number; 
  sub?: string; 
  color?: string; 
  icon?: React.ReactNode;
  kpiId?: string;
  gradient?: string;
  tag?: { text: string; type: "warn" | "info" };
}) {
  return (
    <div 
      className="glass-card p-5 flex flex-col h-full justify-center relative overflow-hidden"
      style={{
        // Use the gradient if provided, otherwise fallback to default
        background: gradient || undefined,
      }}
    >
      {icon && <div className="absolute right-4 top-4 text-3xl opacity-10 pointer-events-none">{icon}</div>}
      
      <div className="text-[9px] font-mono uppercase tracking-[.12em] text-white/40 mb-1 z-10 flex items-center gap-2">
        {title} 
        {kpiId && <InfoButton kpiId={kpiId} />}
      </div>
      
      <div className="text-3xl font-bold font-mono tracking-tight z-10" style={{ color }}>{value}</div>
      
      {sub && <div className="text-[10px] text-white/40 mt-1 z-10">{sub}</div>}

      {tag && (
        <div className={`absolute bottom-3 right-3 text-[8px] font-mono px-2 py-0.5 rounded-full z-10 border ${
          tag.type === 'warn' 
            ? 'bg-amber-500/10 text-amber-300 border-amber-500/20' 
            : 'bg-sky-500/10 text-sky-300 border-sky-500/20'
        }`}>
          {tag.text}
        </div>
      )}
    </div>
  );
}

export function AccentWidget({ 
  title, value, sub, color = "var(--acc)", icon, kpiId, gradient
}: { 
  title: string; 
  value: string | number; 
  sub?: string; 
  color?: string;
  icon?: React.ReactNode;
  kpiId?: string;
  gradient?: string;
}) {
  return (
    <div 
      className="glass-card p-5 flex flex-col h-full justify-center relative overflow-hidden" 
      style={{ 
        // If a gradient is provided, use it. Otherwise, use the fallback.
        background: gradient || `linear-gradient(135deg, ${color}15, transparent)`, 
        borderTop: `2px solid ${color}` 
      }}
    >
      {icon && <div className="absolute right-4 top-4 text-3xl opacity-10 pointer-events-none">{icon}</div>}
      
      <div className="text-[9px] font-mono uppercase tracking-[.12em] text-white/50 mb-1 z-10">
        {title} {kpiId && <InfoButton kpiId={kpiId} />}
      </div>
      
      <div className="text-3xl font-bold font-mono tracking-tight z-10" style={{ color }}>{value}</div>
      
      {sub && <div className="text-[10px] text-white/40 mt-1 z-10">{sub}</div>}
    </div>
  );
}

export function DimBar({ 
  label, value, max, color, fmt 
}: { 
  label: string; value: number; max: number; color: string; fmt?: string 
}) {
  // Ensure the bar has a minimum width so it doesn't disappear completely on 0
  const w = Math.min(100, Math.max(2, (value / max) * 100));
  
  return (
    <div className="w-full">
      <div className="flex justify-between items-end mb-1.5">
        <span className="text-[10px] font-medium" style={{ color: "var(--tx2)" }}>{label}</span>
        <span className="text-[10px] font-mono font-semibold" style={{ color: "var(--tx)" }}>{fmt || value}</span>
      </div>
      <div className="h-[6px] w-full rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,.05)" }}>
        <div 
          className="h-full rounded-full shadow-[0_0_10px_currentColor]" 
          style={{ width: `${w}%`, background: color, color: color, transition: "width 0.8s cubic-bezier(0.16, 1, 0.3, 1)" }} 
        />
      </div>
    </div>
  );
}

// frontend/src/components/ui/Widgets.tsx (Add this to the end of the file)

// --- KPI WIDGETS (Continued) ---

export function CarWidget({ summary }: { summary: any }) {
  return (
    <div className="fill-parent p-5 flex flex-col justify-center border-t-2 border-purple-500">
      <div className="text-[9px] font-mono uppercase tracking-[.12em] mb-2 text-white/40">CAR Overall <InfoButton kpiId="car" /></div>
      <div className="text-4xl font-bold font-mono mb-1 text-purple-300 tracking-tighter">{summary.overall_car}×</div>
      <div className="text-[10px] text-white/50">Content Amplification</div>
    </div>
  );
}

export function PyrWidget({ summary }: { summary: any }) {
  return (
    <div className="glass-card h-full p-5 flex flex-col justify-center border-t-2 border-cyan-500">
      <div className="text-[9px] font-mono uppercase tracking-[.12em] mb-2 text-white/40">PYR Average <InfoButton kpiId="pyr" /></div>
      <div className="text-4xl font-bold font-mono mb-1 text-cyan-300 tracking-tighter">{summary.overall_pyr}×</div>
      <div className="text-[10px] text-white/50">Duration Yield</div>
    </div>
  );
}

export function UploadedWidget({ summary }: { summary: any }) {
  return (
    <div className="glass-card h-full p-5 flex flex-col justify-center">
      <div className="text-[9px] font-mono uppercase tracking-[.12em] mb-2 text-white/40">Total Uploaded</div>
      <div className="text-4xl font-bold font-mono mb-1 text-blue-300 tracking-tighter">{summary.total_uploaded.toLocaleString()}</div>
      <div className="text-[10px] text-white/50">Pipeline Entries</div>
    </div>
  );
}

export function ActiveChannelsWidget({ summary }: { summary: any }) {
  return (
    <div className="glass-card h-full p-5 flex flex-col justify-center">
      <div className="text-[9px] font-mono uppercase tracking-[.12em] mb-2 text-white/40">Active Channels</div>
      <div className="text-4xl font-bold font-mono mb-1 text-emerald-300 tracking-tighter">
        {summary.active_channels} <span className="text-xl text-white/30">/ {summary.total_channels}</span>
      </div>
      <div className="text-[10px] text-white/50">{summary.dormant_channels} dormant</div>
    </div>
  );
}

export function UnpublishedGapWidget({ summary }: { summary: any }) {
  return (
    <div className="glass-card h-full p-5 flex flex-col justify-center">
      <div className="text-[9px] font-mono uppercase tracking-[.12em] mb-2 text-white/40">Unpublished Gap</div>
      <div className="text-4xl font-bold font-mono mb-1 text-amber-300 tracking-tighter">{summary.unpublished_gap.toLocaleString()}</div>
      <div className="text-[10px] text-white/50">99.3% never published ⚠</div>
    </div>
  );
}

export function UnknownTeamWidget({ summary }: { summary: any }) {
  return (
    <div className="glass-card h-full p-5 flex flex-col justify-center">
      <div className="text-[9px] font-mono uppercase tracking-[.12em] mb-2 text-white/40">Unknown Team <InfoButton kpiId="dcs" /></div>
      <div className="text-4xl font-bold font-mono mb-1 text-amber-300 tracking-tighter">{summary.unknown_team_count.toLocaleString()}</div>
      <div className="text-[10px] text-white/50">~99.3% missing field</div>
    </div>
  );
}

// --- CHART WIDGETS (Continued) ---

export function OutputDonutWidget() {
  const { T } = gc();
  return (
    <div className="flex flex-col h-full">
      <CardTitle>Output Mix (Created)</CardTitle>
      <CardSub>By output type</CardSub>
      <div className="flex-1 mt-4 min-h-[200px]">
        <Doughnut
          data={{
            labels: ["Full Package", "Key Moments", "Chapters", "My Key Moments", "Summary"],
            datasets: [{ data: [4453, 6377, 2007, 1237, 840], backgroundColor: COL, borderWidth: 0, hoverOffset: 8 }],
          }}
          options={{
            responsive: true, maintainAspectRatio: false, cutout: "62%",
            plugins: { legend: { position: "bottom", labels: { boxWidth: 7, padding: 5, color: T, font: { size: 8 } } } },
          }}
        />
      </div>
    </div>
  );
}

// --- TABLE WIDGET ---

export function ScorecardWidget({ channels, filters, setFilter }: { channels: any[]; filters: any; setFilter: any }) {
  const { widgetEditMode } = useAppStore();
  
  return (
    <div className="fill-parent p-5 flex flex-col">
      <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
        <CardTitle>Channel Scorecard <InfoButton kpiId="car" /></CardTitle>
        <button
          onClick={() => useAppStore.getState().setActiveTab("channels")}
          className="text-[9px] font-mono cursor-pointer px-3 py-1 rounded-full bg-pink-500/10 text-pink-400 border border-pink-500/20"
        >
          Full analysis →
        </button>
      </div>
      <div className="flex-1 overflow-auto relative">
        <table className="data-table">
          <thead>
            <tr>
              <th>Channel</th>
              <th className="n">Uploaded</th>
              <th className="n">Created</th>
              <th className="n">PCR%</th>
            </tr>
          </thead>
          <tbody>
            {channels.map((ch) => (
              <tr key={ch.channel} onClick={() => !widgetEditMode && setFilter("channel", filters.channel === ch.channel ? "" : ch.channel)}>
                <td>{ch.channel}</td>
                <td className="n">{ch.uploaded.toLocaleString()}</td>
                <td className="n">{ch.created.toLocaleString()}</td>
                <td className="n font-semibold text-emerald-400">{ch.pcr.toFixed(2)}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// Note: You would continue extracting `OutputDonutWidget`, `ScorecardWidget`, etc., in the exact same way!