// // // "use client";
// // // import { useEffect, useState } from "react";
// // // import { useAppStore } from "@/store/appStore";
// // // import { fetchSummary } from "@/lib/api";

// // // const TAB_TITLES: Record<string, string> = {
// // //   executive: "Executive Summary",
// // //   trends: "Usage & Trends",
// // //   channels: "Channel / User Analysis",
// // //   funnel: "Publishing Funnel",
// // //   explorer: "Video Explorer",
// // //   health: "Media Health Monitor",
// // //   intel: "Content Intelligence",
// // //   knowledge: "Knowledge Graph",
// // // };

// // // export function TopBar() {
// // //   const { activeTab, toggleCopilot } = useAppStore();
// // //   const [summary, setSummary] = useState<{ total_created: number; overall_pcr: number; overall_car: number; dormant_channels: number } | null>(null);

// // //   useEffect(() => {
// // //     fetchSummary().then(setSummary).catch(() => {});
// // //   }, []);

// // //   const ticks = summary
// // //     ? [
// // //         { t: "Total Created", v: summary.total_created.toLocaleString(), c: "#6ee7b7" },
// // //         { t: "PCR Overall", v: `${summary.overall_pcr}%`, c: "#fca5a5" },
// // //         { t: "CAR Overall", v: `${summary.overall_car}×`, c: "#93c5fd" },
// // //         { t: "Dormant Channels", v: `${summary.dormant_channels}/18`, c: "#fde68a" },
// // //         { t: "Published Total", v: "111", c: "#6ee7b7" },
// // //         { t: "Best: Discussion Show", v: "3.80% PCR", c: "#6ee7b7" },
// // //         { t: "PYR Average", v: "1.68×", c: "#67e8f9" },
// // //         { t: "Team Name DCS", v: "0.7%", c: "#fca5a5" },
// // //         { t: "Top User Prithviraj", v: "6.19% PCR", c: "#c4b5fd" },
// // //         { t: "Feb 2026 Created", v: "2,756", c: "#6ee7b7" },
// // //       ]
// // //     : [{ t: "Loading metrics…", v: "", c: "var(--tx3)" }];

// // //   return (
// // //     <header style={{ flexShrink: 0 }}>
// // //       {/* Main top bar */}
// // //       <div
// // //         className="flex items-center justify-between"
// // //         style={{
// // //           height: "56px",
// // //           background: "var(--topbar)",
// // //           backdropFilter: "blur(30px) saturate(160%)",
// // //           borderBottom: "1px solid var(--bd)",
// // //           padding: "0 26px",
// // //           gap: "14px",
// // //         }}
// // //       >
// // //         <div>
// // //           <div className="text-[17px] font-bold" style={{ color: "var(--tx)", letterSpacing: "-.5px" }}>
// // //             {TAB_TITLES[activeTab] || "Dashboard"}
// // //           </div>
// // //           <div className="text-[11px] font-light" style={{ color: "var(--tx3)" }}>
// // //             Client 1 · Mar 2025–Feb 2026
// // //           </div>
// // //         </div>

// // //         <div className="flex items-center gap-2">
// // //           {/* Live indicator */}
// // //           <div
// // //             className="flex items-center gap-1 text-[10px] font-mono"
// // //             style={{ background: "var(--sf)", border: "1px solid var(--bd)", padding: "5px 11px", borderRadius: "20px", color: "var(--tx2)" }}
// // //           >
// // //             <span className="live-dot w-[5px] h-[5px] rounded-full flex-shrink-0" style={{ background: "var(--green)" }} />
// // //             Live
// // //           </div>

// // //           {/* Copilot button */}
// // //           <button
// // //             onClick={toggleCopilot}
// // //             className="flex items-center gap-1 text-[10px] font-mono rounded-[9px] cursor-pointer transition-all"
// // //             style={{
// // //               background: "var(--acc3)", border: "1px solid rgba(232,54,106,.3)",
// // //               color: "var(--acc2)", padding: "6px 14px",
// // //             }}
// // //           >
// // //             ✦ AI Copilot
// // //           </button>
// // //         </div>
// // //       </div>

