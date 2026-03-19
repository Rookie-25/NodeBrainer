// // // "use client";
// // // import { useEffect, useState } from "react";
// // // import { Bar, Line, Doughnut } from "react-chartjs-2";
// // // import {
// // //   Chart as ChartJS, CategoryScale, LinearScale, BarElement, LineElement,
// // //   PointElement, ArcElement, Tooltip, Legend, Filler,
// // // } from "chart.js";
// // // import { fetchSummary, fetchMonthly, fetchChannels } from "@/lib/api";
// // // import { Card, CardTitle, CardSub } from "@/components/ui/Card";
// // // import { StatWidget, AccentWidget, DimBar } from "@/components/ui/Widgets";
// // // import { InfoButton } from "@/components/ui/KpiModal";
// // // import { useAppStore } from "@/store/appStore";

// // // ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, ArcElement, Tooltip, Legend, Filler);

// // // const COL = ["#3b82f6","#10b981","#f59e0b","#e8366a","#8b5cf6","#06b6d4","#f97316","#64748b","#84cc16","#ec4899"];
// // // const gc = () => ({ G: "rgba(255,255,255,.05)", T: "rgba(140,180,255,.42)" });

// // // export default function ExecutiveTab() {
// // //   const [summary, setSummary] = useState<Record<string,number> | null>(null);
// // //   const [monthly, setMonthly] = useState<Record<string,unknown[]> | null>(null);
// // //   const [channels, setChannels] = useState<Record<string,unknown>[] | null>(null);
// // //   const { setActiveTab } = useAppStore();

// // //   useEffect(() => {
// // //     fetchSummary().then(setSummary);
// // //     fetchMonthly().then(setMonthly);
// // //     fetchChannels().then(setChannels);
// // //   }, []);

// // //   if (!summary || !monthly || !channels) {
// // //     return (
// // //       <div className="flex items-center justify-center h-full">
// // //         <div className="text-[12px] font-mono" style={{ color: "var(--tx3)" }}>Loading data…</div>
// // //       </div>
// // //     );
// // //   }

// // //   const { G, T } = gc();
// // //   const months = monthly.months as string[];
// // //   const upl = monthly.uploaded as number[];
// // //   const cre = monthly.created as number[];
// // //   const pub = monthly.published as number[];

// // //   return (
// // //     <div className="panel-enter">
// // //       {/* Hero Scorecards */}
// // //       <div className="grid grid-cols-4 gap-4 mb-5">
// // //         <AccentWidget label="Overall PCR" value={`${summary.overall_pcr}%`} sub={`${summary.total_published} / ${summary.total_created} published`} kpiId="pcr" />
// // //         <StatWidget label="Total Created" value={summary.total_created.toLocaleString()} sub="AI-generated outputs" color="#6ee7b7" gradient="linear-gradient(90deg,#10b981,#14b8a6)" kpiId="cre" />
// // //         <StatWidget label="CAR Overall" value={`${summary.overall_car}×`} sub="Content amplification" color="#c4b5fd" gradient="linear-gradient(90deg,#8b5cf6,#3b82f6)" kpiId="car" />
// // //         <StatWidget label="PYR Average" value={`${summary.overall_pyr}×`} sub="Duration yield" color="#67e8f9" gradient="linear-gradient(90deg,#06b6d4,#3b82f6)" kpiId="pyr" />
// // //       </div>

// // //       {/* Second row — context cards */}
// // //       <div className="grid grid-cols-4 gap-4 mb-5">
// // //         <div className="glass-card no-hover p-4">
// // //           <div className="text-[9px] font-mono uppercase tracking-[.12em] mb-2" style={{ color: "var(--tx3)" }}>Total Uploaded</div>
// // //           <div className="text-[28px] font-bold font-mono mb-1" style={{ color: "#60a5fa", letterSpacing: "-1px" }}>{summary.total_uploaded.toLocaleString()}</div>
// // //           <div className="text-[9px]" style={{ color: "var(--tx3)" }}>Pipeline entries</div>
// // //         </div>
// // //         <div className="glass-card no-hover p-4">
// // //           <div className="text-[9px] font-mono uppercase tracking-[.12em] mb-2" style={{ color: "var(--tx3)" }}>Active Channels <InfoButton kpiId="car" /></div>
// // //           <div className="text-[28px] font-bold font-mono mb-1" style={{ color: "#6ee7b7", letterSpacing: "-1px" }}>{summary.active_channels} <span className="text-[13px]" style={{ color: "var(--tx3)" }}>/ {summary.total_channels}</span></div>
// // //           <div className="text-[9px]" style={{ color: "#fca5a5" }}>{summary.dormant_channels} dormant channels</div>
// // //         </div>
// // //         <div className="glass-card no-hover p-4">
// // //           <div className="text-[9px] font-mono uppercase tracking-[.12em] mb-2" style={{ color: "var(--tx3)" }}>Unpublished Gap <InfoButton kpiId="pcr" /></div>
// // //           <div className="text-[28px] font-bold font-mono mb-1" style={{ color: "#fde68a", letterSpacing: "-1px" }}>{summary.unpublished_gap.toLocaleString()}</div>
// // //           <div className="text-[9px]" style={{ color: "#fca5a5" }}>99.3% never published ⚠</div>
// // //         </div>
// // //         <div className="glass-card no-hover p-4">
// // //           <div className="text-[9px] font-mono uppercase tracking-[.12em] mb-2" style={{ color: "var(--tx3)" }}>Unknown Team <InfoButton kpiId="dcs" /></div>
// // //           <div className="text-[28px] font-bold font-mono mb-1" style={{ color: "#fde68a", letterSpacing: "-1px" }}>{summary.unknown_team_count.toLocaleString()}</div>
// // //           <div className="text-[9px]" style={{ color: "#fca5a5" }}>~99.3% missing team field</div>
// // //         </div>
// // //       </div>

