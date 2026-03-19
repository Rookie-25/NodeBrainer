// "use client";
// import { useEffect, useState, useRef, useCallback } from "react";
// import { useAppStore, Tab } from "@/store/appStore";
// import { downloadReport } from "@/lib/api";
// import toast from "react-hot-toast";

// interface Command {
//   id: string;
//   label: string;
//   description: string;
//   icon: string;
//   category: string;
//   action: () => void;
//   keywords: string[];
// }

// export function CommandPalette() {
//   const {
//     commandPaletteOpen, closeCommandPalette,
//     setActiveTab, clearFilters, filters, setFilter,
//     toggleCopilot, setCopilotMode, toggleWidgetEditMode, openKpiModal,
//   } = useAppStore();

//   const [query, setQuery] = useState("");
//   const [selected, setSelected] = useState(0);
//   const inputRef = useRef<HTMLInputElement>(null);

//   // ── All Commands ─────────────────────────────────────────────────────────
//   const COMMANDS: Command[] = [
//     // Navigation
//     { id: "nav-exec",     label: "Executive Summary",    description: "Go to executive dashboard",  icon: "◈", category: "Navigate", action: () => { setActiveTab("executive"); closeCommandPalette(); }, keywords: ["executive", "summary", "home"] },
//     { id: "nav-trends",   label: "Usage & Trends",       description: "Monthly trend analysis",     icon: "▲", category: "Navigate", action: () => { setActiveTab("trends"); closeCommandPalette(); }, keywords: ["trends", "monthly", "usage"] },
//     { id: "nav-channels", label: "Channel / User",       description: "Per-channel analytics",      icon: "◎", category: "Navigate", action: () => { setActiveTab("channels"); closeCommandPalette(); }, keywords: ["channels", "users", "team"] },
//     { id: "nav-funnel",   label: "Publishing Funnel",    description: "PCR, ITPE, output types",    icon: "⬦", category: "Navigate", action: () => { setActiveTab("funnel"); closeCommandPalette(); }, keywords: ["funnel", "publishing", "pcr"] },
//     { id: "nav-explore",  label: "Video Explorer",       description: "Browse individual videos",   icon: "⊞", category: "Navigate", action: () => { setActiveTab("explorer"); closeCommandPalette(); }, keywords: ["video", "explorer", "browse"] },
//     { id: "nav-health",   label: "Media Health",         description: "Health score & alerts",      icon: "♡", category: "Navigate", action: () => { setActiveTab("health"); closeCommandPalette(); }, keywords: ["health", "anomaly", "alerts"] },
//     { id: "nav-intel",    label: "Content Intelligence", description: "AI-driven insights",         icon: "✦", category: "Navigate", action: () => { setActiveTab("intel"); closeCommandPalette(); }, keywords: ["intel", "intelligence", "insights"] },
//     { id: "nav-kg",       label: "Knowledge Graph",      description: "Interactive 3D node graph",  icon: "⬡", category: "Navigate", action: () => { setActiveTab("knowledge"); closeCommandPalette(); }, keywords: ["knowledge", "graph", "3d"] },

//     // Filters
//     { id: "filter-a", label: "Filter: Channel A", description: "Cross-filter entire dashboard to Channel A", icon: "⊛", category: "Filter", action: () => { setFilter("channel", "A"); closeCommandPalette(); toast.success("Filtered to Channel A"); }, keywords: ["filter", "channel a"] },
//     { id: "filter-d", label: "Filter: Channel D", description: "Cross-filter to Channel D (best PCR)", icon: "⊛", category: "Filter", action: () => { setFilter("channel", "D"); closeCommandPalette(); toast.success("Filtered to Channel D"); }, keywords: ["filter", "channel d"] },
//     { id: "filter-published", label: "Filter: Published only", description: "Show only published videos", icon: "✓", category: "Filter", action: () => { setFilter("status", "Yes"); setActiveTab("explorer"); closeCommandPalette(); }, keywords: ["filter", "published"] },
//     { id: "filter-unpublished", label: "Filter: Unpublished", description: "Show unpublished gap", icon: "⚠", category: "Filter", action: () => { setFilter("status", "No"); setActiveTab("explorer"); closeCommandPalette(); }, keywords: ["filter", "unpublished", "gap"] },
//     { id: "filter-clear", label: "Clear all filters", description: "Reset all cross-filters", icon: "✕", category: "Filter", action: () => { clearFilters(); closeCommandPalette(); toast.success("Filters cleared"); }, keywords: ["clear", "reset", "filters"] },