// // //       {/* Ticker */}
// // //       <div
// // //         className="overflow-hidden"
// // //         style={{ height: "26px", borderBottom: "1px solid var(--bd)", background: "rgba(0,0,0,.15)" }}
// // //       >
// // //         <div className="ticker-track flex items-center h-full whitespace-nowrap" style={{ display: "inline-flex" }}>
// // //           {[...ticks, ...ticks].map((t, i) => (
// // //             <div
// // //               key={i}
// // //               className="flex items-center gap-2 h-full"
// // //               style={{ padding: "0 22px", fontSize: "10px", fontFamily: "var(--fm)", color: "var(--tx2)", borderRight: "1px solid var(--bd)" }}
// // //             >
// // //               <span className="w-[5px] h-[5px] rounded-full flex-shrink-0" style={{ background: t.c }} />
// // //               <span style={{ color: "var(--tx3)" }}>{t.t}</span>
// // //               {t.v && <span style={{ fontWeight: 600, color: t.c }}>{t.v}</span>}
// // //             </div>
// // //           ))}
// // //         </div>
// // //       </div>
// // //     </header>
// // //   );
// // // }

// // "use client";
// // import { useEffect, useState } from "react";
// // import { useAppStore } from "@/store/appStore";
// // import { fetchSummary, downloadReport } from "@/lib/api";
// // import toast from "react-hot-toast";

// // const TAB_TITLES: Record<string, string> = {
// //   executive: "Executive Summary",
// //   trends:    "Usage & Trends",
// //   channels:  "Channel / User Analysis",
// //   funnel:    "Publishing Funnel",
// //   explorer:  "Video Explorer",
// //   health:    "Media Health Monitor",
// //   intel:     "Content Intelligence",
// //   knowledge: "Knowledge Graph",
// // };

// // export function TopBar() {
// //   const {
// //     activeTab, toggleCopilot, wsConnected,
// //     filters, clearFilters, activeFilterCount,
// //     openCommandPalette, liveAnomalies,
// //   } = useAppStore();

// //   const [summary, setSummary] = useState<{
// //     total_created: number; overall_pcr: number; overall_car: number; dormant_channels: number;
// //   } | null>(null);

// //   useEffect(() => {
// //     fetchSummary().then(setSummary).catch(() => {});
// //   }, []);

// //   const filterCount = activeFilterCount();

// //   const ticks = summary ? [
// //     { t: "Total Created",      v: summary.total_created.toLocaleString(), c: "#6ee7b7" },
// //     { t: "PCR Overall",        v: `${summary.overall_pcr}%`,              c: "#fca5a5" },
// //     { t: "CAR Overall",        v: `${summary.overall_car}×`,              c: "#93c5fd" },
// //     { t: "Dormant Channels",   v: `${summary.dormant_channels}/18`,       c: "#fde68a" },
// //     { t: "Published",          v: "111",                                  c: "#6ee7b7" },
// //     { t: "Discussion Show PCR",v: "3.80%",                                c: "#6ee7b7" },
// //     { t: "PYR Average",        v: "1.68×",                                c: "#67e8f9" },
// //     { t: "Team Name DCS",      v: "0.7%",                                 c: "#fca5a5" },
// //     { t: "Top User Prithviraj",v: "6.19% PCR",                           c: "#c4b5fd" },
// //     { t: "Feb 2026 Created",   v: "2,756",                               c: "#6ee7b7" },
// //     ...(liveAnomalies.length > 0 ? [{ t: "Live Anomalies", v: `${liveAnomalies.length}`, c: "#ef4444" }] : []),
// //   ] : [{ t: "Loading metrics…", v: "", c: "var(--tx3)" }];

// //   return (
// //     <header style={{ flexShrink: 0 }}>
// //       {/* Main bar */}
// //       <div
// //         className="flex items-center justify-between gap-3"
// //         style={{
// //           height: "56px",
// //           background: "var(--topbar)",
// //           backdropFilter: "blur(30px) saturate(160%)",
// //           borderBottom: "1px solid var(--bd)",
// //           padding: "0 20px",
// //         }}
// //       >
// //         <div className="flex items-center gap-3 min-w-0">
// //           <div className="min-w-0">
// //             <div className="text-[16px] font-bold truncate" style={{ color: "var(--tx)", letterSpacing: "-.4px" }}>
// //               {TAB_TITLES[activeTab] || "Dashboard"}
// //             </div>
// //             <div className="text-[10px] font-light" style={{ color: "var(--tx3)" }}>
// //               Client 1 · Mar 2025–Feb 2026
// //             </div>
// //           </div>