// // //       {/* Main chart + donuts */}
// // //       <div className="grid grid-cols-[1fr_1fr_1fr] gap-4 mb-5">
// // //         <div className="col-span-1 glass-card no-hover p-5">
// // //           <CardTitle>Upload → Create → Publish Trend</CardTitle>
// // //           <CardSub>12-month · Published on right axis</CardSub>
// // //           <div style={{ height: "220px" }}>
// // //             <Bar
// // //               data={{
// // //                 labels: months,
// // //                 datasets: [
// // //                   { label: "Created", data: cre, backgroundColor: "rgba(16,185,129,.18)", borderColor: "#10b981", borderWidth: 1.5, yAxisID: "y" },
// // //                   { label: "Uploaded", data: upl, backgroundColor: "rgba(59,130,246,.28)", borderColor: "#3b82f6", borderWidth: 1.5, yAxisID: "y" },
// // //                   { label: "Published", data: pub, type: "line" as const, borderColor: "#e8366a", borderWidth: 2.5, pointRadius: 4, pointBackgroundColor: "#e8366a", tension: 0.3, fill: false, yAxisID: "y2" },
// // //                 ],
// // //               }}
// // //               options={{
// // //                 responsive: true, maintainAspectRatio: false,
// // //                 plugins: { legend: { display: true, labels: { boxWidth: 8, padding: 8, color: T, font: { size: 9 } } } },
// // //                 scales: {
// // //                   x: { grid: { color: G }, ticks: { color: T, maxRotation: 0, font: { size: 8 } } },
// // //                   y: { grid: { color: G }, ticks: { color: T, font: { size: 9 } } },
// // //                   y2: { position: "right", grid: { display: false }, ticks: { color: T, font: { size: 9 } } },
// // //                 },
// // //               }}
// // //             />
// // //           </div>
// // //         </div>

// // //         <div className="glass-card no-hover p-5">
// // //           <CardTitle>Input Mix (Uploaded)</CardTitle>
// // //           <CardSub>By content category</CardSub>
// // //           <div style={{ height: "220px" }}>
// // //             <Doughnut
// // //               data={{
// // //                 labels: ["Interview","News Bulletin","Special Reports","Speech","Debate","Press Conf","Other"],
// // //                 datasets: [{ data: [1299,1026,755,742,290,280,61], backgroundColor: COL, borderWidth: 0, hoverOffset: 6 }],
// // //               }}
// // //               options={{
// // //                 responsive: true, maintainAspectRatio: false, cutout: "62%",
// // //                 plugins: { legend: { display: true, position: "bottom", labels: { boxWidth: 7, padding: 5, color: T, font: { size: 8 } } } },
// // //               }}
// // //             />
// // //           </div>
// // //         </div>

// // //         <div className="glass-card no-hover p-5">
// // //           <CardTitle>Output Mix (Created)</CardTitle>
// // //           <CardSub>By output type</CardSub>
// // //           <div style={{ height: "220px" }}>
// // //             <Doughnut
// // //               data={{
// // //                 labels: ["Full Package","Key Moments","Chapters","My Key Moments","Summary"],
// // //                 datasets: [{ data: [4453,6377,2007,1237,840], backgroundColor: COL, borderWidth: 0, hoverOffset: 6 }],
// // //               }}
// // //               options={{
// // //                 responsive: true, maintainAspectRatio: false, cutout: "62%",
// // //                 plugins: { legend: { display: true, position: "bottom", labels: { boxWidth: 7, padding: 5, color: T, font: { size: 8 } } } },
// // //               }}
// // //             />
// // //           </div>
// // //         </div>
// // //       </div>

// // //       {/* Channel Scorecard Table */}
// // //       <div className="glass-card no-hover p-5">
// // //         <div className="flex items-center justify-between mb-3">
// // //           <CardTitle>Channel Scorecard <InfoButton kpiId="car" /></CardTitle>
// // //           <button
// // //             onClick={() => setActiveTab("channels")}
// // //             className="text-[9px] font-mono cursor-pointer transition-all px-3 py-1 rounded-full"
// // //             style={{ background: "var(--acc3)", color: "var(--acc2)", border: "1px solid rgba(232,54,106,.2)" }}
// // //           >
// // //             Full analysis →
// // //           </button>
// // //         </div>
// // //         <div style={{ overflowX: "auto" }}>
// // //           <table className="data-table">
// // //             <thead>
// // //               <tr>
// // //                 <th>Channel</th>
// // //                 <th className="n">Uploaded</th>
// // //                 <th className="n">Created</th>
// // //                 <th className="n">Published</th>
// // //                 <th className="n">CAR</th>
// // //                 <th className="n">PCR%</th>
// // //                 <th className="n">PYR</th>
// // //                 <th>Status</th>
// // //               </tr>
// // //             </thead>
// // //             <tbody>
// // //               {(channels as Record<string,unknown>[]).map((ch) => {
// // //                 const pcr = ch.pcr as number;
// // //                 const pcrColor = pcr > 1 ? "#6ee7b7" : pcr > 0 ? "#fde68a" : "rgba(130,170,255,.28)";
// // //                 return (
// // //                   <tr key={ch.channel as string}>
// // //                     <td className="font-semibold" style={{ color: "var(--tx)" }}>{ch.channel as string}</td>
// // //                     <td className="n">{(ch.uploaded as number).toLocaleString()}</td>
// // //                     <td className="n">{(ch.created as number).toLocaleString()}</td>
// // //                     <td className="n">{ch.published as number}</td>
// // //                     <td className="n" style={{ color: "#c4b5fd" }}>{(ch.car as number).toFixed(2)}×</td>
// // //                     <td className="n font-semibold" style={{ color: pcrColor }}>{pcr.toFixed(2)}%</td>
// // //                     <td className="n" style={{ color: "#67e8f9" }}>{(ch.pyr as number).toFixed(2)}×</td>
// // //                     <td>
// // //                       <span
// // //                         className="text-[8px] font-mono font-semibold px-2 py-[2px] rounded-full"
// // //                         style={{
// // //                           background: (ch.is_active as boolean) ? "rgba(16,185,129,.15)" : "rgba(100,116,139,.15)",
// // //                           color: (ch.is_active as boolean) ? "#6ee7b7" : "#94a3b8",
// // //                           border: `1px solid ${(ch.is_active as boolean) ? "rgba(16,185,129,.3)" : "rgba(100,116,139,.3)"}`,
// // //                         }}
// // //                       >
// // //                         {(ch.is_active as boolean) ? "Active" : "Dormant"}
// // //                       </span>
// // //                     </td>
// // //                   </tr>
// // //                 );
// // //               })}
// // //             </tbody>
// // //           </table>
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // }

