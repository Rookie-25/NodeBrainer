"use client";
import { useEffect, useRef } from "react";
import { Toaster } from "react-hot-toast";
import { useAppStore } from "@/store/appStore";
import { Sidebar } from "@/components/layout/Sidebar";
import { TopBar } from "@/components/layout/TopBar";
import { CopilotSidebar } from "@/components/copilot/CopilotSidebar";
import { KpiModal } from "@/components/ui/KpiModal";
import ExecutiveTab from "@/components/dashboard/ExecutiveTab";
import TrendsTab from "@/components/dashboard/TrendsTab";
import ChannelsTab from "@/components/dashboard/ChannelsTab";
import FunnelTab from "@/components/dashboard/FunnelTab";
import ExplorerTab from "@/components/dashboard/ExplorerTab";
import HealthTab from "@/components/dashboard/HealthTab";
import { ContentIntelTab, KnowledgeGraphTab } from "@/components/dashboard/IntelKnowledgeTabs";

export default function Home() {
  const { theme, activeTab } = useAppStore();

  // Apply theme to <html>
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    document.documentElement.className = theme;
  }, [theme]);

  // Custom cursor
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const cx = useRef(0), cy = useRef(0);
  const rx = useRef(0), ry = useRef(0);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      cx.current = e.clientX;
      cy.current = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.left = `${e.clientX}px`;
        dotRef.current.style.top = `${e.clientY}px`;
      }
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
      if (ringRef.current) {
        ringRef.current.style.left = `${rx.current}px`;
        ringRef.current.style.top = `${ry.current}px`;
      }
      raf = requestAnimationFrame(tick);
    };
    tick();

    const onClick = (e: MouseEvent) => {
      const ripple = document.createElement("div");
      ripple.className = "ripple";
      ripple.style.left = `${e.clientX}px`;
      ripple.style.top = `${e.clientY}px`;
      document.body.appendChild(ripple);
      setTimeout(() => ripple.remove(), 800);
    };
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("click", onClick);
      cancelAnimationFrame(raf);
    };
  }, []);

  const TAB_COMPONENTS: Record<string, React.ReactNode> = {
    executive: <ExecutiveTab />,
    trends: <TrendsTab />,
    channels: <ChannelsTab />,
    funnel: <FunnelTab />,
    explorer: <ExplorerTab />,
    health: <HealthTab />,
    intel: <ContentIntelTab />,
    knowledge: <KnowledgeGraphTab />,
  };

  return (
    <>
      {/* Custom cursor */}
      <div id="cursor-dot" ref={dotRef} />
      <div id="cursor-ring" ref={ringRef} />

      {/* App shell */}
      <div
        className="flex w-full h-full relative overflow-hidden"
        style={{ fontFamily: "var(--fh)", background: "var(--bg)", color: "var(--tx)" }}
      >
        <Sidebar />

        {/* Main content */}
        <div className="flex flex-col flex-1 overflow-hidden min-w-0">
          <TopBar />
          <main
            className="flex-1 overflow-y-auto"
            style={{ padding: "24px 26px 28px" }}
          >
            {TAB_COMPONENTS[activeTab]}
          </main>
        </div>

        {/* Copilot sidebar */}
        <CopilotSidebar />
      </div>

      {/* KPI Modal */}
      <KpiModal />

      {/* Toast notifications */}
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: "rgba(4,8,18,.95)",
            border: "1px solid rgba(255,255,255,.1)",
            color: "#e2edff",
            fontFamily: "var(--fm)",
            fontSize: "11px",
          },
        }}
      />
    </>
  );
}