// //           {/* Active filter badges */}
// //           {filterCount > 0 && (
// //             <div className="flex items-center gap-1 flex-wrap">
// //               {Object.entries(filters).filter(([, v]) => v).map(([k, v]) => (
// //                 <span
// //                   key={k}
// //                   className="flex items-center gap-1 text-[9px] font-mono px-2 py-[2px] rounded-full cursor-pointer"
// //                   style={{
// //                     background: "rgba(232,54,106,.15)",
// //                     border: "1px solid rgba(232,54,106,.3)",
// //                     color: "var(--acc2)",
// //                   }}
// //                   onClick={() => { const s = useAppStore.getState(); s.setFilter(k as never, ""); }}
// //                 >
// //                   {k}: {v}
// //                   <span className="text-[10px] opacity-60">✕</span>
// //                 </span>
// //               ))}
// //               <button
// //                 onClick={clearFilters}
// //                 className="text-[9px] font-mono px-2 py-[2px] rounded-full cursor-pointer"
// //                 style={{ background: "rgba(255,255,255,.06)", color: "var(--tx3)", border: "1px solid var(--bd)" }}
// //               >
// //                 clear all
// //               </button>
// //             </div>
// //           )}
// //         </div>

// //         <div className="flex items-center gap-2 flex-shrink-0">
// //           {/* WS live indicator */}
// //           <div
// //             className="flex items-center gap-1 text-[9px] font-mono px-3 py-[5px] rounded-full"
// //             style={{
// //               background: "var(--sf)",
// //               border: "1px solid var(--bd)",
// //               color: wsConnected ? "var(--green)" : "var(--tx3)",
// //             }}
// //           >
// //             <span
// //               className="w-[5px] h-[5px] rounded-full flex-shrink-0"
// //               style={{
// //                 background: wsConnected ? "var(--green)" : "var(--tx3)",
// //                 animation: wsConnected ? "livePulse 2s infinite" : "none",
// //               }}
// //             />
// //             {wsConnected ? "Live" : "Offline"}
// //           </div>

// //           {/* Cmd+K hint */}
// //           <button
// //             onClick={openCommandPalette}
// //             className="flex items-center gap-1 text-[9px] font-mono px-3 py-[5px] rounded-[9px] cursor-pointer transition-all"
// //             style={{ background: "var(--sf)", border: "1px solid var(--bd)", color: "var(--tx3)" }}
// //             title="Open Command Palette (Ctrl+K)"
// //           >
// //             <kbd style={{ fontFamily: "var(--fm)" }}>⌘K</kbd>
// //           </button>

// //           {/* Export */}
// //           <button
// //             onClick={downloadReport}
// //             className="flex items-center gap-1 text-[9px] font-mono px-3 py-[5px] rounded-[9px] cursor-pointer transition-all"
// //             style={{ background: "var(--sf)", border: "1px solid var(--bd)", color: "var(--tx2)" }}
// //             title="Export PDF Report"
// //           >
// //             ⬇ PDF
// //           </button>

// //           {/* Copilot button */}
// //           <button
// //             onClick={toggleCopilot}
// //             className="flex items-center gap-1 text-[10px] font-mono rounded-[9px] cursor-pointer transition-all"
// //             style={{
// //               background: "var(--acc3)",
// //               border: "1px solid rgba(232,54,106,.3)",
// //               color: "var(--acc2)",
// //               padding: "6px 14px",
// //             }}
// //           >
// //             ✦ Copilot
// //             {liveAnomalies.length > 0 && (
// //               <span
// //                 className="w-[14px] h-[14px] rounded-full text-[7px] font-bold flex items-center justify-center ml-1"
// //                 style={{ background: "#ef4444", color: "#fff" }}
// //               >
// //                 {liveAnomalies.length}
// //               </span>
// //             )}
// //           </button>
// //         </div>
// //       </div>