// // "use client";
// // import { useEffect, useState } from "react";
// // import { Bar, Doughnut } from "react-chartjs-2";
// // import {
// //   Chart as ChartJS, CategoryScale, LinearScale, BarElement, LineElement,
// //   PointElement, ArcElement, Tooltip, Legend, Filler,
// // } from "chart.js";
// // import { fetchSummary, fetchMonthly, fetchChannels } from "@/lib/api";
// // import { Card, CardTitle, CardSub } from "@/components/ui/Card";
// // import { StatWidget, AccentWidget } from "@/components/ui/Widgets";
// // import { InfoButton } from "@/components/ui/KpiModal";
// // import { ExecutiveTabSkeleton } from "@/components/ui/SkeletonLoader";
// // import { useAppStore } from "@/store/appStore";
// // import { getChartContextItems } from "@/components/ui/ContextMenu";

// // ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, ArcElement, Tooltip, Legend, Filler);

// // const COL = ["#3b82f6","#10b981","#f59e0b","#e8366a","#8b5cf6","#06b6d4","#f97316","#64748b","#84cc16","#ec4899"];
// // const gc = () => ({ G: "rgba(255,255,255,.05)", T: "rgba(140,180,255,.42)" });

// // export default function ExecutiveTab() {
// //   const [summary, setSummary] = useState<Record<string, number> | null>(null);
// //   const [monthly, setMonthly]  = useState<Record<string, unknown[]> | null>(null);
// //   const [channels, setChannels] = useState<Record<string, unknown>[] | null>(null);
// //   const { setActiveTab, setFilter, filters, openContextMenu } = useAppStore();

// //   useEffect(() => {
// //     fetchSummary().then(setSummary);
// //     fetchMonthly().then(setMonthly);
// //     fetchChannels().then(setChannels);
// //   }, []);

// //   // Re-fetch when filters change (cross-filter effect)
// //   useEffect(() => {
// //     fetchChannels().then(setChannels);
// //   }, [filters.channel]);

// //   if (!summary || !monthly || !channels) {
// //     return <ExecutiveTabSkeleton />;
// //   }

// //   const { G, T } = gc();
// //   const months = monthly.months as string[];
// //   const upl = monthly.uploaded as number[];
// //   const cre = monthly.created as number[];
// //   const pub = monthly.published as number[];

// //   const handleChartRightClick = (e: React.MouseEvent, metric: string) => {
// //     e.preventDefault();
// //     openContextMenu(e.clientX, e.clientY, getChartContextItems({ metric }));
// //   };

// //   const handleChannelClick = (channelName: string) => {
// //     if (filters.channel === channelName) {
// //       setFilter("channel", "");
// //     } else {
// //       setFilter("channel", channelName);
// //     }
// //   };

// //   return (
// //     <div className="panel-enter">
// //       {/* ── Hero Scorecards ─────────────────────────────────────────────────── */}
// //       <div className="grid gap-4 mb-4" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))" }}>
// //         <AccentWidget label="Overall PCR" value={`${summary.overall_pcr}%`} sub={`${summary.total_published} / ${summary.total_created} published`} kpiId="pcr" />
// //         <StatWidget label="Total Created"   value={summary.total_created.toLocaleString()}   sub="AI-generated outputs" color="#6ee7b7" gradient="linear-gradient(90deg,#10b981,#14b8a6)" kpiId="cre" />
// //         <StatWidget label="CAR Overall"     value={`${summary.overall_car}×`}                sub="Content amplification" color="#c4b5fd" gradient="linear-gradient(90deg,#8b5cf6,#3b82f6)" kpiId="car" />
// //         <StatWidget label="PYR Average"     value={`${summary.overall_pyr}×`}                sub="Duration yield" color="#67e8f9" gradient="linear-gradient(90deg,#06b6d4,#3b82f6)" kpiId="pyr" />
// //       </div>

// //       {/* ── Context Row ─────────────────────────────────────────────────────── */}
// //       <div className="grid gap-4 mb-4" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))" }}>
// //         {[
// //           { label: "Total Uploaded",   value: summary.total_uploaded.toLocaleString(),   color: "#60a5fa", sub: "Pipeline entries" },
// //           { label: "Active Channels",  value: `${summary.active_channels} / ${summary.total_channels}`, color: "#6ee7b7", sub: `${summary.dormant_channels} dormant` },
// //           { label: "Unpublished Gap",  value: summary.unpublished_gap.toLocaleString(),  color: "#fde68a", sub: "99.3% never published ⚠" },
// //           { label: "Unknown Team",     value: summary.unknown_team_count.toLocaleString(), color: "#fde68a", sub: "~99.3% missing field", kpiId: "dcs" },
// //         ].map(({ label, value, color, sub, kpiId }) => (
// //           <div key={label} className="glass-card no-hover p-4">
// //             <div className="text-[9px] font-mono uppercase tracking-[.12em] mb-2" style={{ color: "var(--tx3)" }}>
// //               {label} {kpiId && <InfoButton kpiId={kpiId} />}
// //             </div>
// //             <div className="text-[26px] font-bold font-mono mb-1" style={{ color, letterSpacing: "-1px" }}>{value}</div>
// //             <div className="text-[9px]" style={{ color: "#fca5a5" }}>{sub}</div>
// //           </div>
// //         ))}
// //       </div>

