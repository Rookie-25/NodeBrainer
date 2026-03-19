// // "use client";
// // import { useAppStore, Tab } from "@/store/appStore";

// // interface NavItem {
// //   id: Tab;
// //   icon: string;
// //   label: string;
// //   badge?: string;
// // }

// // const NAV_ITEMS: NavItem[] = [
// //   { id: "executive", icon: "◈", label: "Executive Summary" },
// //   { id: "trends", icon: "▲", label: "Usage & Trends" },
// //   { id: "channels", icon: "◎", label: "Channel / User" },
// //   { id: "funnel", icon: "⬦", label: "Publishing Funnel" },
// //   { id: "explorer", icon: "⊞", label: "Video Explorer" },
// //   { id: "health", icon: "♡", label: "Media Health", badge: "3" },
// //   { id: "intel", icon: "✦", label: "Content Intel" },
// //   { id: "knowledge", icon: "⬡", label: "Knowledge Graph" },
// // ];

// // export function Sidebar() {
// //   const { activeTab, setActiveTab, sidebarCollapsed, toggleSidebar, toggleCopilot, toggleTheme, theme } = useAppStore();

// //   return (
// //     <aside
// //       style={{
// //         width: sidebarCollapsed ? "60px" : "228px",
// //         minWidth: sidebarCollapsed ? "60px" : "228px",
// //         background: "var(--sbar)",
// //         backdropFilter: "blur(44px) saturate(180%)",
// //         borderRight: "1px solid var(--bd)",
// //         display: "flex",
// //         flexDirection: "column",
// //         zIndex: 20,
// //         overflow: "hidden",
// //         transition: "width .38s cubic-bezier(0.16,1,0.3,1), min-width .38s cubic-bezier(0.16,1,0.3,1)",
// //         position: "relative",
// //       }}
// //     >
// //       {/* Ambient glow */}
// //       <div
// //         className="absolute pointer-events-none"
// //         style={{
// //           bottom: "-80px", right: "-80px", width: "220px", height: "220px",
// //           background: "radial-gradient(circle,rgba(232,54,106,.09) 0%,transparent 70%)",
// //         }}
// //       />

// //       {/* Brand */}
// //       <div
// //         onClick={toggleSidebar}
// //         className="flex items-center gap-3 cursor-pointer flex-shrink-0"
// //         style={{ padding: "18px 15px", borderBottom: "1px solid var(--bd)" }}
// //       >
// //         <div
// //           className="brand-logo relative flex-shrink-0 flex items-center justify-center font-extrabold text-white overflow-hidden"
// //           style={{
// //             width: "38px", height: "38px", borderRadius: "11px",
// //             background: "linear-gradient(135deg,var(--acc),#ff3060,var(--acc2))",
// //             fontSize: "17px", fontWeight: 800,
// //             boxShadow: "0 4px 18px rgba(232,54,106,.45),inset 0 1px 0 rgba(255,255,255,.2)",
// //           }}
// //         >
// //           F
// //         </div>
// //         {!sidebarCollapsed && (
// //           <div className="overflow-hidden">
// //             <div className="text-[13px] font-bold whitespace-nowrap" style={{ color: "var(--tx)", letterSpacing: "-.3px" }}>
// //               Frammer AI
// //             </div>
// //             <div className="text-[8px] font-mono uppercase tracking-[.15em] mt-[1px] whitespace-nowrap" style={{ color: "var(--tx3)" }}>
// //               Intelligence Dashboard
// //             </div>
// //           </div>
// //         )}
// //       </div>

