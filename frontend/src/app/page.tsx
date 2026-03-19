// // // "use client";
// // // import { useEffect, useRef } from "react";
// // // import { Toaster } from "react-hot-toast";
// // // import { useAppStore } from "@/store/appStore";
// // // import { Sidebar } from "@/components/layout/Sidebar";
// // // import { TopBar } from "@/components/layout/TopBar";
// // // import { CopilotSidebar } from "@/components/copilot/CopilotSidebar";
// // // import { KpiModal } from "@/components/ui/KpiModal";
// // // import ExecutiveTab from "@/components/dashboard/ExecutiveTab";
// // // import TrendsTab from "@/components/dashboard/TrendsTab";
// // // import ChannelsTab from "@/components/dashboard/ChannelsTab";
// // // import FunnelTab from "@/components/dashboard/FunnelTab";
// // // import ExplorerTab from "@/components/dashboard/ExplorerTab";
// // // import HealthTab from "@/components/dashboard/HealthTab";
// // // import { ContentIntelTab, KnowledgeGraphTab } from "@/components/dashboard/IntelKnowledgeTabs";

// // // export default function Home() {
// // //   const { theme, activeTab } = useAppStore();

// // //   // Apply theme to <html>
// // //   useEffect(() => {
// // //     document.documentElement.setAttribute("data-theme", theme);
// // //     document.documentElement.className = theme;
// // //   }, [theme]);

// // //   // Custom cursor
// // //   const dotRef = useRef<HTMLDivElement>(null);
// // //   const ringRef = useRef<HTMLDivElement>(null);
// // //   const cx = useRef(0), cy = useRef(0);
// // //   const rx = useRef(0), ry = useRef(0);

// // //   useEffect(() => {
// // //     const onMove = (e: MouseEvent) => {
// // //       cx.current = e.clientX;
// // //       cy.current = e.clientY;
// // //       if (dotRef.current) {
// // //         dotRef.current.style.left = `${e.clientX}px`;
// // //         dotRef.current.style.top = `${e.clientY}px`;
// // //       }
// // //     };
// // //     const onEnter = () => document.body.classList.add("cursor-hover");
// // //     const onLeave = () => document.body.classList.remove("cursor-hover");

// // //     document.addEventListener("mousemove", onMove);
// // //     document.querySelectorAll("button,a,[role=button]").forEach(el => {
// // //       el.addEventListener("mouseenter", onEnter);
// // //       el.addEventListener("mouseleave", onLeave);
// // //     });

// // //     let raf: number;
// // //     const tick = () => {
// // //       rx.current += (cx.current - rx.current) * 0.15;
// // //       ry.current += (cy.current - ry.current) * 0.15;
// // //       if (ringRef.current) {
// // //         ringRef.current.style.left = `${rx.current}px`;
// // //         ringRef.current.style.top = `${ry.current}px`;
// // //       }
// // //       raf = requestAnimationFrame(tick);
// // //     };
// // //     tick();

// // //     const onClick = (e: MouseEvent) => {
// // //       const ripple = document.createElement("div");
// // //       ripple.className = "ripple";
// // //       ripple.style.left = `${e.clientX}px`;
// // //       ripple.style.top = `${e.clientY}px`;
// // //       document.body.appendChild(ripple);
// // //       setTimeout(() => ripple.remove(), 800);
// // //     };
// // //     document.addEventListener("click", onClick);

// // //     return () => {
// // //       document.removeEventListener("mousemove", onMove);
// // //       document.removeEventListener("click", onClick);
// // //       cancelAnimationFrame(raf);
// // //     };
// // //   }, []);

// // //   const TAB_COMPONENTS: Record<string, React.ReactNode> = {
// // //     executive: <ExecutiveTab />,
// // //     trends: <TrendsTab />,
// // //     channels: <ChannelsTab />,
// // //     funnel: <FunnelTab />,
// // //     explorer: <ExplorerTab />,
// // //     health: <HealthTab />,
// // //     intel: <ContentIntelTab />,
// // //     knowledge: <KnowledgeGraphTab />,
// // //   };

// // //   return (
// // //     <>
// // //       {/* Custom cursor */}
// // //       <div id="cursor-dot" ref={dotRef} />
// // //       <div id="cursor-ring" ref={ringRef} />

