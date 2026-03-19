// // // import { create } from "zustand";

// // // // ── Types ─────────────────────────────────────────────────────────────────────
// // // export type Theme = "dark" | "light";
// // // export type Tab =
// // //   | "executive"
// // //   | "trends"
// // //   | "channels"
// // //   | "funnel"
// // //   | "explorer"
// // //   | "health"
// // //   | "intel"
// // //   | "knowledge";

// // // export interface GlobalFilters {
// // //   channel: string;
// // //   inputType: string;
// // //   language: string;
// // //   status: string;
// // // }

// // // interface AppState {
// // //   // Theme
// // //   theme: Theme;
// // //   setTheme: (t: Theme) => void;
// // //   toggleTheme: () => void;

// // //   // Active tab
// // //   activeTab: Tab;
// // //   setActiveTab: (t: Tab) => void;

// // //   // Cross-filters (clicking a chart element filters the whole dashboard)
// // //   filters: GlobalFilters;
// // //   setFilter: (key: keyof GlobalFilters, value: string) => void;
// // //   clearFilters: () => void;

// // //   // Sidebar collapse
// // //   sidebarCollapsed: boolean;
// // //   toggleSidebar: () => void;

// // //   // Copilot
// // //   copilotOpen: boolean;
// // //   toggleCopilot: () => void;

// // //   // Active copilot mode
// // //   copilotMode: "analytics" | "definitions" | "quality";
// // //   setCopilotMode: (m: "analytics" | "definitions" | "quality") => void;

// // //   // KPI modal
// // //   kpiModal: string | null;
// // //   openKpiModal: (id: string) => void;
// // //   closeKpiModal: () => void;
// // // }

// // // const DEFAULT_FILTERS: GlobalFilters = {
// // //   channel: "",
// // //   inputType: "",
// // //   language: "",
// // //   status: "",
// // // };

// // // export const useAppStore = create<AppState>((set, get) => ({
// // //   theme: "dark",
// // //   setTheme: (theme) => set({ theme }),
// // //   toggleTheme: () => set((s) => ({ theme: s.theme === "dark" ? "light" : "dark" })),

// // //   activeTab: "executive",
// // //   setActiveTab: (activeTab) => set({ activeTab }),

// // //   filters: DEFAULT_FILTERS,
// // //   setFilter: (key, value) =>
// // //     set((s) => ({ filters: { ...s.filters, [key]: value } })),
// // //   clearFilters: () => set({ filters: DEFAULT_FILTERS }),

// // //   sidebarCollapsed: false,
// // //   toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),

// // //   copilotOpen: false,
// // //   toggleCopilot: () => set((s) => ({ copilotOpen: !s.copilotOpen })),

// // //   copilotMode: "analytics",
// // //   setCopilotMode: (copilotMode) => set({ copilotMode }),

// // //   kpiModal: null,
// // //   openKpiModal: (id) => set({ kpiModal: id }),
// // //   closeKpiModal: () => set({ kpiModal: null }),
// // // }));

// // import { create } from "zustand";
// // import { persist } from "zustand/middleware";

// // // ── Types ─────────────────────────────────────────────────────────────────────
// // export type Theme = "dark" | "light";
// // export type Tab =
// //   | "executive" | "trends" | "channels" | "funnel"
// //   | "explorer"  | "health"  | "intel"   | "knowledge";

// // export type CopilotMode = "analytics" | "definitions" | "quality" | "web";

// // export interface GlobalFilters {
// //   channel: string;
// //   inputType: string;
// //   language: string;
// //   status: string;
// // }

// // export interface WidgetLayout {
// //   i: string;      // widget id
// //   x: number; y: number;
// //   w: number; h: number;
// //   minW?: number; minH?: number;
// //   static?: boolean;
// // }

// // export interface ContextMenuItem {
// //   label: string;
// //   icon: string;
// //   action: string;
// //   data?: Record<string, unknown>;
// //   divider?: boolean;
// // }

// // export interface ContextMenuState {
// //   open: boolean;
// //   x: number;
// //   y: number;
// //   items: ContextMenuItem[];
// //   context?: Record<string, unknown>;
// // }

// // // ── Default widget layouts per tab ────────────────────────────────────────────
// // const DEFAULT_EXECUTIVE_LAYOUT: WidgetLayout[] = [
// //   { i: "pcr",         x: 0, y: 0, w: 3, h: 2, minW: 2, minH: 2 },
// //   { i: "created",     x: 3, y: 0, w: 3, h: 2, minW: 2, minH: 2 },
// //   { i: "car",         x: 6, y: 0, w: 3, h: 2, minW: 2, minH: 2 },
// //   { i: "pyr",         x: 9, y: 0, w: 3, h: 2, minW: 2, minH: 2 },
// //   { i: "trend_chart", x: 0, y: 2, w: 6, h: 5, minW: 4, minH: 4 },
// //   { i: "input_donut", x: 6, y: 2, w: 3, h: 5, minW: 3, minH: 4 },
// //   { i: "output_donut",x: 9, y: 2, w: 3, h: 5, minW: 3, minH: 4 },
// //   { i: "scorecard",   x: 0, y: 7, w: 12, h: 5, minW: 8, minH: 4 },
// // ];

// // interface AppState {
// //   // ── Theme ──────────────────────────────────────────────────────────────────
// //   theme: Theme;
// //   toggleTheme: () => void;