// //       {/* Nav */}
// //       <nav className="flex-1 overflow-y-auto" style={{ padding: "7px 9px" }}>
// //         {!sidebarCollapsed && (
// //           <div className="text-[8px] font-mono uppercase tracking-[.16em] px-[7px] py-[7px] pb-1" style={{ color: "var(--tx3)" }}>
// //             Navigation
// //           </div>
// //         )}
// //         {NAV_ITEMS.map((item) => {
// //           const isActive = activeTab === item.id;
// //           return (
// //             <div
// //               key={item.id}
// //               onClick={() => setActiveTab(item.id)}
// //               className="relative flex items-center gap-[9px] rounded-[11px] mb-[2px] cursor-pointer font-medium overflow-hidden whitespace-nowrap transition-all"
// //               style={{
// //                 padding: sidebarCollapsed ? "9px 0" : "9px 10px",
// //                 justifyContent: sidebarCollapsed ? "center" : "flex-start",
// //                 fontSize: "12px",
// //                 color: isActive ? "var(--tx)" : "var(--tx2)",
// //                 background: isActive ? "var(--acc3)" : "transparent",
// //                 border: isActive ? "1px solid rgba(232,54,106,.17)" : "1px solid transparent",
// //               }}
// //               onMouseEnter={e => !isActive && ((e.currentTarget as HTMLElement).style.background = "var(--sf2)")}
// //               onMouseLeave={e => !isActive && ((e.currentTarget as HTMLElement).style.background = "transparent")}
// //             >
// //               {isActive && (
// //                 <div
// //                   className="absolute left-0"
// //                   style={{
// //                     top: "18%", bottom: "18%", width: "3px",
// //                     background: "var(--acc)", borderRadius: "0 3px 3px 0",
// //                     boxShadow: "0 0 9px var(--acc)",
// //                   }}
// //                 />
// //               )}
// //               <span style={{ fontSize: "14px", width: "20px", textAlign: "center" }}>{item.icon}</span>
// //               {!sidebarCollapsed && (
// //                 <>
// //                   <span>{item.label}</span>
// //                   {item.badge && (
// //                     <span
// //                       className="ml-auto font-mono text-[8px] font-bold px-[5px] py-[1px] rounded-full"
// //                       style={{ background: "var(--acc)", color: "#fff", boxShadow: "0 0 8px rgba(232,54,106,.5)" }}
// //                     >
// //                       {item.badge}
// //                     </span>
// //                   )}
// //                 </>
// //               )}
// //             </div>
// //           );
// //         })}
// //       </nav>

// //       {/* Footer buttons */}
// //       <div style={{ padding: "14px 12px", borderTop: "1px solid var(--bd)" }}>
// //         {!sidebarCollapsed && (
// //           <div className="flex gap-2 mb-3">
// //             <button
// //               onClick={toggleTheme}
// //               className="flex-1 flex items-center justify-center gap-1 text-[9px] font-mono rounded-[9px] py-[7px] cursor-pointer transition-all"
// //               style={{ background: "var(--sf)", border: "1px solid var(--bd)", color: "var(--tx2)" }}
// //             >
// //               {theme === "dark" ? "☀" : "🌙"} {theme === "dark" ? "Light" : "Dark"}
// //             </button>
// //             <button
// //               onClick={toggleCopilot}
// //               className="flex-1 flex items-center justify-center gap-1 text-[9px] font-mono rounded-[9px] py-[7px] cursor-pointer transition-all"
// //               style={{ background: "var(--acc3)", border: "1px solid rgba(232,54,106,.25)", color: "var(--acc2)" }}
// //             >
// //               ✦ Copilot
// //             </button>
// //           </div>
// //         )}
// //         {!sidebarCollapsed && (
// //           <div className="text-[8px] font-mono leading-loose" style={{ color: "var(--tx3)" }}>
// //             <div>Client 1 · Mar 2025–Feb 2026</div>
// //             <div>14,918 videos · 18 channels</div>
// //           </div>
// //         )}
// //       </div>
// //     </aside>
// //   );
// // }

// "use client";
// import { useAppStore, Tab } from "@/store/appStore";
// import { downloadReport } from "@/lib/api";

// interface NavItem { id: Tab; icon: string; label: string; badge?: string; }