// // //       {/* App shell */}
// // //       <div
// // //         className="flex w-full h-full relative overflow-hidden"
// // //         style={{ fontFamily: "var(--fh)", background: "var(--bg)", color: "var(--tx)" }}
// // //       >
// // //         <Sidebar />

// // //         {/* Main content */}
// // //         <div className="flex flex-col flex-1 overflow-hidden min-w-0">
// // //           <TopBar />
// // //           <main
// // //             className="flex-1 overflow-y-auto"
// // //             style={{ padding: "24px 26px 28px" }}
// // //           >
// // //             {TAB_COMPONENTS[activeTab]}
// // //           </main>
// // //         </div>

// // //         {/* Copilot sidebar */}
// // //         <CopilotSidebar />
// // //       </div>

// // //       {/* KPI Modal */}
// // //       <KpiModal />

// // //       {/* Toast notifications */}
// // //       <Toaster
// // //         position="bottom-right"
// // //         toastOptions={{
// // //           style: {
// // //             background: "rgba(4,8,18,.95)",
// // //             border: "1px solid rgba(255,255,255,.1)",
// // //             color: "#e2edff",
// // //             fontFamily: "var(--fm)",
// // //             fontSize: "11px",
// // //           },
// // //         }}
// // //       />
// // //     </>
// // //   );
// // // }
// // "use client";
// // import { useEffect, useRef } from "react";
// // import { Toaster } from "react-hot-toast";
// // import { useAppStore } from "@/store/appStore";
// // import { useWebSocket } from "@/hooks/useWebSocket";
// // import { Sidebar } from "@/components/layout/Sidebar";
// // import { TopBar } from "@/components/layout/TopBar";
// // import { CopilotSidebar } from "@/components/copilot/CopilotSidebar";
// // import { KpiModal } from "@/components/ui/KpiModal";
// // import { CommandPalette } from "@/components/ui/CommandPalette";
// // import { ContextMenu } from "@/components/ui/ContextMenu";
// // import ExecutiveTab from "@/components/dashboard/ExecutiveTab";
// // import TrendsTab from "@/components/dashboard/TrendsTab";
// // import ChannelsTab from "@/components/dashboard/ChannelsTab";
// // import FunnelTab from "@/components/dashboard/FunnelTab";
// // import ExplorerTab from "@/components/dashboard/ExplorerTab";
// // import HealthTab from "@/components/dashboard/HealthTab";
// // import { ContentIntelTab, KnowledgeGraphTab } from "@/components/dashboard/IntelKnowledgeTabs";

// // export default function Home() {
// //   const {
// //     theme, activeTab,
// //     openCommandPalette, closeCommandPalette,
// //     openContextMenu, closeContextMenu,
// //     widgetEditMode,
// //   } = useAppStore();

// //   // Apply theme
// //   useEffect(() => {
// //     document.documentElement.setAttribute("data-theme", theme);
// //     document.documentElement.className = theme;
// //   }, [theme]);

// //   // WebSocket connection
// //   useWebSocket();

// //   // Custom cursor
// //   const dotRef = useRef<HTMLDivElement>(null);
// //   const ringRef = useRef<HTMLDivElement>(null);
// //   const cx = useRef(0), cy = useRef(0);
// //   const rx = useRef(0), ry = useRef(0);

// //   useEffect(() => {
// //     const onMove = (e: MouseEvent) => {
// //       cx.current = e.clientX; cy.current = e.clientY;
// //       if (dotRef.current) {
// //         dotRef.current.style.left = `${e.clientX}px`;
// //         dotRef.current.style.top = `${e.clientY}px`;
// //       }
// //     };
// //     const onEnter = () => document.body.classList.add("cursor-hover");
// //     const onLeave = () => document.body.classList.remove("cursor-hover");
// //     document.addEventListener("mousemove", onMove);
// //     document.querySelectorAll("button,a,[role=button]").forEach(el => {
// //       el.addEventListener("mouseenter", onEnter);
// //       el.addEventListener("mouseleave", onLeave);
// //     });
// //     let raf: number;
// //     const tick = () => {
// //       rx.current += (cx.current - rx.current) * 0.15;
// //       ry.current += (cy.current - ry.current) * 0.15;
// //       if (ringRef.current) {
// //         ringRef.current.style.left = `${rx.current}px`;
// //         ringRef.current.style.top = `${ry.current}px`;
// //       }
// //       raf = requestAnimationFrame(tick);
// //     };
// //     tick();
// //     const onClick = (e: MouseEvent) => {
// //       const ripple = document.createElement("div");
// //       ripple.className = "ripple";
// //       ripple.style.left = `${e.clientX}px`;
// //       ripple.style.top = `${e.clientY}px`;
// //       document.body.appendChild(ripple);
// //       setTimeout(() => ripple.remove(), 800);
// //     };
// //     document.addEventListener("click", onClick);
// //     return () => {
// //       document.removeEventListener("mousemove", onMove);
// //       document.removeEventListener("click", onClick);
// //       cancelAnimationFrame(raf);
// //     };
// //   }, []);