// //       {/* Ticker */}
// //       <div
// //         className="overflow-hidden"
// //         style={{ height: "26px", borderBottom: "1px solid var(--bd)", background: "rgba(0,0,0,.15)" }}
// //       >
// //         <div
// //           className="ticker-track flex items-center h-full whitespace-nowrap"
// //           style={{ display: "inline-flex" }}
// //         >
// //           {[...ticks, ...ticks].map((t, i) => (
// //             <div
// //               key={i}
// //               className="flex items-center gap-2 h-full"
// //               style={{
// //                 padding: "0 22px",
// //                 fontSize: "10px",
// //                 fontFamily: "var(--fm)",
// //                 color: "var(--tx2)",
// //                 borderRight: "1px solid var(--bd)",
// //               }}
// //             >
// //               <span className="w-[5px] h-[5px] rounded-full flex-shrink-0" style={{ background: t.c }} />
// //               <span style={{ color: "var(--tx3)" }}>{t.t}</span>
// //               {t.v && <span style={{ fontWeight: 600, color: t.c }}>{t.v}</span>}
// //             </div>
// //           ))}
// //         </div>
// //       </div>
// //     </header>
// //   );
// // }
// "use client";
// import { useEffect, useState } from "react";
// import { useAppStore } from "@/store/appStore";
// import { fetchSummary, downloadReport } from "@/lib/api";

// const TAB_TITLES: Record<string, string> = {
//   executive: "Executive Summary",
//   trends:    "Usage & Trends",
//   channels:  "Channel / User Analysis",
//   funnel:    "Publishing Funnel",
//   explorer:  "Video Explorer",
//   health:    "Media Health Monitor",
//   intel:     "Content Intelligence",
//   knowledge: "Knowledge Graph",
// };

// export function TopBar() {
//   const {
//     activeTab, toggleCopilot,
//     wsConnected, liveMode, toggleLiveMode,
//     notificationsMuted, toggleNotificationsMute,
//     filters, clearFilters, activeFilterCount,
//     openCommandPalette, liveAnomalies, clearLiveAnomalies,
//     toggleWidgetPalette,
//   } = useAppStore();

//   const [summary, setSummary] = useState<{
//     total_created: number; overall_pcr: number; overall_car: number; dormant_channels: number;
//   } | null>(null);

//   useEffect(() => {
//     fetchSummary().then(setSummary).catch(() => {});
//   }, []);

//   const filterCount = activeFilterCount();

//   const ticks = summary ? [
//     { t: "Total Created",       v: summary.total_created.toLocaleString(), c: "#6ee7b7" },
//     { t: "PCR Overall",         v: `${summary.overall_pcr}%`,              c: "#fca5a5" },
//     { t: "CAR Overall",         v: `${summary.overall_car}×`,              c: "#93c5fd" },
//     { t: "Dormant Channels",    v: `${summary.dormant_channels}/18`,       c: "#fde68a" },
//     { t: "Published",           v: "111",                                  c: "#6ee7b7" },
//     { t: "Discussion Show PCR", v: "3.80%",                               c: "#6ee7b7" },
//     { t: "PYR Average",         v: "1.68×",                               c: "#67e8f9" },
//     { t: "Team Name DCS",       v: "0.7%",                                c: "#fca5a5" },
//     { t: "Feb 2026 Created",    v: "2,756",                               c: "#6ee7b7" },
//     ...(liveMode && liveAnomalies.length > 0
//       ? [{ t: "Live Anomalies", v: `${liveAnomalies.length}`, c: "#ef4444" }]
//       : []),
//   ] : [{ t: "Loading…", v: "", c: "var(--tx3)" }];

//   return (
//     <header style={{ flexShrink: 0 }}>
//       {/* ── Main bar ────────────────────────────────────────────────────────── */}
//       <div
//         className="flex items-center justify-between gap-3"
//         style={{
//           height: "54px",
//           background: "var(--topbar)",
//           backdropFilter: "blur(30px) saturate(160%)",
//           borderBottom: "1px solid var(--bd)",
//           padding: "0 20px",
//         }}
//       >
//         {/* Left — title + filter pills */}
//         <div className="flex items-center gap-3 min-w-0 flex-1">
//           <div className="min-w-0">
//             <div className="text-[15px] font-bold truncate" style={{ color: "var(--tx)", letterSpacing: "-.4px" }}>
//               {TAB_TITLES[activeTab] || "Dashboard"}
//             </div>
//             <div className="text-[9px] font-light" style={{ color: "var(--tx3)" }}>
//               Client 1 · Mar 2025–Feb 2026
//             </div>
//           </div>