// //       {/* ── Charts Row ──────────────────────────────────────────────────────── */}
// //       <div className="grid gap-4 mb-4" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}>
// //         {/* Trend chart */}
// //         <div
// //           className="glass-card no-hover p-5"
// //           style={{ gridColumn: "span 1" }}
// //           onContextMenu={e => handleChartRightClick(e, "Upload/Create/Publish trend")}
// //         >
// //           <CardTitle>Upload → Create → Publish Trend</CardTitle>
// //           <CardSub>12-month · Published on right axis</CardSub>
// //           <div style={{ height: "220px" }}>
// //             <Bar
// //               data={{
// //                 labels: months,
// //                 datasets: [
// //                   { label: "Created",   data: cre, backgroundColor: "rgba(16,185,129,.18)", borderColor: "#10b981", borderWidth: 1.5, yAxisID: "y" },
// //                   { label: "Uploaded",  data: upl, backgroundColor: "rgba(59,130,246,.28)", borderColor: "#3b82f6", borderWidth: 1.5, yAxisID: "y" },
// //                   { label: "Published", data: pub, type: "line" as const, borderColor: "#e8366a", borderWidth: 2.5, pointRadius: 4, pointBackgroundColor: "#e8366a", tension: 0.3, fill: false, yAxisID: "y2" } as never,
// //                 ],
// //               }}
// //               options={{
// //                 responsive: true, maintainAspectRatio: false,
// //                 plugins: { legend: { display: true, labels: { boxWidth: 8, padding: 8, color: T, font: { size: 9 } } } },
// //                 scales: {
// //                   x:  { grid: { color: G }, ticks: { color: T, maxRotation: 0, font: { size: 8 } } },
// //                   y:  { grid: { color: G }, ticks: { color: T, font: { size: 9 } } },
// //                   y2: { position: "right", grid: { display: false }, ticks: { color: T, font: { size: 9 } } },
// //                 },
// //               }}
// //             />
// //           </div>
// //         </div>

// //         {/* Input donut */}
// //         <div
// //           className="glass-card no-hover p-5"
// //           onContextMenu={e => handleChartRightClick(e, "Input Mix")}
// //         >
// //           <CardTitle>Input Mix (Uploaded)</CardTitle>
// //           <CardSub>Click segment to cross-filter</CardSub>
// //           <div style={{ height: "220px" }}>
// //             <Doughnut
// //               data={{
// //                 labels: ["Interview","News Bulletin","Special Reports","Speech","Debate","Press Conf","Other"],
// //                 datasets: [{ data: [1299,1026,755,742,290,280,61], backgroundColor: COL, borderWidth: 0, hoverOffset: 8 }],
// //               }}
// //               options={{
// //                 responsive: true, maintainAspectRatio: false, cutout: "62%",
// //                 plugins: { legend: { display: true, position: "bottom", labels: { boxWidth: 7, padding: 5, color: T, font: { size: 8 } } } },
// //                 onClick: (_, elements) => {
// //                   if (!elements.length) return;
// //                   const TYPES = ["interview","news bulletin","special reports","speech","debate","press conference","other"];
// //                   const idx = elements[0].index;
// //                   const t = TYPES[idx] || "";
// //                   setFilter("inputType", filters.inputType === t ? "" : t);
// //                 },
// //               }}
// //             />
// //           </div>
// //         </div>

// //         {/* Output donut */}
// //         <div
// //           className="glass-card no-hover p-5"
// //           onContextMenu={e => handleChartRightClick(e, "Output Mix")}
// //         >
// //           <CardTitle>Output Mix (Created)</CardTitle>
// //           <CardSub>By output type</CardSub>
// //           <div style={{ height: "220px" }}>
// //             <Doughnut
// //               data={{
// //                 labels: ["Full Package","Key Moments","Chapters","My Key Moments","Summary"],
// //                 datasets: [{ data: [4453,6377,2007,1237,840], backgroundColor: COL, borderWidth: 0, hoverOffset: 8 }],
// //               }}
// //               options={{
// //                 responsive: true, maintainAspectRatio: false, cutout: "62%",
// //                 plugins: { legend: { display: true, position: "bottom", labels: { boxWidth: 7, padding: 5, color: T, font: { size: 8 } } } },
// //               }}
// //             />
// //           </div>
// //         </div>
// //       </div>