// //   // ── Global keyboard shortcuts ─────────────────────────────────────────────
// //   useEffect(() => {
// //     const handler = (e: KeyboardEvent) => {
// //       // Cmd+K / Ctrl+K — command palette
// //       if ((e.metaKey || e.ctrlKey) && e.key === "k") {
// //         e.preventDefault();
// //         openCommandPalette();
// //       }
// //       // Escape — close everything
// //       if (e.key === "Escape") {
// //         closeCommandPalette();
// //         closeContextMenu();
// //       }
// //     };
// //     window.addEventListener("keydown", handler);
// //     return () => window.removeEventListener("keydown", handler);
// //   }, [openCommandPalette, closeCommandPalette, closeContextMenu]);

// //   // ── Global right-click prevention (use our custom menu) ──────────────────
// //   useEffect(() => {
// //     const handler = (e: MouseEvent) => {
// //       // Only intercept right-clicks on the main dashboard area
// //       const target = e.target as HTMLElement;
// //       const isChart = target.closest("canvas");
// //       const isCard  = target.closest(".glass-card");
// //       if (isChart || isCard) {
// //         e.preventDefault();
// //         openContextMenu(e.clientX, e.clientY, [
// //           { label: "Export PDF report", icon: "⬇", action: "export_pdf", data: {} },
// //           { label: "", icon: "", action: "", divider: true },
// //           { label: "Open AI Copilot", icon: "✦", action: "explain_metric", data: { metric: "this chart" } },
// //           { label: "View raw data", icon: "⊞", action: "view_raw", data: {} },
// //           { label: "View anomalies", icon: "🔴", action: "view_anomalies", data: {} },
// //         ]);
// //       }
// //     };
// //     document.addEventListener("contextmenu", handler);
// //     return () => document.removeEventListener("contextmenu", handler);
// //   }, [openContextMenu]);

// //   const TAB_COMPONENTS: Record<string, React.ReactNode> = {
// //     executive: <ExecutiveTab />,
// //     trends:    <TrendsTab />,
// //     channels:  <ChannelsTab />,
// //     funnel:    <FunnelTab />,
// //     explorer:  <ExplorerTab />,
// //     health:    <HealthTab />,
// //     intel:     <ContentIntelTab />,
// //     knowledge: <KnowledgeGraphTab />,
// //   };

// //   return (
// //     <>
// //       <div id="cursor-dot" ref={dotRef} />
// //       <div id="cursor-ring" ref={ringRef} />

// //       <div
// //         className="flex w-full h-full relative overflow-hidden"
// //         style={{ fontFamily: "var(--fh)", background: "var(--bg)", color: "var(--tx)" }}
// //       >
// //         <Sidebar />

// //         <div className="flex flex-col flex-1 overflow-hidden min-w-0">
// //           <TopBar />
// //           <main
// //             className="flex-1 overflow-y-auto"
// //             style={{ padding: "24px 26px 28px" }}
// //           >
// //             {/* Widget edit mode indicator */}
// //             {widgetEditMode && (
// //               <div
// //                 className="flex items-center gap-2 mb-3 px-3 py-2 rounded-xl text-[10px] font-mono"
// //                 style={{
// //                   background: "rgba(245,158,11,.08)",
// //                   border: "1px solid rgba(245,158,11,.25)",
// //                   color: "#fde68a",
// //                 }}
// //               >
// //                 <span>⊟</span>
// //                 Widget edit mode active — drag to reposition, resize from corners. Press <kbd className="px-1 rounded" style={{ background: "rgba(245,158,11,.15)" }}>Ctrl+K</kbd> → "Toggle Widget Edit Mode" to exit.
// //               </div>
// //             )}
// //             {TAB_COMPONENTS[activeTab]}
// //           </main>
// //         </div>

// //         <CopilotSidebar />
// //       </div>