// //   // ── Navigation ─────────────────────────────────────────────────────────────
// //   activeTab: Tab;
// //   setActiveTab: (t: Tab) => void;

// //   // ── Cross-filters ──────────────────────────────────────────────────────────
// //   filters: GlobalFilters;
// //   setFilter: (key: keyof GlobalFilters, value: string) => void;
// //   clearFilters: () => void;
// //   activeFilterCount: () => number;

// //   // ── Sidebar ────────────────────────────────────────────────────────────────
// //   sidebarCollapsed: boolean;
// //   toggleSidebar: () => void;

// //   // ── Copilot ────────────────────────────────────────────────────────────────
// //   copilotOpen: boolean;
// //   toggleCopilot: () => void;
// //   copilotMode: CopilotMode;
// //   setCopilotMode: (m: CopilotMode) => void;

// //   // ── KPI Modal ──────────────────────────────────────────────────────────────
// //   kpiModal: string | null;
// //   openKpiModal: (id: string) => void;
// //   closeKpiModal: () => void;

// //   // ── Command Palette ────────────────────────────────────────────────────────
// //   commandPaletteOpen: boolean;
// //   openCommandPalette: () => void;
// //   closeCommandPalette: () => void;

// //   // ── Context Menu ───────────────────────────────────────────────────────────
// //   contextMenu: ContextMenuState;
// //   openContextMenu: (x: number, y: number, items: ContextMenuItem[], context?: Record<string, unknown>) => void;
// //   closeContextMenu: () => void;

// //   // ── Widget System ──────────────────────────────────────────────────────────
// //   widgetLayouts: Record<string, WidgetLayout[]>;
// //   updateWidgetLayout: (tab: string, layouts: WidgetLayout[]) => void;
// //   resetWidgetLayout: (tab: string) => void;
// //   widgetEditMode: boolean;
// //   toggleWidgetEditMode: () => void;
// //   // LLM-generated widgets added to palette
// //   dynamicWidgets: { id: string; title: string; chart: unknown; tab: Tab }[];
// //   addDynamicWidget: (w: { id: string; title: string; chart: unknown; tab: Tab }) => void;

// //   // ── WebSocket ──────────────────────────────────────────────────────────────
// //   wsConnected: boolean;
// //   setWsConnected: (v: boolean) => void;
// //   liveAnomalies: unknown[];
// //   pushLiveAnomaly: (a: unknown) => void;
// // }

// // const DEFAULT_FILTERS: GlobalFilters = { channel: "", inputType: "", language: "", status: "" };

// // export const useAppStore = create<AppState>()(
// //   persist(
// //     (set, get) => ({
// //       // ── Theme ────────────────────────────────────────────────────────────────
// //       theme: "dark",
// //       toggleTheme: () => set((s) => ({ theme: s.theme === "dark" ? "light" : "dark" })),

// //       // ── Navigation ───────────────────────────────────────────────────────────
// //       activeTab: "executive",
// //       setActiveTab: (activeTab) => set({ activeTab }),

// //       // ── Filters ──────────────────────────────────────────────────────────────
// //       filters: DEFAULT_FILTERS,
// //       setFilter: (key, value) => set((s) => ({ filters: { ...s.filters, [key]: value } })),
// //       clearFilters: () => set({ filters: DEFAULT_FILTERS }),
// //       activeFilterCount: () => {
// //         const f = get().filters;
// //         return Object.values(f).filter(Boolean).length;
// //       },

// //       // ── Sidebar ───────────────────────────────────────────────────────────────
// //       sidebarCollapsed: false,
// //       toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),

// //       // ── Copilot ───────────────────────────────────────────────────────────────
// //       copilotOpen: false,
// //       toggleCopilot: () => set((s) => ({ copilotOpen: !s.copilotOpen })),
// //       copilotMode: "analytics",
// //       setCopilotMode: (copilotMode) => set({ copilotMode }),

// //       // ── KPI Modal ─────────────────────────────────────────────────────────────
// //       kpiModal: null,
// //       openKpiModal: (id) => set({ kpiModal: id }),
// //       closeKpiModal: () => set({ kpiModal: null }),

// //       // ── Command Palette ───────────────────────────────────────────────────────
// //       commandPaletteOpen: false,
// //       openCommandPalette: () => set({ commandPaletteOpen: true }),
// //       closeCommandPalette: () => set({ commandPaletteOpen: false }),

// //       // ── Context Menu ──────────────────────────────────────────────────────────
// //       contextMenu: { open: false, x: 0, y: 0, items: [] },
// //       openContextMenu: (x, y, items, context) => set({ contextMenu: { open: true, x, y, items, context } }),
// //       closeContextMenu: () => set((s) => ({ contextMenu: { ...s.contextMenu, open: false } })),

// //       // ── Widget System ─────────────────────────────────────────────────────────
// //       widgetLayouts: { executive: DEFAULT_EXECUTIVE_LAYOUT },
// //       updateWidgetLayout: (tab, layouts) =>
// //         set((s) => ({ widgetLayouts: { ...s.widgetLayouts, [tab]: layouts } })),
// //       resetWidgetLayout: (tab) =>
// //         set((s) => ({
// //           widgetLayouts: {
// //             ...s.widgetLayouts,
// //             [tab]: tab === "executive" ? DEFAULT_EXECUTIVE_LAYOUT : s.widgetLayouts[tab],
// //           },
// //         })),
// //       widgetEditMode: false,
// //       toggleWidgetEditMode: () => set((s) => ({ widgetEditMode: !s.widgetEditMode })),
// //       dynamicWidgets: [],
// //       addDynamicWidget: (w) =>
// //         set((s) => ({ dynamicWidgets: [...s.dynamicWidgets.filter(x => x.id !== w.id), w] })),