// const NAV_ITEMS: NavItem[] = [
//   { id: "executive", icon: "◈", label: "Executive Summary" },
//   { id: "trends",    icon: "▲", label: "Usage & Trends" },
//   { id: "channels",  icon: "◎", label: "Channel / User" },
//   { id: "funnel",    icon: "⬦", label: "Publishing Funnel" },
//   { id: "explorer",  icon: "⊞", label: "Video Explorer" },
//   { id: "health",    icon: "♡", label: "Media Health", badge: "!" },
//   { id: "intel",     icon: "✦", label: "Content Intel" },
//   { id: "knowledge", icon: "⬡", label: "Knowledge Graph" },
// ];

// export function Sidebar() {
//   const {
//     activeTab, setActiveTab,
//     sidebarCollapsed, toggleSidebar,
//     toggleCopilot, toggleTheme, theme,
//     toggleWidgetEditMode, widgetEditMode,
//     openCommandPalette, wsConnected,
//     liveAnomalies,
//     activeFilterCount, clearFilters,
//   } = useAppStore();

//   const filterCount = activeFilterCount();

//   return (
//     <aside
//       style={{
//         width: sidebarCollapsed ? "60px" : "228px",
//         minWidth: sidebarCollapsed ? "60px" : "228px",
//         background: "var(--sbar)",
//         backdropFilter: "blur(44px) saturate(180%)",
//         borderRight: "1px solid var(--bd)",
//         display: "flex",
//         flexDirection: "column",
//         zIndex: 20,
//         overflow: "hidden",
//         transition: "width .38s cubic-bezier(0.16,1,0.3,1), min-width .38s cubic-bezier(0.16,1,0.3,1)",
//         position: "relative",
//         flexShrink: 0,
//       }}
//     >
//       {/* Ambient glow */}
//       <div className="absolute pointer-events-none" style={{ bottom: "-80px", right: "-80px", width: "220px", height: "220px", background: "radial-gradient(circle,rgba(232,54,106,.09) 0%,transparent 70%)" }} />

//       {/* Brand */}
//       <div
//         onClick={toggleSidebar}
//         className="flex items-center gap-3 cursor-pointer flex-shrink-0"
//         style={{ padding: "18px 15px", borderBottom: "1px solid var(--bd)" }}
//       >
//         <div
//           className="brand-logo relative flex-shrink-0 flex items-center justify-center font-extrabold text-white overflow-hidden"
//           style={{ width: "38px", height: "38px", borderRadius: "11px", background: "linear-gradient(135deg,var(--acc),#ff3060,var(--acc2))", fontSize: "17px", fontWeight: 800, boxShadow: "0 4px 18px rgba(232,54,106,.45)" }}
//         >
//           F
//           {/* WS live dot on brand */}
//           <div
//             className="absolute bottom-[2px] right-[2px] w-[7px] h-[7px] rounded-full"
//             style={{ background: wsConnected ? "var(--green)" : "var(--tx3)", border: "1.5px solid rgba(0,0,0,.4)", animation: wsConnected ? "livePulse 2s infinite" : "none" }}
//           />
//         </div>
//         {!sidebarCollapsed && (
//           <div className="overflow-hidden">
//             <div className="text-[13px] font-bold whitespace-nowrap" style={{ color: "var(--tx)", letterSpacing: "-.3px" }}>Frammer AI</div>
//             <div className="text-[8px] font-mono uppercase tracking-[.15em] mt-[1px] whitespace-nowrap" style={{ color: "var(--tx3)" }}>Intelligence Dashboard</div>
//           </div>
//         )}
//       </div>

//       {/* Active filters indicator */}
//       {filterCount > 0 && !sidebarCollapsed && (
//         <div
//           className="mx-2 mt-2 flex items-center justify-between px-3 py-1.5 rounded-lg cursor-pointer text-[9px] font-mono"
//           style={{ background: "rgba(232,54,106,.1)", border: "1px solid rgba(232,54,106,.25)", color: "var(--acc2)" }}
//           onClick={clearFilters}
//         >
//           <span>{filterCount} filter{filterCount > 1 ? "s" : ""} active</span>
//           <span className="opacity-60">✕ clear</span>
//         </div>
//       )}