// //       {/* Global overlays */}
// //       <KpiModal />
// //       <CommandPalette />
// //       <ContextMenu />

// //       <Toaster
// //         position="bottom-right"
// //         toastOptions={{
// //           style: {
// //             background: "rgba(4,8,18,.95)",
// //             border: "1px solid rgba(255,255,255,.1)",
// //             color: "#e2edff",
// //             fontFamily: "var(--fm)",
// //             fontSize: "11px",
// //           },
// //         }}
// //       />
// //     </>
// //   );
// // }
// "use client";
// import { useEffect, useRef } from "react";
// import { Toaster } from "react-hot-toast";
// import { useAppStore } from "@/store/appStore";
// import { useWebSocket } from "@/hooks/useWebSocket";
// import { Sidebar } from "@/components/layout/Sidebar";
// import { TopBar } from "@/components/layout/TopBar";
// import { CopilotSidebar } from "@/components/copilot/CopilotSidebar";
// import { KpiModal } from "@/components/ui/KpiModal";
// import { CommandPalette } from "@/components/ui/CommandPalette";
// import { ContextMenu } from "@/components/ui/ContextMenu";
// import { WidgetPalette } from "@/components/ui/WidgetPalette";
// import ExecutiveTab from "@/components/dashboard/ExecutiveTab";
// import TrendsTab from "@/components/dashboard/TrendsTab";
// import ChannelsTab from "@/components/dashboard/ChannelsTab";
// import FunnelTab from "@/components/dashboard/FunnelTab";
// import ExplorerTab from "@/components/dashboard/ExplorerTab";
// import HealthTab from "@/components/dashboard/HealthTab";
// import { ContentIntelTab, KnowledgeGraphTab } from "@/components/dashboard/IntelKnowledgeTabs";
// import { getChartContextItems } from "@/components/ui/ContextMenu";

// export default function Home() {
//   const {
//     theme, activeTab,
//     openCommandPalette, closeCommandPalette,
//     openContextMenu, closeContextMenu,
//     widgetEditMode, setActiveTab,
//   } = useAppStore();

//   useEffect(() => {
//     document.documentElement.setAttribute("data-theme", theme);
//     document.documentElement.className = theme;
//   }, [theme]);

//   useWebSocket();

//   // ── Custom cursor ─────────────────────────────────────────────────────────
//   const dotRef  = useRef<HTMLDivElement>(null);
//   const ringRef = useRef<HTMLDivElement>(null);
//   const cx = useRef(0), cy = useRef(0);
//   const rx = useRef(0), ry = useRef(0);

//   useEffect(() => {
//     const onMove = (e: MouseEvent) => {
//       cx.current = e.clientX; cy.current = e.clientY;
//       if (dotRef.current) {
//         dotRef.current.style.left = `${e.clientX}px`;
//         dotRef.current.style.top  = `${e.clientY}px`;
//       }
//     };
//     const onEnter = () => document.body.classList.add("cursor-hover");
//     const onLeave = () => document.body.classList.remove("cursor-hover");
//     document.addEventListener("mousemove", onMove);
//     document.querySelectorAll("button,a,[role=button]").forEach((el) => {
//       el.addEventListener("mouseenter", onEnter);
//       el.addEventListener("mouseleave", onLeave);
//     });
//     let raf: number;
//     const tick = () => {
//       rx.current += (cx.current - rx.current) * 0.15;
//       ry.current += (cy.current - ry.current) * 0.15;
//       if (ringRef.current) {
//         ringRef.current.style.left = `${rx.current}px`;
//         ringRef.current.style.top  = `${ry.current}px`;
//       }
//       raf = requestAnimationFrame(tick);
//     };
//     tick();
//     const onClick = (e: MouseEvent) => {
//       const ripple = document.createElement("div");
//       ripple.className = "ripple";
//       ripple.style.left = `${e.clientX}px`;
//       ripple.style.top  = `${e.clientY}px`;
//       document.body.appendChild(ripple);
//       setTimeout(() => ripple.remove(), 800);
//     };
//     document.addEventListener("click", onClick);
//     return () => {
//       document.removeEventListener("mousemove", onMove);
//       document.removeEventListener("click", onClick);
//       cancelAnimationFrame(raf);
//     };
//   }, []);