// //       // ── WebSocket ─────────────────────────────────────────────────────────────
// //       wsConnected: false,
// //       setWsConnected: (v) => set({ wsConnected: v }),
// //       liveAnomalies: [],
// //       pushLiveAnomaly: (a) =>
// //         set((s) => ({ liveAnomalies: [a, ...s.liveAnomalies.slice(0, 9)] })),
// //     }),
// //     {
// //       name: "frammer-app-store",
// //       // Only persist layout + theme + tab (not transient UI state)
// //       partialize: (s) => ({
// //         theme: s.theme,
// //         widgetLayouts: s.widgetLayouts,
// //         sidebarCollapsed: s.sidebarCollapsed,
// //         dynamicWidgets: s.dynamicWidgets,
// //       }),
// //     }
// //   )
// // );
// import { create } from "zustand";
// import { persist } from "zustand/middleware";

// export type Theme = "dark" | "light";
// export type Tab =
//   | "executive" | "trends" | "channels" | "funnel"
//   | "explorer"  | "health"  | "intel"   | "knowledge";

// export type CopilotMode = "analytics" | "definitions" | "quality" | "web";

// export interface GlobalFilters {
//   channel: string;
//   inputType: string;
//   language: string;
//   status: string;
// }

// export interface WidgetLayout {
//   i: string;
//   x: number; y: number;
//   w: number; h: number;
//   minW?: number; minH?: number;
//   static?: boolean;
// }

// export interface ContextMenuItem {
//   label: string;
//   icon: string;
//   action: string;
//   data?: Record<string, unknown>;
//   divider?: boolean;
// }

// export interface ContextMenuState {
//   open: boolean;
//   x: number;
//   y: number;
//   items: ContextMenuItem[];
//   context?: Record<string, unknown>;
// }

// const DEFAULT_EXECUTIVE_LAYOUT: WidgetLayout[] = [
//   { i: "pcr",          x: 0, y: 0, w: 3, h: 2, minW: 2, minH: 2 },
//   { i: "created",      x: 3, y: 0, w: 3, h: 2, minW: 2, minH: 2 },
//   { i: "car",          x: 6, y: 0, w: 3, h: 2, minW: 2, minH: 2 },
//   { i: "pyr",          x: 9, y: 0, w: 3, h: 2, minW: 2, minH: 2 },
//   { i: "trend_chart",  x: 0, y: 2, w: 6, h: 5, minW: 4, minH: 4 },
//   { i: "input_donut",  x: 6, y: 2, w: 3, h: 5, minW: 3, minH: 4 },
//   { i: "output_donut", x: 9, y: 2, w: 3, h: 5, minW: 3, minH: 4 },
//   { i: "scorecard",    x: 0, y: 7, w: 12, h: 5, minW: 8, minH: 4 },
// ];

// export const WIDGET_CATALOG = [
//   { id: "pcr",          title: "Overall PCR",       icon: "◈", tab: "executive" as Tab },
//   { id: "created",      title: "Total Created",     icon: "▲", tab: "executive" as Tab },
//   { id: "car",          title: "CAR Overall",       icon: "✦", tab: "executive" as Tab },
//   { id: "pyr",          title: "PYR Average",       icon: "⬡", tab: "executive" as Tab },
//   { id: "trend_chart",  title: "Trend Chart",       icon: "📈", tab: "executive" as Tab },
//   { id: "input_donut",  title: "Input Mix",         icon: "⊕", tab: "executive" as Tab },
//   { id: "output_donut", title: "Output Mix",        icon: "⊗", tab: "executive" as Tab },
//   { id: "scorecard",    title: "Channel Scorecard", icon: "⊞", tab: "executive" as Tab },
// ];

// const DEFAULT_ACTIVE_WIDGETS: Record<string, string[]> = {
//   executive: ["pcr","created","car","pyr","trend_chart","input_donut","output_donut","scorecard"],
// };

// interface AppState {
//   theme: Theme;
//   toggleTheme: () => void;

//   activeTab: Tab;
//   setActiveTab: (t: Tab) => void;

//   filters: GlobalFilters;
//   setFilter: (key: keyof GlobalFilters, value: string) => void;
//   clearFilters: () => void;
//   activeFilterCount: () => number;

//   sidebarCollapsed: boolean;
//   toggleSidebar: () => void;

//   copilotOpen: boolean;
//   toggleCopilot: () => void;
//   copilotMode: CopilotMode;
//   setCopilotMode: (m: CopilotMode) => void;

//   kpiModal: string | null;
//   openKpiModal: (id: string) => void;
//   closeKpiModal: () => void;

//   commandPaletteOpen: boolean;
//   openCommandPalette: () => void;
//   closeCommandPalette: () => void;

//   contextMenu: ContextMenuState;
//   openContextMenu: (x: number, y: number, items: ContextMenuItem[], context?: Record<string, unknown>) => void;
//   closeContextMenu: () => void;