// //       {/* ── Channel Scorecard ────────────────────────────────────────────────── */}
// //       <div className="glass-card no-hover p-5">
// //         <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
// //           <CardTitle>Channel Scorecard <InfoButton kpiId="car" /></CardTitle>
// //           <div className="flex items-center gap-2">
// //             {filters.channel && (
// //               <span
// //                 className="text-[9px] font-mono px-2 py-[2px] rounded-full cursor-pointer"
// //                 style={{ background: "rgba(232,54,106,.15)", color: "var(--acc2)", border: "1px solid rgba(232,54,106,.3)" }}
// //                 onClick={() => setFilter("channel", "")}
// //               >
// //                 ✕ {filters.channel}
// //               </span>
// //             )}
// //             <button
// //               onClick={() => setActiveTab("channels")}
// //               className="text-[9px] font-mono cursor-pointer px-3 py-1 rounded-full"
// //               style={{ background: "var(--acc3)", color: "var(--acc2)", border: "1px solid rgba(232,54,106,.2)" }}
// //             >
// //               Full analysis →
// //             </button>
// //           </div>
// //         </div>
// //         <div style={{ overflowX: "auto" }}>
// //           <table className="data-table">
// //             <thead>
// //               <tr>
// //                 <th>Channel</th>
// //                 <th className="n">Uploaded</th>
// //                 <th className="n">Created</th>
// //                 <th className="n">Published</th>
// //                 <th className="n">CAR</th>
// //                 <th className="n">PCR%</th>
// //                 <th className="n">PYR</th>
// //                 <th>Status</th>
// //               </tr>
// //             </thead>
// //             <tbody>
// //               {(channels as Record<string, unknown>[]).map((ch) => {
// //                 const pcr = ch.pcr as number;
// //                 const pcrColor = pcr > 1 ? "#6ee7b7" : pcr > 0 ? "#fde68a" : "rgba(130,170,255,.28)";
// //                 const isFiltered = filters.channel === (ch.channel as string);
// //                 return (
// //                   <tr
// //                     key={ch.channel as string}
// //                     onClick={() => handleChannelClick(ch.channel as string)}
// //                     style={{
// //                       cursor: "pointer",
// //                       background: isFiltered ? "rgba(232,54,106,.08)" : undefined,
// //                       outline: isFiltered ? "1px solid rgba(232,54,106,.25)" : undefined,
// //                     }}
// //                     title="Click to cross-filter entire dashboard"
// //                   >
// //                     <td className="font-semibold" style={{ color: isFiltered ? "var(--acc2)" : "var(--tx)" }}>
// //                       {isFiltered ? "▶ " : ""}{ch.channel as string}
// //                     </td>
// //                     <td className="n">{(ch.uploaded as number).toLocaleString()}</td>
// //                     <td className="n">{(ch.created as number).toLocaleString()}</td>
// //                     <td className="n">{ch.published as number}</td>
// //                     <td className="n" style={{ color: "#c4b5fd" }}>{(ch.car as number).toFixed(2)}×</td>
// //                     <td className="n font-semibold" style={{ color: pcrColor }}>{pcr.toFixed(2)}%</td>
// //                     <td className="n" style={{ color: "#67e8f9" }}>{(ch.pyr as number).toFixed(2)}×</td>
// //                     <td>
// //                       <span
// //                         className="text-[8px] font-mono font-semibold px-2 py-[2px] rounded-full"
// //                         style={{
// //                           background: (ch.is_active as boolean) ? "rgba(16,185,129,.15)" : "rgba(100,116,139,.15)",
// //                           color:      (ch.is_active as boolean) ? "#6ee7b7" : "#94a3b8",
// //                           border:    `1px solid ${(ch.is_active as boolean) ? "rgba(16,185,129,.3)" : "rgba(100,116,139,.3)"}`,
// //                         }}
// //                       >
// //                         {(ch.is_active as boolean) ? "Active" : "Dormant"}
// //                       </span>
// //                     </td>
// //                   </tr>
// //                 );
// //               })}
// //             </tbody>
// //           </table>
// //         </div>
// //         <div className="mt-2 text-[9px] font-mono" style={{ color: "var(--tx3)" }}>
// //           Click any row to cross-filter the entire dashboard · Right-click for more options · Ctrl+K for commands
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }
// "use client";
// import { useEffect, useState, useCallback } from "react";
// import { Bar, Doughnut } from "react-chartjs-2";
// import {
//   Chart as ChartJS, CategoryScale, LinearScale, BarElement, LineElement,
//   PointElement, ArcElement, Tooltip, Legend, Filler,
// } from "chart.js";
// import { fetchSummary, fetchMonthly, fetchChannels } from "@/lib/api";
// import { CardTitle, CardSub } from "@/components/ui/Card";
// import { InfoButton } from "@/components/ui/KpiModal";
// import { ExecutiveTabSkeleton } from "@/components/ui/SkeletonLoader";
// import { useAppStore } from "@/store/appStore";
// import { getChartContextItems } from "@/components/ui/ContextMenu";

// ChartJS.register(
//   CategoryScale, LinearScale, BarElement, LineElement,
//   PointElement, ArcElement, Tooltip, Legend, Filler
// );

// const COL = ["#3b82f6","#10b981","#f59e0b","#e8366a","#8b5cf6","#06b6d4","#f97316","#64748b","#84cc16","#ec4899"];
// const gc = () => ({ G: "rgba(255,255,255,.05)", T: "rgba(140,180,255,.42)" });

// // ── Drag handle overlay shown in edit mode ────────────────────────────────────
// function EditHandle({
//   widgetId,
//   onHide,
// }: {
//   widgetId: string;
//   onHide: () => void;
// }) {
//   return (
//     <>
//       {/* Dashed border overlay */}
//       <div
//         style={{
//           position: "absolute", inset: 0, zIndex: 40,
//           borderRadius: "var(--rl)",
//           border: "1.5px dashed rgba(59,130,246,.45)",
//           pointerEvents: "none",
//         }}
//       />

//       {/* ✛ Move handle — top left */}
//       <div
//         title="Drag to move"
//         style={{
//           position: "absolute", top: 7, left: 7, zIndex: 50,
//           width: 22, height: 22, borderRadius: 6,
//           background: "rgba(59,130,246,.85)",
//           border: "1px solid rgba(59,130,246,1)",
//           display: "flex", alignItems: "center", justifyContent: "center",
//           cursor: "grab", fontSize: 11, color: "#fff",
//           boxShadow: "0 2px 8px rgba(0,0,0,.5)",
//           userSelect: "none",
//         }}
//       >
//         ✛
//       </div>

//       {/* × Hide handle — top right */}
//       <div
//         title="Hide widget"
//         onClick={(e) => { e.stopPropagation(); onHide(); }}
//         style={{
//           position: "absolute", top: 7, right: 7, zIndex: 50,
//           width: 22, height: 22, borderRadius: 6,
//           background: "rgba(232,54,106,.85)",
//           border: "1px solid rgba(232,54,106,1)",
//           display: "flex", alignItems: "center", justifyContent: "center",
//           cursor: "pointer", fontSize: 13, color: "#fff",
//           boxShadow: "0 2px 8px rgba(0,0,0,.5)",
//         }}
//       >
//         ×
//       </div>

//       {/* ↔ Resize hint — bottom right */}
//       <div
//         title="Drag corner to resize"
//         style={{
//           position: "absolute", bottom: 5, right: 5, zIndex: 50,
//           width: 16, height: 16,
//           cursor: "se-resize",
//           pointerEvents: "none",
//         }}
//       >
//         <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
//           <path d="M3 13 L13 13 L13 3" stroke="rgba(59,130,246,.7)" strokeWidth="1.5" strokeLinecap="round"/>
//           <path d="M7 13 L13 13 L13 7" stroke="rgba(59,130,246,.5)" strokeWidth="1.5" strokeLinecap="round"/>
//         </svg>
//       </div>