//   // ── Keyboard shortcuts ────────────────────────────────────────────────────
//   useEffect(() => {
//     const handler = (e: KeyboardEvent) => {
//       if ((e.metaKey || e.ctrlKey) && e.key === "k") {
//         e.preventDefault();
//         openCommandPalette();
//       }
//       if (e.key === "Escape") {
//         closeCommandPalette();
//         closeContextMenu();
//       }
//     };
//     window.addEventListener("keydown", handler);
//     return () => window.removeEventListener("keydown", handler);
//   }, [openCommandPalette, closeCommandPalette, closeContextMenu]);

//   // ── Global right-click — covers ALL elements including KPI cards ──────────
//   useEffect(() => {
//     const handler = (e: MouseEvent) => {
//       const target = e.target as HTMLElement;

//       // Detect what was right-clicked for context-aware menu
//       const isCanvas   = !!target.closest("canvas");
//       const isCard     = !!target.closest(".glass-card");
//       const isWidget   = !!target.closest("[data-widget-id]");
//       const isTable    = !!target.closest(".data-table");
//       const isStat     = !!target.closest("[data-stat]");

//       if (isCanvas || isCard || isWidget || isTable || isStat) {
//         e.preventDefault();

//         // Build context-aware items
//         const widgetId   = (target.closest("[data-widget-id]") as HTMLElement)?.dataset?.widgetId;
//         const statLabel  = (target.closest("[data-stat]") as HTMLElement)?.dataset?.stat;
//         const statValue  = (target.closest("[data-stat]") as HTMLElement)?.dataset?.value;

//         const items = [
//           ...(statLabel
//             ? [
//                 {
//                   label: `Explain ${statLabel}`,
//                   icon: "✦",
//                   action: "explain_metric",
//                   data: { metric: statLabel },
//                 },
//                 { label: "", icon: "", action: "", divider: true },
//               ]
//             : []),
//           ...(statValue
//             ? [{ label: `Copy: ${statValue}`, icon: "⎘", action: "copy_value", data: { value: statValue } }]
//             : []),
//           { label: "Open AI Copilot", icon: "✦", action: "explain_metric", data: { metric: "this widget" } },
//           { label: "", icon: "", action: "", divider: true },
//           { label: "View raw data",      icon: "⊞", action: "view_raw",      data: {} },
//           { label: "View anomalies",     icon: "🔴", action: "view_anomalies", data: {} },
//           { label: "Export PDF report",  icon: "⬇", action: "export_pdf",    data: {} },
//         ];

//         openContextMenu(e.clientX, e.clientY, items);
//       }
//     };
//     document.addEventListener("contextmenu", handler);
//     return () => document.removeEventListener("contextmenu", handler);
//   }, [openContextMenu]);

//   const TAB_COMPONENTS: Record<string, React.ReactNode> = {
//     executive: <ExecutiveTab />,
//     trends:    <TrendsTab />,
//     channels:  <ChannelsTab />,
//     funnel:    <FunnelTab />,
//     explorer:  <ExplorerTab />,
//     health:    <HealthTab />,
//     intel:     <ContentIntelTab />,
//     knowledge: <KnowledgeGraphTab />,
//   };

//   return (
//     <>
//       <div id="cursor-dot"  ref={dotRef}  />
//       <div id="cursor-ring" ref={ringRef} />

//       <div
//         className="flex w-full h-full relative overflow-hidden"
//         style={{ fontFamily: "var(--fh)", background: "var(--bg)", color: "var(--tx)" }}
//       >
//         <Sidebar />

//         <div className="flex flex-col flex-1 overflow-hidden min-w-0">
//           <TopBar />
//           <main className="flex-1 overflow-y-auto" style={{ padding: "24px 26px 28px" }}>

//             {/* Edit mode banner */}
//             {widgetEditMode && (
//               <div
//                 className="flex items-center gap-2 mb-3 px-3 py-2 rounded-xl text-[10px] font-mono"
//                 style={{
//                   background: "rgba(59,130,246,.07)",
//                   border: "1px solid rgba(59,130,246,.2)",
//                   color: "#93c5fd",
//                 }}
//               >
//                 <span>✛</span>
//                 Edit mode — drag widgets to reposition, resize from the bottom-right corner. Use the <strong>× handle</strong> to hide any widget.
//                 Press <kbd
//                   className="px-1 rounded text-[8px]"
//                   style={{ background: "rgba(59,130,246,.15)", border: "1px solid rgba(59,130,246,.3)" }}
//                 >
//                   ⌘K
//                 </kbd> → "Toggle Widget Edit Mode" to exit.
//               </div>
//             )}