//   // Widget system
//   widgetLayouts: Record<string, WidgetLayout[]>;
//   updateWidgetLayout: (tab: string, layouts: WidgetLayout[]) => void;
//   resetWidgetLayout: (tab: string) => void;
//   widgetEditMode: boolean;
//   toggleWidgetEditMode: () => void;
//   activeWidgets: Record<string, string[]>;
//   toggleWidget: (tab: string, widgetId: string) => void;
//   widgetPaletteOpen: boolean;
//   toggleWidgetPalette: () => void;
//   dynamicWidgets: { id: string; title: string; chart: unknown; tab: Tab }[];
//   addDynamicWidget: (w: { id: string; title: string; chart: unknown; tab: Tab }) => void;

//   // Live mode — user-controlled, determines if WS data updates dashboard
//   liveMode: boolean;
//   toggleLiveMode: () => void;

//   // Notifications mute
//   notificationsMuted: boolean;
//   toggleNotificationsMute: () => void;

//   // WS state
//   wsConnected: boolean;
//   setWsConnected: (v: boolean) => void;
//   liveAnomalies: unknown[];
//   pushLiveAnomaly: (a: unknown) => void;
//   clearLiveAnomalies: () => void;
// }

// const DEFAULT_FILTERS: GlobalFilters = { channel: "", inputType: "", language: "", status: "" };

// export const useAppStore = create<AppState>()(
//   persist(
//     (set, get) => ({
//       theme: "dark",
//       toggleTheme: () => set((s) => ({ theme: s.theme === "dark" ? "light" : "dark" })),

//       activeTab: "executive",
//       setActiveTab: (activeTab) => set({ activeTab }),

//       filters: DEFAULT_FILTERS,
//       setFilter: (key, value) => set((s) => ({ filters: { ...s.filters, [key]: value } })),
//       clearFilters: () => set({ filters: DEFAULT_FILTERS }),
//       activeFilterCount: () => Object.values(get().filters).filter(Boolean).length,

//       sidebarCollapsed: false,
//       toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),

//       copilotOpen: false,
//       toggleCopilot: () => set((s) => ({ copilotOpen: !s.copilotOpen })),
//       copilotMode: "analytics",
//       setCopilotMode: (copilotMode) => set({ copilotMode }),

//       kpiModal: null,
//       openKpiModal: (id) => set({ kpiModal: id }),
//       closeKpiModal: () => set({ kpiModal: null }),

//       commandPaletteOpen: false,
//       openCommandPalette: () => set({ commandPaletteOpen: true }),
//       closeCommandPalette: () => set({ commandPaletteOpen: false }),

//       contextMenu: { open: false, x: 0, y: 0, items: [] },
//       openContextMenu: (x, y, items, context) =>
//         set({ contextMenu: { open: true, x, y, items, context } }),
//       closeContextMenu: () =>
//         set((s) => ({ contextMenu: { ...s.contextMenu, open: false } })),

//       widgetLayouts: { executive: DEFAULT_EXECUTIVE_LAYOUT },
//       updateWidgetLayout: (tab, layouts) =>
//         set((s) => ({ widgetLayouts: { ...s.widgetLayouts, [tab]: layouts } })),
//       resetWidgetLayout: (tab) =>
//         set((s) => ({
//           widgetLayouts: { ...s.widgetLayouts, [tab]: tab === "executive" ? DEFAULT_EXECUTIVE_LAYOUT : s.widgetLayouts[tab] },
//           activeWidgets: { ...s.activeWidgets, [tab]: DEFAULT_ACTIVE_WIDGETS[tab] ?? s.activeWidgets[tab] },
//         })),
//       widgetEditMode: false,
//       toggleWidgetEditMode: () => set((s) => ({ widgetEditMode: !s.widgetEditMode })),
//       activeWidgets: DEFAULT_ACTIVE_WIDGETS,
//       toggleWidget: (tab, widgetId) =>
//         set((s) => {
//           const cur = s.activeWidgets[tab] ?? [];
//           return {
//             activeWidgets: {
//               ...s.activeWidgets,
//               [tab]: cur.includes(widgetId) ? cur.filter((id) => id !== widgetId) : [...cur, widgetId],
//             },
//           };
//         }),
//       widgetPaletteOpen: false,
//       toggleWidgetPalette: () => set((s) => ({ widgetPaletteOpen: !s.widgetPaletteOpen })),
//       dynamicWidgets: [],
//       addDynamicWidget: (w) =>
//         set((s) => ({ dynamicWidgets: [...s.dynamicWidgets.filter((x) => x.id !== w.id), w] })),

//       liveMode: true,
//       toggleLiveMode: () => set((s) => ({ liveMode: !s.liveMode })),

//       notificationsMuted: false,
//       toggleNotificationsMute: () => set((s) => ({ notificationsMuted: !s.notificationsMuted })),

//       wsConnected: false,
//       setWsConnected: (v) => set({ wsConnected: v }),
//       liveAnomalies: [],
//       pushLiveAnomaly: (a) =>
//         set((s) => ({ liveAnomalies: [a, ...s.liveAnomalies.slice(0, 9)] })),
//       clearLiveAnomalies: () => set({ liveAnomalies: [] }),
//     }),
//     {
//       name: "frammer-app-store-v2",
//       partialize: (s) => ({
//         theme: s.theme,
//         widgetLayouts: s.widgetLayouts,
//         activeWidgets: s.activeWidgets,
//         sidebarCollapsed: s.sidebarCollapsed,
//         dynamicWidgets: s.dynamicWidgets,
//         liveMode: s.liveMode,
//         notificationsMuted: s.notificationsMuted,
//       }),
//     }
//   )
// );