//     // KPI Definitions
//     { id: "kpi-pcr",  label: "Explain PCR",  description: "Publish Conversion Rate definition",   icon: "i", category: "KPI Info", action: () => { openKpiModal("pcr"); closeCommandPalette(); }, keywords: ["pcr", "publish", "conversion"] },
//     { id: "kpi-car",  label: "Explain CAR",  description: "Content Amplification Ratio",          icon: "i", category: "KPI Info", action: () => { openKpiModal("car"); closeCommandPalette(); }, keywords: ["car", "amplification", "ratio"] },
//     { id: "kpi-pyr",  label: "Explain PYR",  description: "Processing Yield Rate",                icon: "i", category: "KPI Info", action: () => { openKpiModal("pyr"); closeCommandPalette(); }, keywords: ["pyr", "yield", "processing"] },
//     { id: "kpi-upi",  label: "Explain UPI",  description: "User Productivity Index",              icon: "i", category: "KPI Info", action: () => { openKpiModal("upi"); closeCommandPalette(); }, keywords: ["upi", "user", "productivity"] },

//     // Actions
//     { id: "copilot-open",   label: "Open AI Copilot",        description: "Open the AI analytics assistant",     icon: "✦", category: "Actions", action: () => { toggleCopilot(); closeCommandPalette(); }, keywords: ["copilot", "ai", "chat", "assistant"] },
//     { id: "copilot-web",    label: "Copilot: Web Search",    description: "Switch to web search mode",           icon: "🌐", category: "Actions", action: () => { setCopilotMode("web"); toggleCopilot(); closeCommandPalette(); }, keywords: ["web", "search", "internet"] },
//     { id: "copilot-quality",label: "Copilot: Data Quality",  description: "Ask about data quality & anomalies",  icon: "⚠", category: "Actions", action: () => { setCopilotMode("quality"); toggleCopilot(); closeCommandPalette(); }, keywords: ["quality", "anomaly", "data"] },
//     { id: "export-pdf",     label: "Export PDF Report",      description: "Download executive summary PDF",      icon: "⬇", category: "Actions", action: () => { downloadReport(); closeCommandPalette(); }, keywords: ["export", "pdf", "report", "download"] },
//     { id: "widget-edit",    label: "Toggle Widget Edit Mode",description: "Drag & resize dashboard widgets",     icon: "⊟", category: "Actions", action: () => { toggleWidgetEditMode(); closeCommandPalette(); toast.success("Widget edit mode toggled"); }, keywords: ["widget", "edit", "drag", "resize"] },
//     { id: "anomalies",      label: "View Anomalies",         description: "Jump to ML anomaly detection",        icon: "🔴", category: "Actions", action: () => { setActiveTab("health"); closeCommandPalette(); }, keywords: ["anomaly", "anomalies", "alert", "ml"] },
//   ];

//   const filtered = query.trim()
//     ? COMMANDS.filter(c =>
//         c.label.toLowerCase().includes(query.toLowerCase()) ||
//         c.description.toLowerCase().includes(query.toLowerCase()) ||
//         c.keywords.some(k => k.includes(query.toLowerCase()))
//       )
//     : COMMANDS;

//   const grouped = filtered.reduce<Record<string, Command[]>>((acc, cmd) => {
//     if (!acc[cmd.category]) acc[cmd.category] = [];
//     acc[cmd.category].push(cmd);
//     return acc;
//   }, {});

//   const flat = filtered;