//             {TAB_COMPONENTS[activeTab]}
//           </main>
//         </div>

//         <CopilotSidebar />
//       </div>

//       <KpiModal />
//       <CommandPalette />
//       <ContextMenu />
//       <WidgetPalette />

//       <Toaster
//         position="bottom-right"
//         toastOptions={{
//           style: {
//             background: "rgba(4,8,18,.98)",
//             border: "1px solid rgba(255,255,255,.1)",
//             color: "#e2edff",
//             fontFamily: "var(--fm)",
//             fontSize: "11px",
//             backdropFilter: "blur(12px)",
//           },
//         }}
//       />
//     </>
//   );
// }
"use client";
import { useEffect, useRef } from "react";
import { Toaster } from "react-hot-toast";
import { useAppStore } from "@/store/appStore";
import { useWebSocket } from "@/hooks/useWebSocket";
import { Sidebar } from "@/components/layout/Sidebar";
import { TopBar } from "@/components/layout/TopBar";
import { CopilotSidebar } from "@/components/copilot/CopilotSidebar";
import { KpiModal } from "@/components/ui/KpiModal";
import { CommandPalette } from "@/components/ui/CommandPalette";
import { ContextMenu } from "@/components/ui/ContextMenu";
import { WidgetPalette } from "@/components/ui/WidgetPalette";
import { NotificationPanel } from "@/components/ui/NotificationPanel";
import ExecutiveTab from "@/components/dashboard/ExecutiveTab";
import TrendsTab from "@/components/dashboard/TrendsTab";
import ChannelsTab from "@/components/dashboard/ChannelsTab";
import FunnelTab from "@/components/dashboard/FunnelTab";
import ExplorerTab from "@/components/dashboard/ExplorerTab";
import HealthTab from "@/components/dashboard/HealthTab";
import { ContentIntelTab, KnowledgeGraphTab } from "@/components/dashboard/IntelKnowledgeTabs";
import { getChartContextItems } from "@/components/ui/ContextMenu";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { AppearanceModal } from "@/components/ui/AppearanceModal";