//       {/* Widget ID label */}
//       <div style={{
//         position: "absolute", bottom: 6, left: "50%",
//         transform: "translateX(-50%)", zIndex: 50,
//         fontSize: 8, fontFamily: "var(--fm)",
//         color: "rgba(59,130,246,.55)", whiteSpace: "nowrap",
//         pointerEvents: "none", letterSpacing: ".08em",
//       }}>
//         {widgetId.replace(/_/g, " ")}
//       </div>
//     </>
//   );
// }

// // ── Wrapper that adds edit handles + shows/hides based on activeWidgets ───────
// function Widget({
//   id,
//   children,
//   className = "",
//   style = {},
// }: {
//   id: string;
//   children: React.ReactNode;
//   className?: string;
//   style?: React.CSSProperties;
// }) {
//   const { widgetEditMode, activeWidgets, activeTab, toggleWidget } = useAppStore();
//   const isVisible = (activeWidgets[activeTab] ?? []).includes(id);

//   if (!isVisible) return null;

//   return (
//     <div
//       data-widget-id={id}
//       className={className}
//       style={{
//         ...style,
//         position: "relative",
//         cursor: widgetEditMode ? "move" : "default",
//       }}
//     >
//       {children}
//       {widgetEditMode && (
//         <EditHandle widgetId={id} onHide={() => toggleWidget(activeTab, id)} />
//       )}
//     </div>
//   );
// }

// // ── Main Tab ──────────────────────────────────────────────────────────────────
// export default function ExecutiveTab() {
//   const [summary, setSummary] = useState<Record<string, number> | null>(null);
//   const [monthly, setMonthly]  = useState<Record<string, unknown[]> | null>(null);
//   const [channels, setChannels] = useState<Record<string, unknown>[] | null>(null);

//   const {
//     setActiveTab, setFilter, filters, openContextMenu, widgetEditMode,
//   } = useAppStore();

//   useEffect(() => {
//     fetchSummary().then(setSummary);
//     fetchMonthly().then(setMonthly);
//     fetchChannels().then(setChannels);
//   }, []);

//   useEffect(() => {
//     fetchChannels().then(setChannels);
//   }, [filters.channel]);

//   const ctxMenu = useCallback((e: React.MouseEvent, metric: string) => {
//     e.preventDefault();
//     openContextMenu(e.clientX, e.clientY, getChartContextItems({ metric }));
//   }, [openContextMenu]);

//   if (!summary || !monthly || !channels) return <ExecutiveTabSkeleton />;

//   const { G, T } = gc();
//   const months = monthly.months as string[];
//   const upl    = monthly.uploaded  as number[];
//   const cre    = monthly.created   as number[];
//   const pub    = monthly.published as number[];

//   const handleChannelClick = (ch: string) => {
//     setFilter("channel", filters.channel === ch ? "" : ch);
//   };

//   return (
//     <div className="panel-enter flex flex-col gap-4">

//       {/* ── Row 1: Hero KPI cards ─────────────────────────────────────────── */}
//       <div className="grid gap-4" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>

//         <Widget id="pcr">
//           <div
//             className="glass-card no-hover p-5 h-full"
//             data-stat="PCR" data-value={`${summary.overall_pcr}%`}
//             onContextMenu={(e) => ctxMenu(e, "PCR")}
//             style={{
//               background: "linear-gradient(135deg,rgba(232,54,106,.16),rgba(232,54,106,.03))",
//               border: "1px solid rgba(232,54,106,.28)",
//             }}
//           >
//             <div className="text-[9px] font-mono uppercase tracking-[.12em] mb-2" style={{ color: "rgba(255,107,157,.6)" }}>
//               Overall PCR <InfoButton kpiId="pcr" />
//             </div>
//             <div className="text-[32px] font-bold font-mono mb-1" style={{ color: "var(--acc2)", letterSpacing: "-1px" }}>
//               {summary.overall_pcr}%
//             </div>
//             <div className="text-[10px]" style={{ color: "rgba(232,54,106,.6)" }}>
//               {summary.total_published} / {summary.total_created} published
//             </div>
//           </div>
//         </Widget>

//         <Widget id="created">
//           <div
//             className="glass-card no-hover p-5 h-full"
//             data-stat="Total Created" data-value={summary.total_created.toLocaleString()}
//             onContextMenu={(e) => ctxMenu(e, "Total Created")}
//             style={{ borderTop: "2px solid #10b981" }}
//           >
//             <div className="text-[9px] font-mono uppercase tracking-[.12em] mb-2" style={{ color: "var(--tx3)" }}>
//               Total Created <InfoButton kpiId="car" />
//             </div>
//             <div className="text-[32px] font-bold font-mono mb-1" style={{ color: "#6ee7b7", letterSpacing: "-1px" }}>
//               {summary.total_created.toLocaleString()}
//             </div>
//             <div className="text-[10px]" style={{ color: "var(--tx2)" }}>AI-generated outputs</div>
//           </div>
//         </Widget>

//         <Widget id="car">
//           <div
//             className="glass-card no-hover p-5 h-full"
//             data-stat="CAR" data-value={`${summary.overall_car}×`}
//             onContextMenu={(e) => ctxMenu(e, "CAR")}
//             style={{ borderTop: "2px solid #8b5cf6" }}
//           >
//             <div className="text-[9px] font-mono uppercase tracking-[.12em] mb-2" style={{ color: "var(--tx3)" }}>
//               CAR Overall <InfoButton kpiId="car" />
//             </div>
//             <div className="text-[32px] font-bold font-mono mb-1" style={{ color: "#c4b5fd", letterSpacing: "-1px" }}>
//               {summary.overall_car}×
//             </div>
//             <div className="text-[10px]" style={{ color: "var(--tx2)" }}>Content amplification</div>
//           </div>
//         </Widget>