//   // Reset selection when query changes
//   useEffect(() => { setSelected(0); }, [query]);

//   // Focus input when opened
//   useEffect(() => {
//     if (commandPaletteOpen) {
//       setQuery("");
//       setTimeout(() => inputRef.current?.focus(), 50);
//     }
//   }, [commandPaletteOpen]);

//   // Keyboard navigation
//   useEffect(() => {
//     const handler = (e: KeyboardEvent) => {
//       if (!commandPaletteOpen) return;
//       if (e.key === "Escape") { closeCommandPalette(); return; }
//       if (e.key === "ArrowDown") { e.preventDefault(); setSelected(s => Math.min(s + 1, flat.length - 1)); }
//       if (e.key === "ArrowUp")   { e.preventDefault(); setSelected(s => Math.max(s - 1, 0)); }
//       if (e.key === "Enter" && flat[selected]) { flat[selected].action(); }
//     };
//     window.addEventListener("keydown", handler);
//     return () => window.removeEventListener("keydown", handler);
//   }, [commandPaletteOpen, flat, selected, closeCommandPalette]);

//   if (!commandPaletteOpen) return null;

//   const activeFilters = Object.entries(filters).filter(([, v]) => v);

//   return (
//     <div
//       className="fixed inset-0 z-[600] flex items-start justify-center pt-[15vh]"
//       style={{ background: "rgba(0,0,0,.6)", backdropFilter: "blur(6px)" }}
//       onClick={(e) => { if (e.target === e.currentTarget) closeCommandPalette(); }}
//     >
//       <div
//         className="w-full max-w-[580px] rounded-[20px] overflow-hidden shadow-2xl"
//         style={{
//           background: "rgba(4,8,18,.97)",
//           border: "1px solid rgba(255,255,255,.12)",
//           boxShadow: "0 40px 80px rgba(0,0,0,.6), 0 0 0 1px rgba(232,54,106,.2)",
//           animation: "panelIn .22s cubic-bezier(0.16,1,0.3,1)",
//         }}
//       >
//         {/* Search input */}
//         <div
//           className="flex items-center gap-3 px-4 py-3"
//           style={{ borderBottom: "1px solid rgba(255,255,255,.08)" }}
//         >
//           <span style={{ color: "rgba(120,165,255,.5)", fontSize: "16px" }}>⌘</span>
//           <input
//             ref={inputRef}
//             value={query}
//             onChange={e => setQuery(e.target.value)}
//             placeholder="Type a command or search…"
//             className="flex-1 bg-transparent outline-none text-[13px]"
//             style={{ color: "var(--tx)", fontFamily: "var(--fh)" }}
//           />
//           <kbd
//             className="text-[9px] font-mono px-2 py-[2px] rounded"
//             style={{ background: "rgba(255,255,255,.08)", color: "rgba(120,165,255,.5)", border: "1px solid rgba(255,255,255,.08)" }}
//           >
//             ESC
//           </kbd>
//         </div>

//         {/* Active filters banner */}
//         {activeFilters.length > 0 && (
//           <div
//             className="flex items-center gap-2 px-4 py-2 text-[9px] font-mono flex-wrap"
//             style={{ background: "rgba(232,54,106,.08)", borderBottom: "1px solid rgba(232,54,106,.15)" }}
//           >
//             <span style={{ color: "rgba(255,107,157,.6)" }}>Active filters:</span>
//             {activeFilters.map(([k, v]) => (
//               <span
//                 key={k}
//                 className="px-2 py-[1px] rounded-full"
//                 style={{ background: "rgba(232,54,106,.2)", color: "var(--acc2)" }}
//               >
//                 {k}: {v}
//               </span>
//             ))}
//           </div>
//         )}