//           {filterCount > 0 && (
//             <div className="flex items-center gap-1 flex-wrap">
//               {Object.entries(filters).filter(([, v]) => v).map(([k, v]) => (
//                 <span
//                   key={k}
//                   className="flex items-center gap-1 text-[9px] font-mono px-2 py-[2px] rounded-full cursor-pointer"
//                   style={{ background: "rgba(232,54,106,.15)", border: "1px solid rgba(232,54,106,.3)", color: "var(--acc2)" }}
//                   onClick={() => useAppStore.getState().setFilter(k as never, "")}
//                 >
//                   {k}: {v}
//                   <span className="opacity-60 text-[10px]">✕</span>
//                 </span>
//               ))}
//               <button
//                 onClick={clearFilters}
//                 className="text-[9px] font-mono px-2 py-[2px] rounded-full"
//                 style={{ background: "rgba(255,255,255,.06)", color: "var(--tx3)", border: "1px solid var(--bd)" }}
//               >
//                 clear
//               </button>
//             </div>
//           )}
//         </div>

//         {/* Right — action buttons */}
//         <div className="flex items-center gap-2 flex-shrink-0">

//           {/* ── LIVE MODE BUTTON ───────────────────────────────────────────── */}
//           <button
//             onClick={toggleLiveMode}
//             title={liveMode ? "Click to pause live data feed" : "Click to resume live data feed"}
//             className="flex items-center gap-1.5 text-[9px] font-mono px-3 py-[5px] rounded-full cursor-pointer transition-all"
//             style={{
//               background: liveMode
//                 ? "rgba(16,185,129,.12)"
//                 : "rgba(255,255,255,.05)",
//               border: `1px solid ${liveMode ? "rgba(16,185,129,.4)" : "rgba(255,255,255,.1)"}`,
//               color: liveMode ? "#6ee7b7" : "var(--tx3)",
//             }}
//           >
//             <span
//               className="w-[6px] h-[6px] rounded-full flex-shrink-0"
//               style={{
//                 background: liveMode && wsConnected ? "#10b981" : liveMode ? "#f59e0b" : "#64748b",
//                 animation: liveMode && wsConnected ? "livePulse 2s infinite" : "none",
//                 boxShadow: liveMode && wsConnected ? "0 0 6px rgba(16,185,129,.6)" : "none",
//               }}
//             />
//             {liveMode ? (wsConnected ? "Live" : "Connecting…") : "Paused"}
//           </button>

//           {/* ── NOTIFICATIONS BELL ─────────────────────────────────────────── */}
//           <button
//             onClick={() => {
//               toggleNotificationsMute();
//               if (notificationsMuted) clearLiveAnomalies();
//             }}
//             title={notificationsMuted ? "Unmute notifications" : "Mute notifications"}
//             className="relative flex items-center justify-center w-8 h-8 rounded-full cursor-pointer transition-all"
//             style={{
//               background: notificationsMuted ? "rgba(100,116,139,.12)" : "rgba(255,255,255,.06)",
//               border: `1px solid ${notificationsMuted ? "rgba(100,116,139,.3)" : "rgba(255,255,255,.1)"}`,
//               color: notificationsMuted ? "#64748b" : "var(--tx2)",
//               fontSize: "13px",
//             }}
//           >
//             {notificationsMuted ? "🔕" : "🔔"}
//             {!notificationsMuted && liveAnomalies.length > 0 && (
//               <span
//                 className="absolute -top-[4px] -right-[4px] w-[14px] h-[14px] rounded-full text-[7px] font-bold flex items-center justify-center"
//                 style={{ background: "#ef4444", color: "#fff", border: "1.5px solid var(--bg)" }}
//               >
//                 {liveAnomalies.length > 9 ? "9+" : liveAnomalies.length}
//               </span>
//             )}
//           </button>

//           {/* ── WIDGET PALETTE ─────────────────────────────────────────────── */}
//           <button
//             onClick={toggleWidgetPalette}
//             title="Widget palette — add/remove dashboard widgets"
//             className="flex items-center gap-1 text-[9px] font-mono px-3 py-[5px] rounded-[9px] cursor-pointer transition-all"
//             style={{ background: "rgba(255,255,255,.06)", border: "1px solid rgba(255,255,255,.1)", color: "var(--tx2)" }}
//           >
//             ⊞ Widgets
//           </button>