export default function Home() {
  const {
    theme, activeTab, widgetEditMode,
    openCommandPalette, closeCommandPalette,
    openContextMenu, closeContextMenu,
  } = useAppStore();

  // useEffect(() => {
  //   document.documentElement.setAttribute("data-theme", theme);
  //   document.documentElement.className = theme;
  // }, [theme]);

  useWebSocket();

  // Custom cursor
  const dotRef  = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const cx = useRef(0), cy = useRef(0), rx = useRef(0), ry = useRef(0);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      cx.current = e.clientX; cy.current = e.clientY;
      if (dotRef.current) { dotRef.current.style.left = `${e.clientX}px`; dotRef.current.style.top = `${e.clientY}px`; }
    };
    const onEnter = () => document.body.classList.add("cursor-hover");
    const onLeave = () => document.body.classList.remove("cursor-hover");
    document.addEventListener("mousemove", onMove);
    document.querySelectorAll("button,a,[role=button]").forEach(el => {
      el.addEventListener("mouseenter", onEnter);
      el.addEventListener("mouseleave", onLeave);
    });
    let raf: number;
    const tick = () => {
      rx.current += (cx.current - rx.current) * 0.15;
      ry.current += (cy.current - ry.current) * 0.15;
      if (ringRef.current) { ringRef.current.style.left = `${rx.current}px`; ringRef.current.style.top = `${ry.current}px`; }
      raf = requestAnimationFrame(tick);
    };
    tick();
    const onClick = (e: MouseEvent) => {
      const ripple = document.createElement("div");
      ripple.className = "ripple";
      ripple.style.left = `${e.clientX}px`; ripple.style.top = `${e.clientY}px`;
      document.body.appendChild(ripple);
      setTimeout(() => ripple.remove(), 800);
    };
    document.addEventListener("click", onClick);
    return () => { document.removeEventListener("mousemove", onMove); document.removeEventListener("click", onClick); cancelAnimationFrame(raf); };
  }, []);

  // Global keyboard shortcuts
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") { e.preventDefault(); openCommandPalette(); }
      if (e.key === "Escape") { closeCommandPalette(); closeContextMenu(); }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [openCommandPalette, closeCommandPalette, closeContextMenu]);

  // Global right-click — context-aware, covers all glass cards, canvases, stats
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isCard   = !!target.closest(".glass-card");
      const isCanvas = !!target.closest("canvas");
      const isStat   = !!target.closest("[data-stat]");
      const isTable  = !!target.closest(".data-table");
      if (!isCard && !isCanvas && !isStat && !isTable) return;
      e.preventDefault();
      const statLabel = (target.closest("[data-stat]") as HTMLElement)?.dataset?.stat;
      const statValue = (target.closest("[data-stat]") as HTMLElement)?.dataset?.value;
      const items = [
        ...(statLabel ? [{ label: `Explain ${statLabel}`, icon: "✦", action: "explain_metric", data: { metric: statLabel } }] : []),
        ...(statValue ? [{ label: `Copy: ${statValue}`, icon: "⎘", action: "copy_value", data: { value: statValue } }] : []),
        ...(statLabel || statValue ? [{ label: "", icon: "", action: "", divider: true }] : []),
        { label: "Open AI Copilot", icon: "✦", action: "explain_metric", data: { metric: statLabel || "this metric" } },
        { label: "", icon: "", action: "", divider: true },
        { label: "View raw data",     icon: "⊞", action: "view_raw",      data: {} },
        { label: "View anomalies",    icon: "🔴", action: "view_anomalies", data: {} },
        { label: "Export PDF report", icon: "⬇", action: "export_pdf",    data: {} },
      ];
      openContextMenu(e.clientX, e.clientY, items);
    };
    document.addEventListener("contextmenu", handler);
    return () => document.removeEventListener("contextmenu", handler);
  }, [openContextMenu]);

  const TABS: Record<string, React.ReactNode> = {
    executive: <ExecutiveTab />,
    trends:    <TrendsTab />,
    channels:  <ChannelsTab />,
    funnel:    <FunnelTab />,
    explorer:  <ExplorerTab />,
    health:    <HealthTab />,
    intel:     <ContentIntelTab />,
    knowledge: <KnowledgeGraphTab />,
  };

  return (
    <>
      <div id="cursor-dot"  ref={dotRef}  />
      <div id="cursor-ring" ref={ringRef} />

      <div className="flex w-full h-full relative overflow-hidden" style={{ fontFamily: "var(--fh)", background: "var(--bg)", color: "var(--tx)" }}>
        <Sidebar />
        <div className="flex flex-col flex-1 overflow-hidden min-w-0">
          <TopBar />
          <main className="flex-1 overflow-y-auto" style={{ padding: "24px 26px 28px" }}>
            {widgetEditMode && (
              <div className="flex items-center gap-2 mb-3 px-3 py-2 rounded-xl text-[10px] font-mono" style={{ background: "rgba(59,130,246,.07)", border: "1px solid rgba(59,130,246,.2)", color: "#93c5fd" }}>
                <span>✛</span>
                Edit mode — <strong>✛ blue handle</strong> to drag · <strong>× pink handle</strong> to hide · resize from bottom-right corner.
                Press <kbd className="px-1 rounded text-[8px]" style={{ background: "rgba(59,130,246,.15)", border: "1px solid rgba(59,130,246,.3)" }}>⌘K</kbd> → "Toggle Widget Edit Mode" to exit.
              </div>
            )}
            {TABS[activeTab]}
          </main>
        </div>
        <CopilotSidebar />
      </div>
      
      {/* <KpiModal />
      <CommandPalette />
      <ContextMenu />
      <WidgetPalette />
      <NotificationPanel /> */}

      <ThemeProvider> {/* Wrap everything here */}
      <div id="cursor-dot"  ref={dotRef}  />
      <div id="cursor-ring" ref={ringRef} />

      <div className="flex w-full h-full relative overflow-hidden" style={{ fontFamily: "var(--fh)", background: "var(--bg)", color: "var(--tx)" }}>
        {/* ... existing content ... */}
      </div>

      <KpiModal />
      <CommandPalette />
      <ContextMenu />
      <WidgetPalette />
      <NotificationPanel />
      <AppearanceModal /> 

      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: "rgba(4,8,18,.98)",
            border: "1px solid rgba(255,255,255,.1)",
            color: "#e2edff",
            fontFamily: "var(--fm)",
            fontSize: "11px",
          },
        }}
      />
      </ThemeProvider>
    </>
  );
}