//         {/* Results */}
//         <div style={{ maxHeight: "380px", overflowY: "auto" }}>
//           {Object.entries(grouped).map(([category, cmds]) => (
//             <div key={category}>
//               <div
//                 className="px-4 py-2 text-[8px] font-mono uppercase tracking-widest"
//                 style={{ color: "rgba(120,165,255,.35)" }}
//               >
//                 {category}
//               </div>
//               {cmds.map((cmd) => {
//                 const globalIdx = flat.indexOf(cmd);
//                 const isSelected = globalIdx === selected;
//                 return (
//                   <div
//                     key={cmd.id}
//                     onClick={cmd.action}
//                     className="flex items-center gap-3 px-4 py-[10px] cursor-pointer transition-all"
//                     style={{
//                       background: isSelected ? "rgba(59,130,246,.12)" : "transparent",
//                       borderLeft: isSelected ? "2px solid #3b82f6" : "2px solid transparent",
//                     }}
//                     onMouseEnter={() => setSelected(globalIdx)}
//                   >
//                     <span
//                       className="w-7 h-7 rounded-lg flex items-center justify-center text-[13px] flex-shrink-0"
//                       style={{ background: isSelected ? "rgba(59,130,246,.2)" : "rgba(255,255,255,.06)" }}
//                     >
//                       {cmd.icon}
//                     </span>
//                     <div className="flex-1 min-w-0">
//                       <div className="text-[12px] font-medium" style={{ color: "var(--tx)" }}>{cmd.label}</div>
//                       <div className="text-[10px] truncate" style={{ color: "rgba(120,165,255,.45)" }}>{cmd.description}</div>
//                     </div>
//                     {isSelected && (
//                       <kbd
//                         className="text-[8px] font-mono px-2 py-[1px] rounded flex-shrink-0"
//                         style={{ background: "rgba(59,130,246,.2)", color: "#93c5fd", border: "1px solid rgba(59,130,246,.3)" }}
//                       >
//                         ↵
//                       </kbd>
//                     )}
//                   </div>
//                 );
//               })}
//             </div>
//           ))}
//           {filtered.length === 0 && (
//             <div className="px-4 py-8 text-center text-[12px]" style={{ color: "rgba(120,165,255,.35)" }}>
//               No commands matching "{query}"
//             </div>
//           )}
//         </div>

//         {/* Footer */}
//         <div
//           className="flex items-center gap-4 px-4 py-2 text-[9px] font-mono"
//           style={{ borderTop: "1px solid rgba(255,255,255,.06)", color: "rgba(120,165,255,.35)" }}
//         >
//           <span>↑↓ navigate</span>
//           <span>↵ select</span>
//           <span>esc close</span>
//           <span className="ml-auto">{filtered.length} commands</span>
//         </div>
//       </div>
//     </div>
//   );
// }

"use client";
import { useEffect, useState, useRef } from "react";
import { useAppStore, Tab, CopilotMode } from "@/store/appStore";
import { downloadReport } from "@/lib/api";
import toast from "react-hot-toast";

interface Command {
  id: string;
  label: string;
  description?: string;
  icon: string;
  group: string;
  shortcut?: string;
  action: () => void;
  keywords: string[];
}

// ── Highlight matched text ─────────────────────────────────────────────────
function Highlight({ text, query }: { text: string; query: string }) {
  if (!query) return <>{text}</>;
  const idx = text.toLowerCase().indexOf(query.toLowerCase());
  if (idx === -1) return <>{text}</>;
  return (
    <>
      {text.slice(0, idx)}
      <mark style={{ background: "rgba(232,54,106,.35)", color: "var(--acc2)", borderRadius: "2px", padding: "0 1px" }}>
        {text.slice(idx, idx + query.length)}
      </mark>
      {text.slice(idx + query.length)}
    </>
  );
}

