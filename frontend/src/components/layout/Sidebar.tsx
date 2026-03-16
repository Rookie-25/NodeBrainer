"use client";
import { useAppStore, Tab } from "@/store/appStore";

interface NavItem {
  id: Tab;
  icon: string;
  label: string;
  badge?: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: "executive", icon: "◈", label: "Executive Summary" },
  { id: "trends", icon: "▲", label: "Usage & Trends" },
  { id: "channels", icon: "◎", label: "Channel / User" },
  { id: "funnel", icon: "⬦", label: "Publishing Funnel" },
  { id: "explorer", icon: "⊞", label: "Video Explorer" },
  { id: "health", icon: "♡", label: "Media Health", badge: "3" },
  { id: "intel", icon: "✦", label: "Content Intel" },
  { id: "knowledge", icon: "⬡", label: "Knowledge Graph" },
];

export function Sidebar() {
  const { activeTab, setActiveTab, sidebarCollapsed, toggleSidebar, toggleCopilot, toggleTheme, theme } = useAppStore();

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
      }}
    >
      {/* Ambient glow */}
      <div
        className="absolute pointer-events-none"
        style={{
          bottom: "-80px", right: "-80px", width: "220px", height: "220px",
          background: "radial-gradient(circle,rgba(232,54,106,.09) 0%,transparent 70%)",
        }}
      />

      {/* Brand */}
      <div
        onClick={toggleSidebar}
        className="flex items-center gap-3 cursor-pointer flex-shrink-0"
        style={{ padding: "18px 15px", borderBottom: "1px solid var(--bd)" }}
      >
        <div
          className="brand-logo relative flex-shrink-0 flex items-center justify-center font-extrabold text-white overflow-hidden"
          style={{
            width: "38px", height: "38px", borderRadius: "11px",
            background: "linear-gradient(135deg,var(--acc),#ff3060,var(--acc2))",
            fontSize: "17px", fontWeight: 800,
            boxShadow: "0 4px 18px rgba(232,54,106,.45),inset 0 1px 0 rgba(255,255,255,.2)",
          }}
        >
          F
        </div>
        {!sidebarCollapsed && (
          <div className="overflow-hidden">
            <div className="text-[13px] font-bold whitespace-nowrap" style={{ color: "var(--tx)", letterSpacing: "-.3px" }}>
              Frammer AI
            </div>
            <div className="text-[8px] font-mono uppercase tracking-[.15em] mt-[1px] whitespace-nowrap" style={{ color: "var(--tx3)" }}>
              Intelligence Dashboard
            </div>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto" style={{ padding: "7px 9px" }}>
        {!sidebarCollapsed && (
          <div className="text-[8px] font-mono uppercase tracking-[.16em] px-[7px] py-[7px] pb-1" style={{ color: "var(--tx3)" }}>
            Navigation
          </div>
        )}
        {NAV_ITEMS.map((item) => {
          const isActive = activeTab === item.id;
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
              onMouseEnter={e => !isActive && ((e.currentTarget as HTMLElement).style.background = "var(--sf2)")}
              onMouseLeave={e => !isActive && ((e.currentTarget as HTMLElement).style.background = "transparent")}
            >
              {isActive && (
                <div
                  className="absolute left-0"
                  style={{
                    top: "18%", bottom: "18%", width: "3px",
                    background: "var(--acc)", borderRadius: "0 3px 3px 0",
                    boxShadow: "0 0 9px var(--acc)",
                  }}
                />
              )}
              <span style={{ fontSize: "14px", width: "20px", textAlign: "center" }}>{item.icon}</span>
              {!sidebarCollapsed && (
                <>
                  <span>{item.label}</span>
                  {item.badge && (
                    <span
                      className="ml-auto font-mono text-[8px] font-bold px-[5px] py-[1px] rounded-full"
                      style={{ background: "var(--acc)", color: "#fff", boxShadow: "0 0 8px rgba(232,54,106,.5)" }}
                    >
                      {item.badge}
                    </span>
                  )}
                </>
              )}
            </div>
          );
        })}
      </nav>

      {/* Footer buttons */}
      <div style={{ padding: "14px 12px", borderTop: "1px solid var(--bd)" }}>
        {!sidebarCollapsed && (
          <div className="flex gap-2 mb-3">
            <button
              onClick={toggleTheme}
              className="flex-1 flex items-center justify-center gap-1 text-[9px] font-mono rounded-[9px] py-[7px] cursor-pointer transition-all"
              style={{ background: "var(--sf)", border: "1px solid var(--bd)", color: "var(--tx2)" }}
            >
              {theme === "dark" ? "☀" : "🌙"} {theme === "dark" ? "Light" : "Dark"}
            </button>
            <button
              onClick={toggleCopilot}
              className="flex-1 flex items-center justify-center gap-1 text-[9px] font-mono rounded-[9px] py-[7px] cursor-pointer transition-all"
              style={{ background: "var(--acc3)", border: "1px solid rgba(232,54,106,.25)", color: "var(--acc2)" }}
            >
              ✦ Copilot
            </button>
          </div>
        )}
        {!sidebarCollapsed && (
          <div className="text-[8px] font-mono leading-loose" style={{ color: "var(--tx3)" }}>
            <div>Client 1 · Mar 2025–Feb 2026</div>
            <div>14,918 videos · 18 channels</div>
          </div>
        )}
      </div>
    </aside>
  );
}