//           {/* ── CMD+K ──────────────────────────────────────────────────────── */}
//           <button
//             onClick={openCommandPalette}
//             title="Command palette (Ctrl+K)"
//             className="flex items-center gap-1 text-[9px] font-mono px-3 py-[5px] rounded-[9px] cursor-pointer transition-all"
//             style={{ background: "rgba(255,255,255,.06)", border: "1px solid rgba(255,255,255,.1)", color: "var(--tx3)" }}
//           >
//             <kbd style={{ fontFamily: "var(--fm)" }}>⌘K</kbd>
//           </button>

//           {/* ── PDF EXPORT ─────────────────────────────────────────────────── */}
//           <button
//             onClick={downloadReport}
//             title="Export PDF report"
//             className="flex items-center gap-1 text-[9px] font-mono px-3 py-[5px] rounded-[9px] cursor-pointer transition-all"
//             style={{ background: "rgba(255,255,255,.06)", border: "1px solid rgba(255,255,255,.1)", color: "var(--tx2)" }}
//           >
//             ⬇ PDF
//           </button>

//           {/* ── COPILOT ────────────────────────────────────────────────────── */}
//           <button
//             onClick={toggleCopilot}
//             className="flex items-center gap-1.5 text-[10px] font-mono rounded-[9px] cursor-pointer transition-all"
//             style={{
//               background: "var(--acc3)",
//               border: "1px solid rgba(232,54,106,.3)",
//               color: "var(--acc2)",
//               padding: "6px 14px",
//             }}
//           >
//             ✦ Copilot
//             {liveMode && liveAnomalies.length > 0 && (
//               <span
//                 className="w-[14px] h-[14px] rounded-full text-[7px] font-bold flex items-center justify-center"
//                 style={{ background: "#ef4444", color: "#fff" }}
//               >
//                 {liveAnomalies.length}
//               </span>
//             )}
//           </button>
//         </div>
//       </div>

//       {/* ── Ticker ──────────────────────────────────────────────────────────── */}
//       <div
//         style={{
//           height: "26px",
//           borderBottom: "1px solid var(--bd)",
//           background: liveMode ? "rgba(0,0,0,.15)" : "rgba(0,0,0,.08)",
//           overflow: "hidden",
//           transition: "background .3s",
//         }}
//       >
//         <div
//           className="ticker-track flex items-center h-full whitespace-nowrap"
//           style={{
//             display: "inline-flex",
//             opacity: liveMode ? 1 : 0.4,
//             transition: "opacity .3s",
//           }}
//         >
//           {[...ticks, ...ticks].map((t, i) => (
//             <div
//               key={i}
//               className="flex items-center gap-2 h-full"
//               style={{
//                 padding: "0 20px",
//                 fontSize: "10px",
//                 fontFamily: "var(--fm)",
//                 color: "var(--tx2)",
//                 borderRight: "1px solid var(--bd)",
//               }}
//             >
//               <span className="w-[5px] h-[5px] rounded-full flex-shrink-0" style={{ background: t.c }} />
//               <span style={{ color: "var(--tx3)" }}>{t.t}</span>
//               {t.v && <span style={{ fontWeight: 600, color: t.c }}>{t.v}</span>}
//             </div>
//           ))}
//         </div>
//       </div>
//     </header>
//   );
// }
"use client";
import { useEffect, useState, useRef } from "react";
import { useAppStore } from "@/store/appStore";
import { fetchSummary, downloadReport } from "@/lib/api";

const TAB_TITLES: Record<string, string> = {
  executive: "Executive Summary",   trends:  "Usage & Trends",
  channels:  "Channel / User",      funnel:  "Publishing Funnel",
  explorer:  "Video Explorer",      health:  "Media Health Monitor",
  intel:     "Content Intelligence",knowledge:"Knowledge Graph",
};