import { create } from "zustand";
import { persist,createJSONStorage, StateStorage} from "zustand/middleware";

export type Theme = "dark" | "light";
export type ThemePref = "dark" | "light" | "system";
export type BgStyle = "default" | "iridescent" | "mesh" | "custom";

export type Tab =
  | "executive" | "trends" | "channels" | "funnel"
  | "explorer"  | "health"  | "intel"   | "knowledge";
export type CopilotMode = "analytics" | "definitions" | "quality" | "web";

export interface GlobalFilters {
  channel: string; inputType: string; language: string; status: string;
}

export interface WidgetLayout {
  i: string; x: number; y: number; w: number; h: number;
  minW?: number; minH?: number; static?: boolean;
}

export interface ContextMenuItem {
  label: string; icon: string; action: string;
  data?: Record<string, unknown>; divider?: boolean;
}

export interface ContextMenuState {
  open: boolean; x: number; y: number;
  items: ContextMenuItem[]; context?: Record<string, unknown>;
}

// ── Notification / Alert ───────────────────────────────────────────────────
export interface AppNotification {
  id: string;          // fingerprint hash — prevents duplicates
  severity: "critical" | "warning" | "info";
  metric: string;
  message: string;
  month: string;
  source: string;
  ts: string;          // ISO timestamp
  seen: boolean;       // has user opened notification panel?
}

const DEFAULT_EXECUTIVE_LAYOUT: WidgetLayout[] = [
  { i: "pcr",          x: 0,  y: 0, w: 3, h: 2, minW: 2, minH: 2 },
  { i: "created",      x: 3,  y: 0, w: 3, h: 2, minW: 2, minH: 2 },
  { i: "car",          x: 6,  y: 0, w: 3, h: 2, minW: 2, minH: 2 },
  { i: "pyr",          x: 9,  y: 0, w: 3, h: 2, minW: 2, minH: 2 },
  { i: "trend_chart",  x: 0,  y: 2, w: 6, h: 5, minW: 4, minH: 4 },
  { i: "input_donut",  x: 6,  y: 2, w: 3, h: 5, minW: 3, minH: 4 },
  { i: "output_donut", x: 9,  y: 2, w: 3, h: 5, minW: 3, minH: 4 },
  { i: "scorecard",    x: 0,  y: 7, w: 12, h: 5, minW: 8, minH: 4 },
];

export const WIDGET_CATALOG = [
  { id: "pcr",          title: "Overall PCR",       icon: "◈", tab: "executive" as Tab, description: "Publish Conversion Rate" },
  { id: "created",      title: "Total Created",     icon: "▲", tab: "executive" as Tab, description: "AI-generated output count" },
  { id: "car",          title: "CAR Overall",       icon: "✦", tab: "executive" as Tab, description: "Content Amplification Ratio" },
  { id: "pyr",          title: "PYR Average",       icon: "⬡", tab: "executive" as Tab, description: "Processing Yield Rate" },
  { id: "uploaded",     title: "Total Uploaded",    icon: "⬆", tab: "executive" as Tab, description: "Pipeline entry count" },
  { id: "active_ch",    title: "Active Channels",   icon: "◎", tab: "executive" as Tab, description: "Channels with publishes" },
  { id: "unpublished",  title: "Unpublished Gap",   icon: "⚠", tab: "executive" as Tab, description: "Never-published outputs" },
  { id: "unknown_team", title: "Unknown Team",      icon: "?", tab: "executive" as Tab, description: "Data completeness signal" },
  { id: "trend_chart",  title: "Trend Chart",       icon: "📈", tab: "executive" as Tab, description: "12-month upload/create/publish" },
  { id: "input_donut",  title: "Input Mix",         icon: "⊕", tab: "executive" as Tab, description: "Uploads by content type" },
  { id: "output_donut", title: "Output Mix",        icon: "⊗", tab: "executive" as Tab, description: "Created outputs by type" },
  { id: "scorecard",    title: "Channel Scorecard", icon: "⊞", tab: "executive" as Tab, description: "Per-channel KPI table" },
];

const DEFAULT_ACTIVE_WIDGETS: Record<string, string[]> = {
  executive: ["pcr","created","car","pyr","uploaded","active_ch","unpublished","unknown_team","trend_chart","input_donut","output_donut","scorecard"],
};

const DEFAULT_FILTERS: GlobalFilters = { channel: "", inputType: "", language: "", status: "" };

// interface AppState {
//   theme: Theme; toggleTheme: () => void;
//   activeTab: Tab; setActiveTab: (t: Tab) => void;
//   filters: GlobalFilters;
//   setFilter: (key: keyof GlobalFilters, value: string) => void;
//   clearFilters: () => void;
//   activeFilterCount: () => number;
//   sidebarCollapsed: boolean; toggleSidebar: () => void;
//   copilotOpen: boolean; toggleCopilot: () => void;
//   copilotMode: CopilotMode; setCopilotMode: (m: CopilotMode) => void;
//   kpiModal: string | null; openKpiModal: (id: string) => void; closeKpiModal: () => void;
//   commandPaletteOpen: boolean; openCommandPalette: () => void; closeCommandPalette: () => void;
//   contextMenu: ContextMenuState;
//   openContextMenu: (x: number, y: number, items: ContextMenuItem[], ctx?: Record<string, unknown>) => void;
//   closeContextMenu: () => void;