//         <Widget id="pyr">
//           <div
//             className="glass-card no-hover p-5 h-full"
//             data-stat="PYR" data-value={`${summary.overall_pyr}×`}
//             onContextMenu={(e) => ctxMenu(e, "PYR")}
//             style={{ borderTop: "2px solid #06b6d4" }}
//           >
//             <div className="text-[9px] font-mono uppercase tracking-[.12em] mb-2" style={{ color: "var(--tx3)" }}>
//               PYR Average <InfoButton kpiId="pyr" />
//             </div>
//             <div className="text-[32px] font-bold font-mono mb-1" style={{ color: "#67e8f9", letterSpacing: "-1px" }}>
//               {summary.overall_pyr}×
//             </div>
//             <div className="text-[10px]" style={{ color: "var(--tx2)" }}>Duration yield</div>
//           </div>
//         </Widget>
//       </div>

//       {/* ── Row 2: Context cards ──────────────────────────────────────────── */}
//       <div className="grid gap-4" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))" }}>
//         {[
//           { id: "uploaded",    stat: "Total Uploaded",  val: summary.total_uploaded.toLocaleString(),   color: "#60a5fa", sub: "Pipeline entries" },
//           { id: "active_ch",   stat: "Active Channels", val: `${summary.active_channels} / ${summary.total_channels}`, color: "#6ee7b7", sub: `${summary.dormant_channels} dormant` },
//           { id: "unpublished", stat: "Unpublished Gap", val: summary.unpublished_gap.toLocaleString(),  color: "#fde68a", sub: "99.3% never published ⚠" },
//           { id: "unknown_team",stat: "Unknown Team",    val: (14812).toLocaleString(),                   color: "#fde68a", sub: "~99.3% missing field", kpiId: "dcs" },
//         ].map(({ id, stat, val, color, sub, kpiId }) => (
//           <Widget key={id} id={id}>
//             <div
//               className="glass-card no-hover p-4 h-full"
//               data-stat={stat} data-value={val}
//               onContextMenu={(e) => ctxMenu(e, stat)}
//             >
//               <div className="text-[9px] font-mono uppercase tracking-[.12em] mb-2" style={{ color: "var(--tx3)" }}>
//                 {stat} {kpiId && <InfoButton kpiId={kpiId} />}
//               </div>
//               <div className="text-[26px] font-bold font-mono mb-1" style={{ color, letterSpacing: "-1px" }}>{val}</div>
//               <div className="text-[9px]" style={{ color: "var(--tx3)" }}>{sub}</div>
//             </div>
//           </Widget>
//         ))}
//       </div>

//       {/* ── Row 3: Charts ────────────────────────────────────────────────── */}
//       <div className="grid gap-4" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))" }}>

//         <Widget id="trend_chart" style={{ gridColumn: "span 1" }}>
//           <div
//             className="glass-card no-hover p-5"
//             onContextMenu={(e) => ctxMenu(e, "Trend chart")}
//           >
//             <CardTitle>Upload → Create → Publish Trend</CardTitle>
//             <CardSub>12-month · Published on right axis</CardSub>
//             <div style={{ height: "220px" }}>
//               <Bar
//                 data={{
//                   labels: months,
//                   datasets: [
//                     { label: "Created",  data: cre, backgroundColor: "rgba(16,185,129,.18)", borderColor: "#10b981", borderWidth: 1.5, yAxisID: "y" },
//                     { label: "Uploaded", data: upl, backgroundColor: "rgba(59,130,246,.28)", borderColor: "#3b82f6", borderWidth: 1.5, yAxisID: "y" },
//                     { label: "Published", data: pub, type: "line" as const, borderColor: "#e8366a", borderWidth: 2.5, pointRadius: 4, pointBackgroundColor: "#e8366a", tension: 0.3, fill: false, yAxisID: "y2" } as never,
//                   ],
//                 }}
//                 options={{
//                   responsive: true, maintainAspectRatio: false,
//                   plugins: { legend: { display: true, labels: { boxWidth: 8, padding: 8, color: T, font: { size: 9 } } } },
//                   scales: {
//                     x:  { grid: { color: G }, ticks: { color: T, maxRotation: 0, font: { size: 8 } } },
//                     y:  { grid: { color: G }, ticks: { color: T, font: { size: 9 } } },
//                     y2: { position: "right", grid: { display: false }, ticks: { color: T, font: { size: 9 } } },
//                   },
//                 }}
//               />
//             </div>
//           </div>
//         </Widget>

//         <Widget id="input_donut">
//           <div
//             className="glass-card no-hover p-5"
//             onContextMenu={(e) => ctxMenu(e, "Input mix")}
//           >
//             <CardTitle>Input Mix (Uploaded)</CardTitle>
//             <CardSub>Click segment to cross-filter</CardSub>
//             <div style={{ height: "220px" }}>
//               <Doughnut
//                 data={{
//                   labels: ["Interview","News Bulletin","Special Reports","Speech","Debate","Press Conf","Other"],
//                   datasets: [{ data: [1299,1026,755,742,290,280,61], backgroundColor: COL, borderWidth: 0, hoverOffset: 8 }],
//                 }}
//                 options={{
//                   responsive: true, maintainAspectRatio: false, cutout: "62%",
//                   plugins: { legend: { display: true, position: "bottom", labels: { boxWidth: 7, padding: 5, color: T, font: { size: 8 } } } },
//                   onClick: (_, elements) => {
//                     if (!elements.length) return;
//                     const TYPES = ["interview","news bulletin","special reports","speech","debate","press conference","other"];
//                     const t = TYPES[elements[0].index] || "";
//                     setFilter("inputType", filters.inputType === t ? "" : t);
//                   },
//                 }}
//               />
//             </div>
//           </div>
//         </Widget>

//         <Widget id="output_donut">
//           <div
//             className="glass-card no-hover p-5"
//             onContextMenu={(e) => ctxMenu(e, "Output mix")}
//           >
//             <CardTitle>Output Mix (Created)</CardTitle>
//             <CardSub>By output type</CardSub>
//             <div style={{ height: "220px" }}>
//               <Doughnut
//                 data={{
//                   labels: ["Full Package","Key Moments","Chapters","My Key Moments","Summary"],
//                   datasets: [{ data: [4453,6377,2007,1237,840], backgroundColor: COL, borderWidth: 0, hoverOffset: 8 }],
//                 }}
//                 options={{
//                   responsive: true, maintainAspectRatio: false, cutout: "62%",
//                   plugins: { legend: { display: true, position: "bottom", labels: { boxWidth: 7, padding: 5, color: T, font: { size: 8 } } } },
//                 }}
//               />
//             </div>
//           </div>
//         </Widget>
//       </div>