export function TopBar() {
  const {
    activeTab, toggleCopilot,
    wsConnected, liveMode, toggleLiveMode,
    notificationsMuted, toggleNotificationsMute,
    toggleNotificationPanel,
    unseenCount,
    filters, clearFilters, activeFilterCount,
    openCommandPalette,
    toggleWidgetPalette,
    toggleAppearanceModal,
  } = useAppStore();
  
  const [summary, setSummary] = useState<{ total_created: number; overall_pcr: number; overall_car: number; dormant_channels: number } | null>(null);
  const bellRef = useRef<HTMLButtonElement>(null);
  const filterCount = activeFilterCount();
  const unseen = unseenCount();

  useEffect(() => { fetchSummary().then(setSummary).catch(() => {}); }, []);

  const ticks = summary ? [
    { t: "Total Created",       v: summary.total_created.toLocaleString(), c: "#6ee7b7" },
    { t: "PCR Overall",         v: `${summary.overall_pcr}%`,              c: "#fca5a5" },
    { t: "CAR Overall",         v: `${summary.overall_car}×`,              c: "#93c5fd" },
    { t: "Dormant Channels",    v: `${summary.dormant_channels}/18`,       c: "#fde68a" },
    { t: "Published",           v: "111",                                  c: "#6ee7b7" },
    { t: "Best: Discussion Show",v: "3.80% PCR",                          c: "#6ee7b7" },
    { t: "PYR Average",         v: "1.68×",                               c: "#67e8f9" },
    { t: "Team Name DCS",       v: "0.7%",                                c: "#fca5a5" },
    { t: "Feb 2026 Created",    v: "2,756",                               c: "#6ee7b7" },
  ] : [{ t: "Loading…", v: "", c: "var(--tx3)" }];

  return (
    <header style={{ flexShrink: 0 }}>
      <div
        className="flex items-center justify-between gap-3"
        style={{ height: "54px", background: "var(--topbar)", backdropFilter: "blur(30px) saturate(160%)", borderBottom: "1px solid var(--bd)", padding: "0 20px" }}
      >
        {/* Left — title + filter badges */}
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <div className="min-w-0">
            <div className="text-[15px] font-bold truncate" style={{ color: "var(--tx)", letterSpacing: "-.4px" }}>
              {TAB_TITLES[activeTab] || "Dashboard"}
            </div>
            <div className="text-[9px] font-light" style={{ color: "var(--tx3)" }}>
              Client 1 · Mar 2025–Feb 2026
            </div>
          </div>
          {filterCount > 0 && (
            <div className="flex items-center gap-1 flex-wrap">
              {Object.entries(filters).filter(([, v]) => v).map(([k, v]) => (
                <span
                  key={k}
                  className="flex items-center gap-1 text-[9px] font-mono px-2 py-[2px] rounded-full cursor-pointer"
                  style={{ background: "rgba(232,54,106,.15)", border: "1px solid rgba(232,54,106,.3)", color: "var(--acc2)" }}
                  onClick={() => useAppStore.getState().setFilter(k as never, "")}
                >
                  {k}: {v} <span className="opacity-60">✕</span>
                </span>
              ))}
              <button onClick={clearFilters} className="text-[9px] font-mono px-2 py-[2px] rounded-full" style={{ background: "rgba(255,255,255,.06)", color: "var(--tx3)", border: "1px solid var(--bd)" }}>
                clear
              </button>
            </div>
          )}
        </div>

        {/* Right — action buttons */}
        <div className="flex items-center gap-2 flex-shrink-0">

          {/* Live mode toggle */}
          <button
            onClick={toggleLiveMode}
            title={liveMode ? "Pause live feed" : "Resume live feed"}
            className="flex items-center gap-1.5 text-[9px] font-mono px-3 py-[5px] rounded-full cursor-pointer transition-all"
            style={{
              background: liveMode ? "rgba(16,185,129,.1)" : "rgba(255,255,255,.05)",
              border: `1px solid ${liveMode ? "rgba(16,185,129,.35)" : "rgba(255,255,255,.1)"}`,
              color: liveMode ? "#6ee7b7" : "var(--tx3)",
            }}
          >
            <span
              className="w-[6px] h-[6px] rounded-full flex-shrink-0"
              style={{
                background: liveMode && wsConnected ? "#10b981" : liveMode ? "#f59e0b" : "#64748b",
                animation: liveMode && wsConnected ? "livePulse 2s infinite" : "none",
                boxShadow: liveMode && wsConnected ? "0 0 6px rgba(16,185,129,.5)" : "none",
              }}
            />
            {liveMode ? (wsConnected ? "Live" : "Connecting…") : "Paused"}
          </button>

          {/* Bell — left-click opens panel, right-click shows mute option */}
          <button
            ref={bellRef}
            onClick={toggleNotificationPanel}
            onContextMenu={e => {
              e.preventDefault();
              toggleNotificationsMute();
            }}
            title="Left-click: notifications · Right-click: mute/unmute"
            className="relative flex items-center justify-center w-8 h-8 rounded-full cursor-pointer transition-all"
            style={{
              background: unseen > 0 ? "rgba(239,68,68,.1)" : "rgba(255,255,255,.06)",
              border: `1px solid ${unseen > 0 ? "rgba(239,68,68,.3)" : "rgba(255,255,255,.1)"}`,
              color: notificationsMuted ? "#64748b" : "var(--tx2)",
              fontSize: "13px",
            }}
          >
            {notificationsMuted ? "🔕" : "🔔"}
            {/* Red dot for unseen — stays until user opens panel */}
            {!notificationsMuted && unseen > 0 && (
              <span
                className="absolute -top-[4px] -right-[4px] w-[16px] h-[16px] rounded-full text-[7px] font-bold flex items-center justify-center"
                style={{ background: "#ef4444", color: "#fff", border: "2px solid var(--bg)", fontFamily: "var(--fm)" }}
              >
                {unseen > 9 ? "9+" : unseen}
              </span>
            )}
          </button>

          {/* Widget palette */}
          <button
            onClick={toggleWidgetPalette}
            title="Widget palette"
            className="flex items-center gap-1 text-[9px] font-mono px-3 py-[5px] rounded-[9px] cursor-pointer"
            style={{ background: "rgba(255,255,255,.06)", border: "1px solid rgba(255,255,255,.1)", color: "var(--tx2)" }}
          >
            ⊞ Widgets
          </button>
          <button
            onClick={toggleAppearanceModal}
            title="Appearance settings"
            className="px-3 py-1.5 rounded-lg text-[10px] font-mono border border-white/10 hover:bg-white/5 transition-all"
            // style={{ background: "rgba(255,255,255,.06)", border: "1px solid rgba(255,255,255,.1)", color: "var(--tx2)" }}
          >
           Appearance
          </button>          

          {/* Cmd+K */}
          <button
            onClick={openCommandPalette}
            title="Command palette (Ctrl+K)"
            className="flex items-center gap-1 text-[9px] font-mono px-3 py-[5px] rounded-[9px] cursor-pointer"
            style={{ background: "rgba(255,255,255,.06)", border: "1px solid rgba(255,255,255,.1)", color: "var(--tx3)" }}
          >
            <kbd style={{ fontFamily: "var(--fm)" }}>⌘K</kbd>
          </button>

          {/* PDF */}
          <button
            onClick={downloadReport}
            title="Export PDF"
            className="flex items-center gap-1 text-[9px] font-mono px-3 py-[5px] rounded-[9px] cursor-pointer"
            style={{ background: "rgba(255,255,255,.06)", border: "1px solid rgba(255,255,255,.1)", color: "var(--tx2)" }}
          >
            ⬇ PDF
          </button>

          {/* Copilot */}
          <button
            onClick={toggleCopilot}
            className="flex items-center gap-1.5 text-[10px] font-mono rounded-[9px] cursor-pointer"
            style={{ background: "var(--acc3)", border: "1px solid rgba(232,54,106,.3)", color: "var(--acc2)", padding: "6px 14px" }}
          >
            ✦ Copilot
          </button>
        </div>
      </div>

      {/* Ticker */}
      <div style={{ height: "26px", borderBottom: "1px solid var(--bd)", background: "rgba(0,0,0,.15)", overflow: "hidden", opacity: liveMode ? 1 : 0.5, transition: "opacity .3s" }}>
        <div className="ticker-track flex items-center h-full whitespace-nowrap">
          {[...ticks, ...ticks].map((t, i) => (
            <div key={i} className="flex items-center gap-2 h-full" style={{ padding: "0 20px", fontSize: "10px", fontFamily: "var(--fm)", color: "var(--tx2)", borderRight: "1px solid var(--bd)" }}>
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