//   // Widget system
//   widgetLayouts: Record<string, WidgetLayout[]>;
//   updateWidgetLayout: (tab: string, layouts: WidgetLayout[]) => void;
//   resetWidgetLayout: (tab: string) => void;
//   widgetEditMode: boolean; toggleWidgetEditMode: () => void;
//   activeWidgets: Record<string, string[]>;
//   toggleWidget: (tab: string, widgetId: string) => void;
//   widgetPaletteOpen: boolean; toggleWidgetPalette: () => void;
//   dynamicWidgets: { id: string; title: string; chart: unknown; tab: Tab }[];
//   addDynamicWidget: (w: { id: string; title: string; chart: unknown; tab: Tab }) => void;
//   setActiveWidgets: (tab: string, widgetIds: string[]) => void;
//   // Live mode
//   liveMode: boolean; toggleLiveMode: () => void;

//   // Notifications — deduplicated, seen-aware
//   notifications: AppNotification[];
//   notificationPanelOpen: boolean;
//   notificationsMuted: boolean;
//   pushNotification: (n: Omit<AppNotification, "id" | "ts" | "seen">) => void;
//   markAllSeen: () => void;
//   clearNotifications: () => void;
//   toggleNotificationPanel: () => void;
//   toggleNotificationsMute: () => void;
//   unseenCount: () => number;

//   // WS
//   wsConnected: boolean; setWsConnected: (v: boolean) => void;
// }
interface AppState {
  theme: Theme; toggleTheme: () => void; // Legacy
  
  // ── Appearance Engine ──────────────────────────────────────────────────────
  themePref: ThemePref; setThemePref: (t: ThemePref) => void;
  bgStyle: BgStyle; setBgStyle: (b: BgStyle) => void;
  customBgUrl: string | null; setCustomBgUrl: (url: string | null) => void;
  appearanceModalOpen: boolean; toggleAppearanceModal: () => void;

  activeTab: Tab; setActiveTab: (t: Tab) => void;
  filters: GlobalFilters;
  setFilter: (key: keyof GlobalFilters, value: string) => void;
  clearFilters: () => void;
  activeFilterCount: () => number;
  sidebarCollapsed: boolean; toggleSidebar: () => void;
  copilotOpen: boolean; toggleCopilot: () => void;
  copilotMode: CopilotMode; setCopilotMode: (m: CopilotMode) => void;
  kpiModal: string | null; openKpiModal: (id: string) => void; closeKpiModal: () => void;
  commandPaletteOpen: boolean; openCommandPalette: () => void; closeCommandPalette: () => void;
  contextMenu: ContextMenuState;
  openContextMenu: (x: number, y: number, items: ContextMenuItem[], ctx?: Record<string, unknown>) => void;
  closeContextMenu: () => void;

  // Widget system
  widgetLayouts: Record<string, WidgetLayout[]>;
  updateWidgetLayout: (tab: string, layouts: WidgetLayout[]) => void;
  resetWidgetLayout: (tab: string) => void;
  widgetEditMode: boolean; toggleWidgetEditMode: () => void;
  activeWidgets: Record<string, string[]>;
  toggleWidget: (tab: string, widgetId: string) => void;
  widgetPaletteOpen: boolean; toggleWidgetPalette: () => void;
  dynamicWidgets: { id: string; title: string; chart: unknown; tab: Tab }[];
  addDynamicWidget: (w: { id: string; title: string; chart: unknown; tab: Tab }) => void;
  setActiveWidgets: (tab: string, widgetIds: string[]) => void;

  // Live mode
  liveMode: boolean; toggleLiveMode: () => void;

  // Notifications — deduplicated, seen-aware
  notifications: AppNotification[];
  notificationPanelOpen: boolean;
  notificationsMuted: boolean;
  pushNotification: (n: Omit<AppNotification, "id" | "ts" | "seen">) => void;
  markAllSeen: () => void;
  clearNotifications: () => void;
  toggleNotificationPanel: () => void;
  toggleNotificationsMute: () => void;
  unseenCount: () => number;

  // WS
  wsConnected: boolean; setWsConnected: (v: boolean) => void;
}

const noopStorage: StateStorage = {
  getItem: () => null,
  setItem: () => {},
  removeItem: () => {},
};

const storage = createJSONStorage(() => {
  if (typeof window === "undefined") return noopStorage;
  return window.localStorage;
});

// Simple fingerprint to deduplicate identical alerts safely
function fingerprint(metric: string, message: string, month: string): string {
  // Defensive check: If message is undefined/null, fallback to empty string
  const safeMessage = message || "Unknown event";
  return `${metric}::${month}::${safeMessage.slice(0, 60)}`;
}

// export const useAppStore = create<AppState>()(
//   persist(
//     (set, get) => ({
//       theme: "dark",
//       toggleTheme: () => set(s => ({ theme: s.theme === "dark" ? "light" : "dark" })),

//       activeTab: "executive",
//       setActiveTab: t => set({ activeTab: t }),