//       {/* Nav */}
//       <nav className="flex-1 overflow-y-auto" style={{ padding: "7px 9px" }}>
//         {!sidebarCollapsed && (
//           <div className="text-[8px] font-mono uppercase tracking-[.16em] px-[7px] py-[7px] pb-1" style={{ color: "var(--tx3)" }}>Navigation</div>
//         )}
//         {NAV_ITEMS.map((item) => {
//           const isActive = activeTab === item.id;
//           const isHealth = item.id === "health";
//           const badgeCount = isHealth ? liveAnomalies.length : 0;
//           return (
//             <div
//               key={item.id}
//               onClick={() => setActiveTab(item.id)}
//               className="relative flex items-center gap-[9px] rounded-[11px] mb-[2px] cursor-pointer font-medium overflow-hidden whitespace-nowrap transition-all"
//               style={{
//                 padding: sidebarCollapsed ? "9px 0" : "9px 10px",
//                 justifyContent: sidebarCollapsed ? "center" : "flex-start",
//                 fontSize: "12px",
//                 color: isActive ? "var(--tx)" : "var(--tx2)",
//                 background: isActive ? "var(--acc3)" : "transparent",
//                 border: isActive ? "1px solid rgba(232,54,106,.17)" : "1px solid transparent",
//               }}
//               onMouseEnter={e => !isActive && ((e.currentTarget as HTMLElement).style.background = "var(--sf2)")}
//               onMouseLeave={e => !isActive && ((e.currentTarget as HTMLElement).style.background = "transparent")}
//             >
//               {isActive && (
//                 <div className="absolute left-0" style={{ top: "18%", bottom: "18%", width: "3px", background: "var(--acc)", borderRadius: "0 3px 3px 0", boxShadow: "0 0 9px var(--acc)" }} />
//               )}
//               <span style={{ fontSize: "14px", width: "20px", textAlign: "center" }}>{item.icon}</span>
//               {!sidebarCollapsed && (
//                 <>
//                   <span>{item.label}</span>
//                   {(item.badge || badgeCount > 0) && (
//                     <span className="ml-auto font-mono text-[8px] font-bold px-[5px] py-[1px] rounded-full"
//                       style={{ background: badgeCount > 0 ? "#ef4444" : "var(--acc)", color: "#fff", boxShadow: `0 0 8px ${badgeCount > 0 ? "rgba(239,68,68,.5)" : "rgba(232,54,106,.5)"}` }}>
//                       {badgeCount > 0 ? badgeCount : item.badge}
//                     </span>
//                   )}
//                 </>
//               )}
//             </div>
//           );
//         })}

//         {/* Cmd+K hint */}
//         {!sidebarCollapsed && (
//           <div
//             className="mt-2 flex items-center gap-2 px-2 py-2 rounded-lg cursor-pointer text-[9px] font-mono"
//             style={{ color: "var(--tx3)", border: "1px solid var(--bd)" }}
//             onClick={openCommandPalette}
//           >
//             <kbd className="px-1 rounded text-[8px]" style={{ background: "var(--sf2)", border: "1px solid var(--bd)" }}>⌘K</kbd>
//             <span>Command palette</span>
//           </div>
//         )}
//       </nav>

