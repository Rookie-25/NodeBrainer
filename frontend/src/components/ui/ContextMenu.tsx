"use client";
import { useEffect, useRef } from "react";
import { useAppStore } from "@/store/appStore";
import { downloadReport } from "@/lib/api";
import toast from "react-hot-toast";

export function ContextMenu() {
  const { contextMenu, closeContextMenu, setFilter, setActiveTab, toggleCopilot, setCopilotMode } = useAppStore();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) closeContextMenu();
    };
    const keyHandler = (e: KeyboardEvent) => { if (e.key === "Escape") closeContextMenu(); };
    if (contextMenu.open) {
      document.addEventListener("mousedown", handler);
      document.addEventListener("keydown", keyHandler);
    }
    return () => {
      document.removeEventListener("mousedown", handler);
      document.removeEventListener("keydown", keyHandler);
    };
  }, [contextMenu.open, closeContextMenu]);

  const handleAction = (action: string, data?: Record<string, unknown>) => {
    closeContextMenu();
    switch (action) {
      case "filter_channel":
        setFilter("channel", data?.channel as string || "");
        toast.success(`Filtered to Channel ${data?.channel}`);
        break;
      case "filter_input_type":
        setFilter("inputType", data?.inputType as string || "");
        toast.success(`Filtered to ${data?.inputType}`);
        break;
      case "drill_down":
        if (data?.tab) setActiveTab(data.tab as never);
        break;
      case "explain_metric":
        setCopilotMode("definitions");
        toggleCopilot();
        // Small delay to let copilot open
        setTimeout(() => {
          const event = new CustomEvent("copilot-prefill", { detail: { message: `Explain ${data?.metric || "this metric"}` } });
          window.dispatchEvent(event);
        }, 300);
        break;
      case "export_pdf":
        downloadReport();
        break;
      case "copy_value":
        navigator.clipboard.writeText(String(data?.value || ""));
        toast.success("Copied to clipboard");
        break;
      case "view_raw":
        setActiveTab("explorer");
        if (data?.filter_key && data?.filter_val) {
          setFilter(data.filter_key as never, data.filter_val as string);
        }
        break;
      case "view_anomalies":
        setActiveTab("health");
        break;
    }
  };

  if (!contextMenu.open) return null;

  // Smart position — keep menu inside viewport
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const menuWidth = 220;
  const menuHeight = contextMenu.items.length * 36 + 16;
  const x = contextMenu.x + menuWidth > vw ? contextMenu.x - menuWidth : contextMenu.x;
  const y = contextMenu.y + menuHeight > vh ? contextMenu.y - menuHeight : contextMenu.y;

  return (
    <div
      ref={ref}
      className="fixed z-[700] rounded-[12px] py-1 overflow-hidden"
      style={{
        left: x,
        top: y,
        minWidth: `${menuWidth}px`,
        background: "rgba(4,8,18,.97)",
        border: "1px solid rgba(255,255,255,.12)",
        boxShadow: "0 20px 40px rgba(0,0,0,.5), 0 0 0 1px rgba(255,255,255,.05)",
        animation: "panelIn .15s cubic-bezier(0.16,1,0.3,1)",
      }}
    >
      {contextMenu.items.map((item, i) => {
        if (item.divider) {
          return <div key={i} style={{ height: "1px", background: "rgba(255,255,255,.06)", margin: "3px 0" }} />;
        }
        return (
          <div
            key={i}
            onClick={() => handleAction(item.action, item.data)}
            className="flex items-center gap-3 px-3 py-[8px] cursor-pointer text-[11px] transition-all group"
            style={{ color: "var(--tx2)" }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLElement).style.background = "rgba(59,130,246,.12)";
              (e.currentTarget as HTMLElement).style.color = "var(--tx)";
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLElement).style.background = "transparent";
              (e.currentTarget as HTMLElement).style.color = "var(--tx2)";
            }}
          >
            <span className="w-5 text-center flex-shrink-0 text-[12px]">{item.icon}</span>
            <span className="flex-1">{item.label}</span>
          </div>
        );
      })}
    </div>
  );
}

// ── Helper: get standard chart context menu items ─────────────────────────────
export function getChartContextItems(
  opts: {
    clickedLabel?: string;
    clickedValue?: number;
    filterKey?: "channel" | "inputType";
    drillTab?: string;
    metric?: string;
  }
) {
  const items = [];

  if (opts.clickedLabel && opts.filterKey) {
    items.push({
      label: `Filter: ${opts.clickedLabel}`,
      icon: "⊛",
      action: opts.filterKey === "channel" ? "filter_channel" : "filter_input_type",
      data: opts.filterKey === "channel"
        ? { channel: opts.clickedLabel }
        : { inputType: opts.clickedLabel },
    });
  }

  if (opts.clickedValue !== undefined) {
    items.push({
      label: `Copy value: ${opts.clickedValue}`,
      icon: "⎘",
      action: "copy_value",
      data: { value: opts.clickedValue },
    });
  }

  items.push({ label: "", icon: "", action: "", divider: true });

  if (opts.metric) {
    items.push({
      label: `Explain ${opts.metric}`,
      icon: "✦",
      action: "explain_metric",
      data: { metric: opts.metric },
    });
  }

  if (opts.drillTab) {
    items.push({
      label: "Drill down",
      icon: "↓",
      action: "drill_down",
      data: { tab: opts.drillTab },
    });
  }

  items.push({ label: "", icon: "", action: "", divider: true });
  items.push({ label: "View raw data", icon: "⊞", action: "view_raw", data: {} });
  items.push({ label: "Export PDF report", icon: "⬇", action: "export_pdf", data: {} });

  return items;
}