//       filters: DEFAULT_FILTERS,
//       setFilter: (key, value) => set(s => ({ filters: { ...s.filters, [key]: value } })),
//       clearFilters: () => set({ filters: DEFAULT_FILTERS }),
//       activeFilterCount: () => Object.values(get().filters).filter(Boolean).length,

//       sidebarCollapsed: false,
//       toggleSidebar: () => set(s => ({ sidebarCollapsed: !s.sidebarCollapsed })),

//       copilotOpen: false,
//       toggleCopilot: () => set(s => ({ copilotOpen: !s.copilotOpen })),
//       copilotMode: "analytics",
//       setCopilotMode: m => set({ copilotMode: m }),

//       kpiModal: null,
//       openKpiModal: id => set({ kpiModal: id }),
//       closeKpiModal: () => set({ kpiModal: null }),

//       commandPaletteOpen: false,
//       openCommandPalette: () => set({ commandPaletteOpen: true }),
//       closeCommandPalette: () => set({ commandPaletteOpen: false }),

//       contextMenu: { open: false, x: 0, y: 0, items: [] },
//       openContextMenu: (x, y, items, ctx) => set({ contextMenu: { open: true, x, y, items, context: ctx } }),
//       closeContextMenu: () => set(s => ({ contextMenu: { ...s.contextMenu, open: false } })),

//       // Widget system
//       widgetLayouts: { executive: DEFAULT_EXECUTIVE_LAYOUT },
//       updateWidgetLayout: (tab, layouts) => set(s => ({ widgetLayouts: { ...s.widgetLayouts, [tab]: layouts } })),
//       resetWidgetLayout: tab => set(s => ({
//         widgetLayouts: { ...s.widgetLayouts, [tab]: tab === "executive" ? DEFAULT_EXECUTIVE_LAYOUT : s.widgetLayouts[tab] },
//         activeWidgets: { ...s.activeWidgets, [tab]: DEFAULT_ACTIVE_WIDGETS[tab] ?? s.activeWidgets[tab] },
//       })),
//       widgetEditMode: false,
//       toggleWidgetEditMode: () => set(s => ({ widgetEditMode: !s.widgetEditMode })),
//       activeWidgets: DEFAULT_ACTIVE_WIDGETS,
//       toggleWidget: (tab, widgetId) => set(s => {
//         const cur = s.activeWidgets[tab] ?? [];
//         return {
//           activeWidgets: {
//             ...s.activeWidgets,
//             [tab]: cur.includes(widgetId) ? cur.filter(id => id !== widgetId) : [...cur, widgetId],
//           },
//         };
//       }),
//       widgetPaletteOpen: false,
//       setActiveWidgets: (tab, widgetIds) => set(s => ({
//         activeWidgets: { ...s.activeWidgets, [tab]: widgetIds },
//       })),
//       toggleWidgetPalette: () => set(s => ({ widgetPaletteOpen: !s.widgetPaletteOpen })),
//       dynamicWidgets: [],
//       addDynamicWidget: w => set(s => ({ dynamicWidgets: [...s.dynamicWidgets.filter(x => x.id !== w.id), w] })),

//       // Live mode
//       liveMode: true,
//       toggleLiveMode: () => set(s => ({ liveMode: !s.liveMode })),

//       // Notifications
//       notifications: [],
//       notificationPanelOpen: false,
//       notificationsMuted: false,
//       pushNotification: n => set(s => {
//         const id = fingerprint(n.metric, n.message, n.month);
//         // Deduplicate — don't add if same fingerprint already exists
//         if (s.notifications.some(x => x.id === id)) return {};
//         const notif: AppNotification = {
//           ...n, id, ts: new Date().toISOString(), seen: false,
//         };
//         return { notifications: [notif, ...s.notifications.slice(0, 49)] };
//       }),
//       markAllSeen: () => set(s => ({
//         notifications: s.notifications.map(n => ({ ...n, seen: true })),
//         notificationPanelOpen: false,
//       })),
//       clearNotifications: () => set({ notifications: [] }),
//       toggleNotificationPanel: () => set(s => {
//         const opening = !s.notificationPanelOpen;
//         return {
//           notificationPanelOpen: opening,
//           // Mark all seen when opening the panel
//           notifications: opening
//             ? s.notifications.map(n => ({ ...n, seen: true }))
//             : s.notifications,
//         };
//       }),
//       toggleNotificationsMute: () => set(s => ({ notificationsMuted: !s.notificationsMuted })),
//       unseenCount: () => get().notifications.filter(n => !n.seen).length,