//       {/* Footer */}
//       <div style={{ padding: "14px 12px", borderTop: "1px solid var(--bd)", flexShrink: 0 }}>
//         {!sidebarCollapsed && (
//           <>
//             <div className="grid grid-cols-2 gap-2 mb-2">
//               <button
//                 onClick={toggleTheme}
//                 className="flex items-center justify-center gap-1 text-[9px] font-mono rounded-[9px] py-[7px] cursor-pointer transition-all"
//                 style={{ background: "var(--sf)", border: "1px solid var(--bd)", color: "var(--tx2)" }}
//               >
//                 {theme === "dark" ? "☀ Light" : "🌙 Dark"}
//               </button>
//               <button
//                 onClick={toggleCopilot}
//                 className="flex items-center justify-center gap-1 text-[9px] font-mono rounded-[9px] py-[7px] cursor-pointer transition-all"
//                 style={{ background: "var(--acc3)", border: "1px solid rgba(232,54,106,.25)", color: "var(--acc2)" }}
//               >
//                 ✦ Copilot
//               </button>
//             </div>
//             <div className="grid grid-cols-2 gap-2 mb-3">
//               <button
//                 onClick={downloadReport}
//                 className="flex items-center justify-center gap-1 text-[9px] font-mono rounded-[9px] py-[7px] cursor-pointer transition-all"
//                 style={{ background: "var(--sf)", border: "1px solid var(--bd)", color: "var(--tx2)" }}
//               >
//                 ⬇ PDF
//               </button>
//               <button
//                 onClick={toggleWidgetEditMode}
//                 className="flex items-center justify-center gap-1 text-[9px] font-mono rounded-[9px] py-[7px] cursor-pointer transition-all"
//                 style={{ background: widgetEditMode ? "rgba(245,158,11,.1)" : "var(--sf)", border: `1px solid ${widgetEditMode ? "rgba(245,158,11,.3)" : "var(--bd)"}`, color: widgetEditMode ? "#fde68a" : "var(--tx2)" }}
//               >
//                 ⊟ {widgetEditMode ? "Done" : "Layout"}
//               </button>
//             </div>
//             <div className="text-[8px] font-mono leading-loose" style={{ color: "var(--tx3)" }}>
//               <div>Client 1 · Mar 2025–Feb 2026</div>
//               <div>14,918 videos · 18 channels</div>
//               <div style={{ color: wsConnected ? "var(--green)" : "var(--tx3)" }}>
//                 {wsConnected ? "● Live feed connected" : "○ Reconnecting…"}
//               </div>
//             </div>
//           </>
//         )}
//       </div>
//     </aside>
//   );
// }
"use client";
import { useAppStore, Tab } from "@/store/appStore";
import { downloadReport } from "@/lib/api";

interface NavItem { id: Tab; icon: string; label: string; }

const NAV_ITEMS: NavItem[] = [
  { id: "executive", icon: "◈", label: "Executive Summary" },
  { id: "trends",    icon: "▲", label: "Usage & Trends" },
  { id: "channels",  icon: "◎", label: "Channel / User" },
  { id: "funnel",    icon: "⬦", label: "Publishing Funnel" },
  { id: "explorer",  icon: "⊞", label: "Video Explorer" },
  { id: "health",    icon: "♡", label: "Media Health" },
  { id: "intel",     icon: "✦", label: "Content Intel" },
  { id: "knowledge", icon: "⬡", label: "Knowledge Graph" },
];

