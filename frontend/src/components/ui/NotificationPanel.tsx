"use client";
import { useEffect, useRef } from "react";
import { useAppStore, AppNotification } from "@/store/appStore";

function timeAgo(iso: string): string {
  const diff = Math.floor((Date.now() - new Date(iso).getTime()) / 1000);
  if (diff < 60) return `${diff}s ago`;
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}

function NotifRow({ n }: { n: AppNotification }) {
  const bg   = n.severity === "critical" ? "rgba(239,68,68,.08)"  : "rgba(245,158,11,.08)";
  const bd   = n.severity === "critical" ? "rgba(239,68,68,.2)"   : "rgba(245,158,11,.2)";
  const col  = n.severity === "critical" ? "#fca5a5" : "#fde68a";
  const icon = n.severity === "critical" ? "🔴" : "🟡";

  return (
    <div
      className="flex items-start gap-2 px-4 py-3 transition-all"
      style={{
        background: n.seen ? "transparent" : bg,
        borderLeft: n.seen ? "2px solid transparent" : `2px solid ${col}`,
        borderBottom: "1px solid rgba(255,255,255,.05)",
      }}
    >
      <span className="text-[13px] flex-shrink-0 mt-[1px]">{icon}</span>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2 mb-[2px]">
          <span className="text-[10px] font-mono font-semibold" style={{ color: col }}>
            [{n.metric}]
          </span>
          <span className="text-[8px] font-mono flex-shrink-0" style={{ color: "var(--tx3)" }}>
            {timeAgo(n.ts)}
          </span>
        </div>
        <div className="text-[10px] leading-snug" style={{ color: "var(--tx2)" }}>
          {n.message}
        </div>
        <div className="flex items-center gap-2 mt-1">
          <span className="text-[7px] font-mono px-1.5 py-0.5 rounded-full" style={{ background: "rgba(255,255,255,.06)", color: "var(--tx3)" }}>
            {n.source}
          </span>
          <span className="text-[7px] font-mono" style={{ color: "var(--tx3)" }}>{n.month}</span>
        </div>
      </div>
    </div>
  );
}

export function NotificationPanel() {
  const {
    notificationPanelOpen, toggleNotificationPanel,
    notifications, markAllSeen, clearNotifications,
    notificationsMuted, toggleNotificationsMute,
    unseenCount,
  } = useAppStore();

  const ref = useRef<HTMLDivElement>(null);
  const unseen = unseenCount();

  useEffect(() => {
    if (!notificationPanelOpen) return;
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        toggleNotificationPanel();
      }
    };
    setTimeout(() => document.addEventListener("mousedown", handler), 50);
    return () => document.removeEventListener("mousedown", handler);
  }, [notificationPanelOpen, toggleNotificationPanel]);

  if (!notificationPanelOpen) return null;

  return (
    <div
      ref={ref}
      className="fixed z-[800] flex flex-col rounded-2xl overflow-hidden"
      style={{
        top: "62px",
        right: "16px",
        width: "360px",
        maxHeight: "520px",
        background: "rgba(4,8,18,.98)",
        border: "1px solid rgba(255,255,255,.12)",
        boxShadow: "0 24px 60px rgba(0,0,0,.6), 0 0 0 1px rgba(255,255,255,.04)",
        animation: "panelIn .2s cubic-bezier(0.16,1,0.3,1)",
      }}
    >
      {/* Header */}
      <div
        className="flex items-center justify-between px-4 py-3 flex-shrink-0"
        style={{ borderBottom: "1px solid rgba(255,255,255,.08)" }}
      >
        <div className="flex items-center gap-2">
          <span className="text-[13px] font-semibold" style={{ color: "var(--tx)" }}>Notifications</span>
          {unseen > 0 && (
            <span
              className="text-[8px] font-mono font-bold px-2 py-[1px] rounded-full"
              style={{ background: "#ef4444", color: "#fff" }}
            >
              {unseen} new
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          {notifications.length > 0 && (
            <button
              onClick={markAllSeen}
              className="text-[8px] font-mono px-2 py-1 rounded-lg cursor-pointer transition-all"
              style={{ background: "rgba(255,255,255,.06)", color: "var(--tx3)", border: "1px solid rgba(255,255,255,.08)" }}
            >
              Mark all seen
            </button>
          )}
          <button
            onClick={toggleNotificationsMute}
            className="text-[12px] cursor-pointer transition-all w-6 h-6 rounded-lg flex items-center justify-center"
            style={{
              background: notificationsMuted ? "rgba(100,116,139,.2)" : "rgba(255,255,255,.06)",
              border: "1px solid rgba(255,255,255,.08)",
            }}
            title={notificationsMuted ? "Unmute" : "Mute alerts"}
          >
            {notificationsMuted ? "🔕" : "🔔"}
          </button>
          {notifications.length > 0 && (
            <button
              onClick={clearNotifications}
              className="text-[8px] font-mono px-2 py-1 rounded-lg cursor-pointer"
              style={{ background: "rgba(239,68,68,.1)", color: "#fca5a5", border: "1px solid rgba(239,68,68,.2)" }}
            >
              Clear all
            </button>
          )}
        </div>
      </div>

      {/* Notification list */}
      <div className="flex-1 overflow-y-auto">
        {notifications.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 gap-2">
            <span className="text-[24px]">🔕</span>
            <span className="text-[11px]" style={{ color: "var(--tx3)" }}>No notifications yet</span>
            <span className="text-[9px] font-mono" style={{ color: "rgba(120,165,255,.3)" }}>
              {notificationsMuted ? "Alerts are muted" : "Live alerts will appear here"}
            </span>
          </div>
        ) : (
          notifications.map(n => <NotifRow key={n.id} n={n} />)
        )}
      </div>

      {/* Footer */}
      <div
        className="flex-shrink-0 px-4 py-2 text-[8px] font-mono"
        style={{ borderTop: "1px solid rgba(255,255,255,.06)", color: "var(--tx3)" }}
      >
        {notifications.length} alert{notifications.length !== 1 ? "s" : ""} · Duplicates suppressed · Right-click bell to open
      </div>
    </div>
  );
}