//       // WS
//       wsConnected: false,
//       setWsConnected: v => set({ wsConnected: v }),
//     }),
//     {
//       name: "frammer-app-store-v3",
//       storage,
//       partialize: s => ({
//         theme: s.theme,
//         widgetLayouts: s.widgetLayouts,
//         activeWidgets: s.activeWidgets,
//         sidebarCollapsed: s.sidebarCollapsed,
//         dynamicWidgets: s.dynamicWidgets,
//         liveMode: s.liveMode,
//         notificationsMuted: s.notificationsMuted,
//         notifications: s.notifications.slice(0, 20), // persist last 20
//       }),
//     }
//   )
// );
export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      theme: "dark",
      toggleTheme: () => set((s) => ({ theme: s.theme === "dark" ? "light" : "dark" })),

      // ── Appearance Engine ──────────────────────────────────────────────────
      themePref: "system",
      setThemePref: (t) => set({ themePref: t }),
      bgStyle: "default",
      setBgStyle: (b) => set({ bgStyle: b }),
      customBgUrl: null,
      setCustomBgUrl: (url) => set({ customBgUrl: url }),
      appearanceModalOpen: false,
      toggleAppearanceModal: () => set((s) => ({ appearanceModalOpen: !s.appearanceModalOpen })),

      activeTab: "executive",
      setActiveTab: (t) => set({ activeTab: t }),

      filters: DEFAULT_FILTERS,
      setFilter: (key, value) => set((s) => ({ filters: { ...s.filters, [key]: value } })),
      clearFilters: () => set({ filters: DEFAULT_FILTERS }),
      activeFilterCount: () => Object.values(get().filters).filter(Boolean).length,

      sidebarCollapsed: false,
      toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),

      copilotOpen: false,
      toggleCopilot: () => set((s) => ({ copilotOpen: !s.copilotOpen })),
      copilotMode: "analytics",
      setCopilotMode: (m) => set({ copilotMode: m }),

      kpiModal: null,
      openKpiModal: (id) => set({ kpiModal: id }),
      closeKpiModal: () => set({ kpiModal: null }),

      commandPaletteOpen: false,
      openCommandPalette: () => set({ commandPaletteOpen: true }),
      closeCommandPalette: () => set({ commandPaletteOpen: false }),

      contextMenu: { open: false, x: 0, y: 0, items: [] },
      openContextMenu: (x, y, items, ctx) => set({ contextMenu: { open: true, x, y, items, context: ctx } }),
      closeContextMenu: () => set((s) => ({ contextMenu: { ...s.contextMenu, open: false } })),

      // Widget system
      widgetLayouts: { executive: DEFAULT_EXECUTIVE_LAYOUT },
      updateWidgetLayout: (tab, layouts) => set((s) => ({ widgetLayouts: { ...s.widgetLayouts, [tab]: layouts } })),
      resetWidgetLayout: (tab) => set((s) => ({
        widgetLayouts: { ...s.widgetLayouts, [tab]: tab === "executive" ? DEFAULT_EXECUTIVE_LAYOUT : s.widgetLayouts[tab] },
        activeWidgets: { ...s.activeWidgets, [tab]: DEFAULT_ACTIVE_WIDGETS[tab] ?? s.activeWidgets[tab] },
      })),
      widgetEditMode: false,
      toggleWidgetEditMode: () => set((s) => ({ widgetEditMode: !s.widgetEditMode })),
      activeWidgets: DEFAULT_ACTIVE_WIDGETS,
      toggleWidget: (tab, widgetId) => set((s) => {
        const cur = s.activeWidgets[tab] ?? [];
        return {
          activeWidgets: {
            ...s.activeWidgets,
            [tab]: cur.includes(widgetId) ? cur.filter((id) => id !== widgetId) : [...cur, widgetId],
          },
        };
      }),
      widgetPaletteOpen: false,
      setActiveWidgets: (tab, widgetIds) => set((s) => ({
        activeWidgets: { ...s.activeWidgets, [tab]: widgetIds },
      })),
      toggleWidgetPalette: () => set((s) => ({ widgetPaletteOpen: !s.widgetPaletteOpen })),
      dynamicWidgets: [],
      addDynamicWidget: (w) => set((s) => ({ dynamicWidgets: [...s.dynamicWidgets.filter((x) => x.id !== w.id), w] })),

      // Live mode
      liveMode: true,
      toggleLiveMode: () => set((s) => ({ liveMode: !s.liveMode })),

      // Notifications
      notifications: [],
      notificationPanelOpen: false,
      notificationsMuted: false,
      pushNotification: (n) => set((s) => {
        const id = fingerprint(n.metric, n.message, n.month);
        if (s.notifications.some((x) => x.id === id)) return {};
        const notif: AppNotification = { ...n, id, ts: new Date().toISOString(), seen: false };
        return { notifications: [notif, ...s.notifications.slice(0, 49)] };
      }),
      markAllSeen: () => set((s) => ({
        notifications: s.notifications.map((n) => ({ ...n, seen: true })),
        notificationPanelOpen: false,
      })),
      clearNotifications: () => set({ notifications: [] }),
      toggleNotificationPanel: () => set((s) => {
        const opening = !s.notificationPanelOpen;
        return {
          notificationPanelOpen: opening,
          notifications: opening ? s.notifications.map((n) => ({ ...n, seen: true })) : s.notifications,
        };
      }),
      toggleNotificationsMute: () => set((s) => ({ notificationsMuted: !s.notificationsMuted })),
      unseenCount: () => get().notifications.filter((n) => !n.seen).length,

      // WS
      wsConnected: false,
      setWsConnected: (v) => set({ wsConnected: v }),
    }),
    {
      name: "frammer-app-store-v3",
      storage,
      partialize: (s) => ({
        themePref: s.themePref,
        bgStyle: s.bgStyle,
        customBgUrl: s.customBgUrl,
        widgetLayouts: s.widgetLayouts,
        activeWidgets: s.activeWidgets,
        sidebarCollapsed: s.sidebarCollapsed,
        dynamicWidgets: s.dynamicWidgets,
        liveMode: s.liveMode,
        notificationsMuted: s.notificationsMuted,
        notifications: s.notifications.slice(0, 20),
      }),
    }
  )
);