export function Sidebar() {
  const {
    activeTab, setActiveTab,
    sidebarCollapsed, toggleSidebar,
    toggleCopilot, toggleTheme, theme,
    toggleWidgetEditMode, widgetEditMode,
    toggleWidgetPalette,
    openCommandPalette,
    wsConnected, liveMode, toggleLiveMode,
    notificationsMuted, toggleNotificationsMute,
    unseenCount,
    activeFilterCount, clearFilters,
  } = useAppStore();

  const filterCount = activeFilterCount();

  return (
    <aside
      style={{
        width: sidebarCollapsed ? "60px" : "228px",
        minWidth: sidebarCollapsed ? "60px" : "228px",
        background: "var(--sbar)",
        backdropFilter: "blur(44px) saturate(180%)",
        borderRight: "1px solid var(--bd)",
        display: "flex",
        flexDirection: "column",
        zIndex: 20,
        overflow: "hidden",
        transition: "width .38s cubic-bezier(0.16,1,0.3,1), min-width .38s cubic-bezier(0.16,1,0.3,1)",
        position: "relative",
        flexShrink: 0,
      }}
    >
      <div className="absolute pointer-events-none" style={{ bottom: "-80px", right: "-80px", width: "220px", height: "220px", background: "radial-gradient(circle,rgba(232,54,106,.09) 0%,transparent 70%)" }} />

      {/* Brand */}
      <div
        onClick={toggleSidebar}
        className="flex items-center gap-3 cursor-pointer flex-shrink-0"
        style={{ padding: "18px 15px", borderBottom: "1px solid var(--bd)" }}
      >
        <div
          className="brand-logo relative flex-shrink-0 flex items-center justify-center font-extrabold text-white overflow-hidden"
          style={{ width: "38px", height: "38px", borderRadius: "11px", background: "linear-gradient(135deg,var(--acc),#ff3060,var(--acc2))", fontSize: "17px", fontWeight: 800, boxShadow: "0 4px 18px rgba(232,54,106,.45)" }}
        >
          F
          <div
            className="absolute bottom-[2px] right-[2px] w-[7px] h-[7px] rounded-full"
            style={{
              background: liveMode && wsConnected ? "var(--green)" : liveMode ? "#f59e0b" : "#64748b",
              border: "1.5px solid rgba(0,0,0,.4)",
              animation: liveMode && wsConnected ? "livePulse 2s infinite" : "none",
            }}
          />
        </div>
        {!sidebarCollapsed && (
          <div className="overflow-hidden">
            <div className="text-[13px] font-bold whitespace-nowrap" style={{ color: "var(--tx)", letterSpacing: "-.3px" }}>Frammer AI</div>
            <div className="text-[8px] font-mono uppercase tracking-[.15em] mt-[1px] whitespace-nowrap" style={{ color: "var(--tx3)" }}>Intelligence Dashboard</div>
          </div>
        )}
      </div>

      {/* Active filter badge */}
      {filterCount > 0 && !sidebarCollapsed && (
        <div
          className="mx-2 mt-2 flex items-center justify-between px-3 py-1.5 rounded-lg cursor-pointer text-[9px] font-mono"
          style={{ background: "rgba(232,54,106,.1)", border: "1px solid rgba(232,54,106,.25)", color: "var(--acc2)" }}
          onClick={clearFilters}
        >
          <span>{filterCount} filter{filterCount > 1 ? "s" : ""} active</span>
          <span className="opacity-60">✕ clear</span>
        </div>
      )}

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto" style={{ padding: "7px 9px" }}>
        {!sidebarCollapsed && (
          <div className="text-[8px] font-mono uppercase tracking-[.16em] px-[7px] py-[7px] pb-1" style={{ color: "var(--tx3)" }}>
            Navigation
          </div>
        )}
        {NAV_ITEMS.map((item) => {
          const isActive   = activeTab === item.id;
          const isHealth   = item.id === "health";
          const badgeCount = isHealth && liveMode ? unseenCount() : 0;
          return (
            <div
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className="relative flex items-center gap-[9px] rounded-[11px] mb-[2px] cursor-pointer font-medium overflow-hidden whitespace-nowrap transition-all"
              style={{
                padding: sidebarCollapsed ? "9px 0" : "9px 10px",
                justifyContent: sidebarCollapsed ? "center" : "flex-start",
                fontSize: "12px",
                color: isActive ? "var(--tx)" : "var(--tx2)",
                background: isActive ? "var(--acc3)" : "transparent",
                border: isActive ? "1px solid rgba(232,54,106,.17)" : "1px solid transparent",
              }}
              onMouseEnter={(e) => !isActive && ((e.currentTarget as HTMLElement).style.background = "var(--sf2)")}
              onMouseLeave={(e) => !isActive && ((e.currentTarget as HTMLElement).style.background = "transparent")}
            >
              {isActive && (
                <div className="absolute left-0" style={{ top: "18%", bottom: "18%", width: "3px", background: "var(--acc)", borderRadius: "0 3px 3px 0", boxShadow: "0 0 9px var(--acc)" }} />
              )}
              <span style={{ fontSize: "14px", width: "20px", textAlign: "center" }}>{item.icon}</span>
              {!sidebarCollapsed && (
                <>
                  <span>{item.label}</span>
                  {badgeCount > 0 && (
                    <span className="ml-auto font-mono text-[8px] font-bold px-[5px] py-[1px] rounded-full"
                      style={{ background: "#ef4444", color: "#fff", boxShadow: "0 0 8px rgba(239,68,68,.5)" }}>
                      {badgeCount}
                    </span>
                  )}
                </>
              )}
            </div>
          );
        })}

        {/* Cmd+K shortcut */}
        {!sidebarCollapsed && (
          <div
            className="mt-2 flex items-center gap-2 px-2 py-2 rounded-lg cursor-pointer text-[9px] font-mono"
            style={{ color: "var(--tx3)", border: "1px solid var(--bd)" }}
            onClick={openCommandPalette}
          >
            <kbd className="px-1 rounded text-[8px]" style={{ background: "var(--sf2)", border: "1px solid var(--bd)" }}>⌘K</kbd>
            <span>Command palette</span>
          </div>
        )}
      </nav>

      {/* Footer buttons */}
      <div style={{ padding: "14px 12px", borderTop: "1px solid var(--bd)", flexShrink: 0 }}>
        {!sidebarCollapsed && (
          <>
            <div className="grid grid-cols-2 gap-2 mb-2">
              <button onClick={toggleTheme}
                className="flex items-center justify-center gap-1 text-[9px] font-mono rounded-[9px] py-[7px] cursor-pointer"
                style={{ background: "var(--sf)", border: "1px solid var(--bd)", color: "var(--tx2)" }}>
                {theme === "dark" ? "☀ Light" : "🌙 Dark"}
              </button>
              <button onClick={toggleCopilot}
                className="flex items-center justify-center gap-1 text-[9px] font-mono rounded-[9px] py-[7px] cursor-pointer"
                style={{ background: "var(--acc3)", border: "1px solid rgba(232,54,106,.25)", color: "var(--acc2)" }}>
                ✦ Copilot
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2 mb-2">
              <button onClick={downloadReport}
                className="flex items-center justify-center gap-1 text-[9px] font-mono rounded-[9px] py-[7px] cursor-pointer"
                style={{ background: "var(--sf)", border: "1px solid var(--bd)", color: "var(--tx2)" }}>
                ⬇ PDF
              </button>
              <button onClick={toggleWidgetPalette}
                className="flex items-center justify-center gap-1 text-[9px] font-mono rounded-[9px] py-[7px] cursor-pointer"
                style={{ background: "var(--sf)", border: "1px solid var(--bd)", color: "var(--tx2)" }}>
                ⊞ Widgets
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2 mb-3">
              <button onClick={toggleWidgetEditMode}
                className="flex items-center justify-center gap-1 text-[9px] font-mono rounded-[9px] py-[7px] cursor-pointer"
                style={{
                  background: widgetEditMode ? "rgba(59,130,246,.1)" : "var(--sf)",
                  border: `1px solid ${widgetEditMode ? "rgba(59,130,246,.3)" : "var(--bd)"}`,
                  color: widgetEditMode ? "#93c5fd" : "var(--tx2)",
                }}>
                ✛ {widgetEditMode ? "Done" : "Layout"}
              </button>
              <button onClick={toggleNotificationsMute}
                className="flex items-center justify-center gap-1 text-[9px] font-mono rounded-[9px] py-[7px] cursor-pointer"
                style={{
                  background: notificationsMuted ? "rgba(100,116,139,.1)" : "var(--sf)",
                  border: `1px solid ${notificationsMuted ? "rgba(100,116,139,.3)" : "var(--bd)"}`,
                  color: notificationsMuted ? "#64748b" : "var(--tx2)",
                }}>
                {notificationsMuted ? "🔕 Muted" : "🔔 Alerts"}
              </button>
            </div>
            <div className="text-[8px] font-mono leading-loose" style={{ color: "var(--tx3)" }}>
              <div>Client 1 · Mar 2025–Feb 2026</div>
              <div>14,918 videos · 18 channels</div>
              <div
                className="cursor-pointer"
                onClick={toggleLiveMode}
                style={{ color: liveMode && wsConnected ? "var(--green)" : liveMode ? "#f59e0b" : "#64748b" }}
              >
                {liveMode && wsConnected ? "● Live feed on" : liveMode ? "◌ Connecting…" : "○ Feed paused — click to resume"}
              </div>
            </div>
          </>
        )}
      </div>
    </aside>
  );
}