//       {/* ── Row 4: Channel Scorecard ─────────────────────────────────────── */}
//       <Widget id="scorecard">
//         <div
//           className="glass-card no-hover p-5"
//           onContextMenu={(e) => ctxMenu(e, "Channel scorecard")}
//         >
//           <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
//             <CardTitle>Channel Scorecard <InfoButton kpiId="car" /></CardTitle>
//             <div className="flex items-center gap-2">
//               {filters.channel && (
//                 <span
//                   className="text-[9px] font-mono px-2 py-[2px] rounded-full cursor-pointer"
//                   style={{ background: "rgba(232,54,106,.15)", color: "var(--acc2)", border: "1px solid rgba(232,54,106,.3)" }}
//                   onClick={() => setFilter("channel", "")}
//                 >
//                   ✕ {filters.channel}
//                 </span>
//               )}
//               <button
//                 onClick={() => setActiveTab("channels")}
//                 className="text-[9px] font-mono cursor-pointer px-3 py-1 rounded-full"
//                 style={{ background: "var(--acc3)", color: "var(--acc2)", border: "1px solid rgba(232,54,106,.2)" }}
//               >
//                 Full analysis →
//               </button>
//             </div>
//           </div>
//           <div style={{ overflowX: "auto" }}>
//             <table className="data-table">
//               <thead>
//                 <tr>
//                   <th>Channel</th>
//                   <th className="n">Uploaded</th>
//                   <th className="n">Created</th>
//                   <th className="n">Published</th>
//                   <th className="n">CAR</th>
//                   <th className="n">PCR%</th>
//                   <th className="n">PYR</th>
//                   <th>Status</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {(channels as Record<string, unknown>[]).map((ch) => {
//                   const pcr = ch.pcr as number;
//                   const pcrColor = pcr > 1 ? "#6ee7b7" : pcr > 0 ? "#fde68a" : "rgba(130,170,255,.28)";
//                   const isFiltered = filters.channel === (ch.channel as string);
//                   return (
//                     <tr
//                       key={ch.channel as string}
//                       onClick={() => !widgetEditMode && handleChannelClick(ch.channel as string)}
//                       style={{
//                         cursor: widgetEditMode ? "move" : "pointer",
//                         background: isFiltered ? "rgba(232,54,106,.08)" : undefined,
//                         outline: isFiltered ? "1px solid rgba(232,54,106,.25)" : undefined,
//                       }}
//                       title={widgetEditMode ? "" : "Click to cross-filter entire dashboard"}
//                     >
//                       <td className="font-semibold" style={{ color: isFiltered ? "var(--acc2)" : "var(--tx)" }}>
//                         {isFiltered ? "▶ " : ""}{ch.channel as string}
//                       </td>
//                       <td className="n">{(ch.uploaded as number).toLocaleString()}</td>
//                       <td className="n">{(ch.created as number).toLocaleString()}</td>
//                       <td className="n">{ch.published as number}</td>
//                       <td className="n" style={{ color: "#c4b5fd" }}>{(ch.car as number).toFixed(2)}×</td>
//                       <td className="n font-semibold" style={{ color: pcrColor }}>{pcr.toFixed(2)}%</td>
//                       <td className="n" style={{ color: "#67e8f9" }}>{(ch.pyr as number).toFixed(2)}×</td>
//                       <td>
//                         <span
//                           className="text-[8px] font-mono font-semibold px-2 py-[2px] rounded-full"
//                           style={{
//                             background: (ch.is_active as boolean) ? "rgba(16,185,129,.15)" : "rgba(100,116,139,.15)",
//                             color: (ch.is_active as boolean) ? "#6ee7b7" : "#94a3b8",
//                             border: `1px solid ${(ch.is_active as boolean) ? "rgba(16,185,129,.3)" : "rgba(100,116,139,.3)"}`,
//                           }}
//                         >
//                           {(ch.is_active as boolean) ? "Active" : "Dormant"}
//                         </span>
//                       </td>
//                     </tr>
//                   );
//                 })}
//               </tbody>
//             </table>
//           </div>
//           {!widgetEditMode && (
//             <div className="mt-2 text-[9px] font-mono" style={{ color: "var(--tx3)" }}>
//               Click any row to cross-filter · Right-click for options · ⌘K for commands
//             </div>
//           )}
//         </div>
//       </Widget>

//     </div>
//   );
// }
"use client";
import { useEffect, useState } from "react";
import { fetchSummary, fetchMonthly, fetchChannels } from "@/lib/api";
import { ExecutiveTabSkeleton } from "@/components/ui/SkeletonLoader";
import { useAppStore } from "@/store/appStore";
import { DashboardGrid } from "./DashboardGrid";

export default function ExecutiveTab() {
  const [summary, setSummary] = useState<Record<string, number> | null>(null);
  const [monthly, setMonthly] = useState<Record<string, unknown[]> | null>(null);
  const [channels, setChannels] = useState<Record<string, unknown>[] | null>(null);
  const { filters, setFilter } = useAppStore();

  useEffect(() => {
    fetchSummary().then(setSummary);
    fetchMonthly().then(setMonthly);
    fetchChannels().then(setChannels);
  },[]);

  if (!summary || !monthly || !channels) return <ExecutiveTabSkeleton />;

  // Bundle the fetched data to pass to the grid
  const dashboardData = { summary, monthly, channels };
  
  // Bundle store actions for interactive widgets (like donuts that filter)
  const storeData = { filters, setFilter };

  return (
    <div className="panel-enter h-full min-h-[800px]">
      {/* 
        This single line replaces hundreds of lines of static HTML.
        It hands the layout control over to your SOTA React-Grid-Layout engine.
      */}
      <DashboardGrid 
         tab="executive" 
         data={dashboardData} 
         storeData={storeData} 
      />
    </div>
  );
}