export function CommandPalette() {
  const {
    commandPaletteOpen, closeCommandPalette,
    setActiveTab, setFilter, clearFilters, filters,
    toggleCopilot, setCopilotMode,
    toggleWidgetEditMode, toggleWidgetPalette,
    toggleLiveMode, liveMode,
    toggleNotificationsMute, notificationsMuted,
    clearNotifications,
    openKpiModal,
    toggleTheme,
  } = useAppStore();

  const [query, setQuery]     = useState("");
  const [selected, setSelected] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef  = useRef<HTMLDivElement>(null);

  const NAV: [string, Tab][] = [
    ["Executive Summary", "executive"],
    ["Usage & Trends",    "trends"],
    ["Channel / User",    "channels"],
    ["Publishing Funnel", "funnel"],
    ["Video Explorer",    "explorer"],
    ["Media Health",      "health"],
    ["Content Intelligence","intel"],
    ["Knowledge Graph",   "knowledge"],
  ];

  const COMMANDS: Command[] = [
    // Navigate
    ...NAV.map(([label, tab]) => ({
      id: `nav-${tab}`,
      label,
      description: `Go to ${label}`,
      icon: "→",
      group: "Navigate",
      action: () => { setActiveTab(tab); closeCommandPalette(); },
      keywords: [label.toLowerCase(), tab],
    })),

    // Filter
    { id: "f-ch-a",    label: "Filter: Channel A", description: "Cross-filter dashboard to Channel A", icon: "⊛", group: "Filter", action: () => { setFilter("channel","A"); closeCommandPalette(); toast.success("Filtered to Channel A"); }, keywords: ["filter","channel","a"] },
    { id: "f-ch-d",    label: "Filter: Channel D", description: "Best PCR — 2.24%", icon: "⊛", group: "Filter", action: () => { setFilter("channel","D"); closeCommandPalette(); toast.success("Filtered to Channel D"); }, keywords: ["filter","channel","d"] },
    { id: "f-pub",     label: "Filter: Published only", description: "Show only published videos", icon: "✓", group: "Filter", action: () => { setFilter("status","Yes"); setActiveTab("explorer"); closeCommandPalette(); }, keywords: ["filter","published","yes"] },
    { id: "f-unpub",   label: "Filter: Unpublished", description: "Explore the 99.3% gap", icon: "⚠", group: "Filter", action: () => { setFilter("status","No"); setActiveTab("explorer"); closeCommandPalette(); }, keywords: ["filter","unpublished","no","gap"] },
    { id: "f-discuss", label: "Filter: Discussion Show", description: "Highest PCR input type (3.80%)", icon: "◈", group: "Filter", action: () => { setFilter("inputType","discussion-show"); closeCommandPalette(); }, keywords: ["filter","discussion","show"] },
    { id: "f-clear",   label: "Clear all filters", description: "Reset all cross-filters", icon: "✕", group: "Filter", shortcut: "⌘⌫", action: () => { clearFilters(); closeCommandPalette(); toast.success("All filters cleared"); }, keywords: ["clear","reset","filters","remove"] },

    // KPI Info
    { id: "kpi-pcr",  label: "Explain PCR",  description: "Publish Conversion Rate definition", icon: "i", group: "KPI Info", action: () => { openKpiModal("pcr");  closeCommandPalette(); }, keywords: ["pcr","publish","conversion","rate","explain","what","is"] },
    { id: "kpi-car",  label: "Explain CAR",  description: "Content Amplification Ratio",        icon: "i", group: "KPI Info", action: () => { openKpiModal("car");  closeCommandPalette(); }, keywords: ["car","amplification","ratio","explain"] },
    { id: "kpi-pyr",  label: "Explain PYR",  description: "Processing Yield Rate",               icon: "i", group: "KPI Info", action: () => { openKpiModal("pyr");  closeCommandPalette(); }, keywords: ["pyr","yield","processing","explain"] },
    { id: "kpi-upi",  label: "Explain UPI",  description: "User Productivity Index",             icon: "i", group: "KPI Info", action: () => { openKpiModal("upi");  closeCommandPalette(); }, keywords: ["upi","user","productivity","explain"] },
    { id: "kpi-itpe", label: "Explain ITPE", description: "Input Type Publish Efficiency",       icon: "i", group: "KPI Info", action: () => { openKpiModal("itpe"); closeCommandPalette(); }, keywords: ["itpe","input","type","efficiency","explain"] },
    { id: "kpi-dcs",  label: "Explain DCS",  description: "Data Completeness Score",             icon: "i", group: "KPI Info", action: () => { openKpiModal("dcs");  closeCommandPalette(); }, keywords: ["dcs","data","completeness","score","explain"] },

    // Copilot
    { id: "cop-open",    label: "Open AI Copilot",         description: "Open the analytics assistant",   icon: "✦", group: "Copilot", action: () => { toggleCopilot(); closeCommandPalette(); }, keywords: ["copilot","ai","chat","assistant","open"] },
    { id: "cop-analyt",  label: "Copilot: Analytics mode", description: "Text-to-SQL on live data",       icon: "⊕", group: "Copilot", action: () => { setCopilotMode("analytics" as CopilotMode); toggleCopilot(); closeCommandPalette(); }, keywords: ["copilot","analytics","sql","data"] },
    { id: "cop-def",     label: "Copilot: Definitions",    description: "Ask about any KPI",              icon: "◈", group: "Copilot", action: () => { setCopilotMode("definitions" as CopilotMode); toggleCopilot(); closeCommandPalette(); }, keywords: ["copilot","definitions","kpi","explain"] },
    { id: "cop-qual",    label: "Copilot: Data Quality",   description: "ML anomalies & ETL issues",      icon: "⚠", group: "Copilot", action: () => { setCopilotMode("quality" as CopilotMode); toggleCopilot(); closeCommandPalette(); }, keywords: ["copilot","quality","anomaly","ml","etl"] },
    { id: "cop-web",     label: "Copilot: Web Search",     description: "Real-time web context (Tavily)", icon: "🌐", group: "Copilot", action: () => { setCopilotMode("web" as CopilotMode); toggleCopilot(); closeCommandPalette(); }, keywords: ["copilot","web","search","internet","tavily"] },

    // Actions
    { id: "act-pdf",     label: "Export PDF Report",       description: "Download executive summary PDF", icon: "⬇", group: "Actions", action: () => { downloadReport(); closeCommandPalette(); }, keywords: ["export","pdf","report","download","print"] },
    { id: "act-widgets", label: "Open Widget Palette",     description: "Add or remove dashboard widgets",icon: "⊞", group: "Actions", action: () => { toggleWidgetPalette(); closeCommandPalette(); }, keywords: ["widget","palette","add","remove","layout"] },
    { id: "act-edit",    label: "Toggle Widget Edit Mode", description: "Drag & resize dashboard widgets",icon: "✛", group: "Actions", action: () => { toggleWidgetEditMode(); closeCommandPalette(); toast.success("Widget edit mode toggled"); }, keywords: ["edit","widget","drag","resize","move","layout"] },
    { id: "act-live",    label: liveMode ? "Pause Live Feed" : "Resume Live Feed", description: liveMode ? "Stop receiving real-time updates" : "Start receiving live data", icon: "●", group: "Actions", action: () => { toggleLiveMode(); closeCommandPalette(); }, keywords: ["live","pause","resume","realtime","feed"] },
    { id: "act-mute",    label: notificationsMuted ? "Unmute Notifications" : "Mute Notifications", description: "Toggle alert toasts", icon: notificationsMuted ? "🔔" : "🔕", group: "Actions", action: () => { toggleNotificationsMute(); closeCommandPalette(); }, keywords: ["mute","unmute","notification","alert","bell","silence"] },
    { id: "act-clear",   label: "Clear All Notifications", description: "Remove all alerts from panel",   icon: "🗑", group: "Actions", action: () => { clearNotifications(); closeCommandPalette(); toast.success("Notifications cleared"); }, keywords: ["clear","notifications","alerts","remove"] },
    { id: "act-theme",   label: "Toggle Theme",            description: "Switch dark / light mode",       icon: "◐", group: "Actions", shortcut: "⌘T", action: () => { toggleTheme(); closeCommandPalette(); }, keywords: ["theme","dark","light","mode","toggle"] },
    { id: "act-anomaly", label: "View Anomalies",          description: "Jump to Media Health & ML alerts",icon:"🔴", group: "Actions", action: () => { setActiveTab("health"); closeCommandPalette(); }, keywords: ["anomaly","anomalies","alert","ml","health"] },
  ];

  const filtered = query.trim()
    ? COMMANDS.filter(c =>
        c.label.toLowerCase().includes(query.toLowerCase()) ||
        (c.description || "").toLowerCase().includes(query.toLowerCase()) ||
        c.keywords.some(k => k.includes(query.toLowerCase()))
      )
    : COMMANDS;

  const groups = filtered.reduce<Record<string, Command[]>>((acc, c) => {
    if (!acc[c.group]) acc[c.group] = [];
    acc[c.group].push(c);
    return acc;
  }, {});

  // Scroll selected item into view
  useEffect(() => {
    const el = listRef.current?.querySelector(`[data-idx="${selected}"]`);
    el?.scrollIntoView({ block: "nearest" });
  }, [selected]);

  useEffect(() => { setSelected(0); }, [query]);

  useEffect(() => {
    if (commandPaletteOpen) {
      setQuery("");
      setSelected(0);
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [commandPaletteOpen]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (!commandPaletteOpen) return;
      if (e.key === "Escape")     { closeCommandPalette(); return; }
      if (e.key === "ArrowDown")  { e.preventDefault(); setSelected(s => Math.min(s + 1, filtered.length - 1)); }
      if (e.key === "ArrowUp")    { e.preventDefault(); setSelected(s => Math.max(s - 1, 0)); }
      if (e.key === "Enter" && filtered[selected]) { filtered[selected].action(); }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [commandPaletteOpen, filtered, selected, closeCommandPalette]);

  if (!commandPaletteOpen) return null;

  const activeFilters = Object.entries(filters).filter(([, v]) => v);

  return (
    <div
      className="fixed inset-0 z-[600] flex flex-col items-center"
      style={{ background: "rgba(0,0,0,.55)", backdropFilter: "blur(4px)", paddingTop: "12vh" }}
      onClick={e => { if (e.target === e.currentTarget) closeCommandPalette(); }}
    >
      <div
        className="w-full flex flex-col overflow-hidden"
        style={{
          maxWidth: "640px",
          background: "rgba(4,8,18,.97)",
          border: "1px solid rgba(255,255,255,.12)",
          borderRadius: "14px",
          boxShadow: "0 40px 80px rgba(0,0,0,.7), 0 0 0 1px rgba(232,54,106,.1)",
          animation: "panelIn .18s cubic-bezier(0.16,1,0.3,1)",
          maxHeight: "70vh",
        }}
      >
        {/* ── Search input — VS Code style ───────────────────────────────── */}
        <div
          className="flex items-center gap-3 px-4"
          style={{
            borderBottom: "1px solid rgba(255,255,255,.08)",
            flexShrink: 0,
          }}
        >
          <span style={{ color: "rgba(120,165,255,.5)", fontSize: "16px", flexShrink: 0 }}>⌘</span>
          <input
            ref={inputRef}
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Type a command, search actions, or filter…"
            className="flex-1 bg-transparent outline-none py-4 text-[13px]"
            style={{ color: "var(--tx)", fontFamily: "var(--fh)", caretColor: "var(--acc)" }}
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="text-[11px] flex-shrink-0 w-5 h-5 rounded flex items-center justify-center"
              style={{ background: "rgba(255,255,255,.08)", color: "var(--tx3)" }}
            >
              ✕
            </button>
          )}
          <kbd className="text-[9px] font-mono px-2 py-[3px] rounded flex-shrink-0" style={{ background: "rgba(255,255,255,.07)", color: "rgba(120,165,255,.5)", border: "1px solid rgba(255,255,255,.08)" }}>
            ESC
          </kbd>
        </div>

        {/* Active filter context bar */}
        {activeFilters.length > 0 && (
          <div
            className="flex items-center gap-2 px-4 py-2 text-[9px] font-mono flex-wrap flex-shrink-0"
            style={{ background: "rgba(232,54,106,.07)", borderBottom: "1px solid rgba(232,54,106,.12)" }}
          >
            <span style={{ color: "rgba(255,107,157,.5)" }}>Active filters:</span>
            {activeFilters.map(([k, v]) => (
              <span key={k} className="px-2 py-[1px] rounded-full" style={{ background: "rgba(232,54,106,.18)", color: "var(--acc2)" }}>
                {k}: {v}
              </span>
            ))}
          </div>
        )}

        {/* ── Results ──────────────────────────────────────────────────────── */}
        <div ref={listRef} style={{ overflowY: "auto", flex: 1 }}>
          {filtered.length === 0 ? (
            <div className="py-12 text-center text-[12px]" style={{ color: "rgba(120,165,255,.3)" }}>
              No commands match "{query}"
            </div>
          ) : (
            Object.entries(groups).map(([group, cmds]) => (
              <div key={group}>
                <div
                  className="px-4 py-2 text-[9px] font-mono uppercase tracking-widest sticky top-0"
                  style={{ color: "rgba(120,165,255,.35)", background: "rgba(4,8,18,.9)", zIndex: 1 }}
                >
                  {group}
                </div>
                {cmds.map(cmd => {
                  const globalIdx = filtered.indexOf(cmd);
                  const isSelected = globalIdx === selected;
                  return (
                    <div
                      key={cmd.id}
                      data-idx={globalIdx}
                      onClick={cmd.action}
                      onMouseEnter={() => setSelected(globalIdx)}
                      className="flex items-center gap-3 px-4 py-[9px] cursor-pointer transition-all"
                      style={{
                        background: isSelected ? "rgba(59,130,246,.1)" : "transparent",
                        borderLeft: isSelected ? "2px solid rgba(59,130,246,.7)" : "2px solid transparent",
                      }}
                    >
                      {/* Icon */}
                      <span
                        className="w-7 h-7 rounded-lg flex items-center justify-center text-[13px] flex-shrink-0"
                        style={{ background: isSelected ? "rgba(59,130,246,.2)" : "rgba(255,255,255,.05)" }}
                      >
                        {cmd.icon}
                      </span>

                      {/* Label + description */}
                      <div className="flex-1 min-w-0">
                        <div className="text-[12px] font-medium" style={{ color: isSelected ? "var(--tx)" : "var(--tx)" }}>
                          <Highlight text={cmd.label} query={query} />
                        </div>
                        {cmd.description && (
                          <div className="text-[10px] truncate mt-[1px]" style={{ color: "rgba(120,165,255,.4)" }}>
                            <Highlight text={cmd.description} query={query} />
                          </div>
                        )}
                      </div>

                      {/* Shortcut badge */}
                      {cmd.shortcut && (
                        <kbd className="text-[8px] font-mono px-2 py-[2px] rounded flex-shrink-0" style={{ background: "rgba(255,255,255,.06)", color: "var(--tx3)", border: "1px solid rgba(255,255,255,.08)" }}>
                          {cmd.shortcut}
                        </kbd>
                      )}

                      {/* Enter hint when selected */}
                      {isSelected && (
                        <kbd className="text-[8px] font-mono px-2 py-[2px] rounded flex-shrink-0" style={{ background: "rgba(59,130,246,.2)", color: "#93c5fd", border: "1px solid rgba(59,130,246,.3)" }}>
                          ↵
                        </kbd>
                      )}
                    </div>
                  );
                })}
              </div>
            ))
          )}
        </div>

        {/* ── Footer ───────────────────────────────────────────────────────── */}
        <div
          className="flex items-center gap-4 px-4 py-2 text-[9px] font-mono flex-shrink-0"
          style={{ borderTop: "1px solid rgba(255,255,255,.06)", color: "rgba(120,165,255,.3)" }}
        >
          <span>↑↓ navigate</span>
          <span>↵ run</span>
          <span>ESC close</span>
          <span className="ml-auto">{filtered.length} of {COMMANDS.length} commands</span>
        </div>
      </div>
    </div>
  );
}
