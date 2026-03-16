import { create } from "zustand";

// ── Types ─────────────────────────────────────────────────────────────────────
export type Theme = "dark" | "light";
export type Tab =
  | "executive"
  | "trends"
  | "channels"
  | "funnel"
  | "explorer"
  | "health"
  | "intel"
  | "knowledge";

export interface GlobalFilters {
  channel: string;
  inputType: string;
  language: string;
  status: string;
}

interface AppState {
  // Theme
  theme: Theme;
  setTheme: (t: Theme) => void;
  toggleTheme: () => void;

  // Active tab
  activeTab: Tab;
  setActiveTab: (t: Tab) => void;

  // Cross-filters (clicking a chart element filters the whole dashboard)
  filters: GlobalFilters;
  setFilter: (key: keyof GlobalFilters, value: string) => void;
  clearFilters: () => void;

  // Sidebar collapse
  sidebarCollapsed: boolean;
  toggleSidebar: () => void;

  // Copilot
  copilotOpen: boolean;
  toggleCopilot: () => void;

  // Active copilot mode
  copilotMode: "analytics" | "definitions" | "quality";
  setCopilotMode: (m: "analytics" | "definitions" | "quality") => void;

  // KPI modal
  kpiModal: string | null;
  openKpiModal: (id: string) => void;
  closeKpiModal: () => void;
}

const DEFAULT_FILTERS: GlobalFilters = {
  channel: "",
  inputType: "",
  language: "",
  status: "",
};

export const useAppStore = create<AppState>((set, get) => ({
  theme: "dark",
  setTheme: (theme) => set({ theme }),
  toggleTheme: () => set((s) => ({ theme: s.theme === "dark" ? "light" : "dark" })),

  activeTab: "executive",
  setActiveTab: (activeTab) => set({ activeTab }),

  filters: DEFAULT_FILTERS,
  setFilter: (key, value) =>
    set((s) => ({ filters: { ...s.filters, [key]: value } })),
  clearFilters: () => set({ filters: DEFAULT_FILTERS }),

  sidebarCollapsed: false,
  toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),

  copilotOpen: false,
  toggleCopilot: () => set((s) => ({ copilotOpen: !s.copilotOpen })),

  copilotMode: "analytics",
  setCopilotMode: (copilotMode) => set({ copilotMode }),

  kpiModal: null,
  openKpiModal: (id) => set({ kpiModal: id }),
  closeKpiModal: () => set({ kpiModal: null }),
}));
