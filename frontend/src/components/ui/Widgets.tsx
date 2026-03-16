import React from "react";
import { InfoButton } from "./KpiModal";

// ── Stat Widget (tall card with big number) ──────────────────────────────────
interface StatWidgetProps {
  label: string;
  value: string | number;
  sub?: string;
  color?: string;
  gradient?: string;
  kpiId?: string;
  tag?: { text: string; type: "good" | "bad" | "warn" };
  icon?: string;
}

export function StatWidget({ label, value, sub, color = "var(--tx)", gradient, kpiId, tag, icon }: StatWidgetProps) {
  return (
    <div
      className="flex items-stretch rounded-[var(--rl)] overflow-hidden relative"
      style={{
        background: "var(--card)",
        border: "1px solid var(--bd)",
        boxShadow: "var(--shc)",
        transition: "border-color .25s, transform .25s",
      }}
      onMouseEnter={e => (e.currentTarget.style.transform = "translateY(-3px)")}
      onMouseLeave={e => (e.currentTarget.style.transform = "")}
    >
      <div
        className="absolute top-0 left-0 right-0 h-[2px] z-10"
        style={{ background: gradient || "linear-gradient(90deg,var(--acc),var(--acc2))" }}
      />
      <div className="flex-1 p-5 flex flex-col justify-between">
        <div
          className="text-[9px] font-semibold uppercase tracking-[.12em] font-mono mb-2"
          style={{ color: "var(--tx3)" }}
        >
          {label} {kpiId && <InfoButton kpiId={kpiId} />}
        </div>
        <div
          className="text-[28px] font-bold leading-none mb-1"
          style={{ color, fontFamily: "var(--fm)", letterSpacing: "-1px" }}
        >
          {value}
        </div>
        {sub && <div className="text-[10px]" style={{ color: "var(--tx2)" }}>{sub}</div>}
        {tag && (
          <span
            className="inline-block mt-2 text-[8px] font-mono font-semibold px-2 py-[2px] rounded-md"
            style={{
              background: tag.type === "good" ? "rgba(16,185,129,.15)" : tag.type === "bad" ? "rgba(232,54,106,.15)" : "rgba(245,158,11,.15)",
              color: tag.type === "good" ? "#6ee7b7" : tag.type === "bad" ? "#fca5a5" : "#fde68a",
              border: `1px solid ${tag.type === "good" ? "rgba(16,185,129,.3)" : tag.type === "bad" ? "rgba(232,54,106,.3)" : "rgba(245,158,11,.3)"}`,
            }}
          >
            {tag.text}
          </span>
        )}
      </div>
      {icon && (
        <div
          className="w-[90px] flex items-center justify-center text-[28px]"
          style={{ borderLeft: "1px solid var(--bd)", background: "rgba(0,0,0,.12)" }}
        >
          {icon}
        </div>
      )}
    </div>
  );
}

// ── Accent Widget (pink/accent glowing card) ─────────────────────────────────
interface AccentWidgetProps {
  label: string;
  value: string | number;
  sub?: string;
  kpiId?: string;
}
export function AccentWidget({ label, value, sub, kpiId }: AccentWidgetProps) {
  return (
    <div
      className="p-5 rounded-[var(--rl)] relative overflow-hidden"
      style={{
        background: "linear-gradient(135deg,rgba(232,54,106,.16),rgba(232,54,106,.03))",
        border: "1px solid rgba(232,54,106,.28)",
        boxShadow: "0 0 24px rgba(232,54,106,.12)",
      }}
    >
      <div className="text-[9px] font-semibold uppercase tracking-[.12em] font-mono mb-2" style={{ color: "rgba(255,107,157,.6)" }}>
        {label} {kpiId && <InfoButton kpiId={kpiId} />}
      </div>
      <div className="text-[28px] font-bold leading-none font-mono mb-1" style={{ color: "var(--acc2)", letterSpacing: "-1px" }}>
        {value}
      </div>
      {sub && <div className="text-[10px]" style={{ color: "rgba(232,54,106,.6)" }}>{sub}</div>}
    </div>
  );
}

// ── Progress bar row (DQ/Health dimension) ───────────────────────────────────
export function DimBar({
  label, value, max = 100, color = "var(--green)", fmt,
}: {
  label: string; value: number; max?: number; color?: string; fmt?: string;
}) {
  const pct = Math.min(100, (value / max) * 100);
  const display = fmt || value.toString();
  return (
    <div className="flex items-center gap-2">
      <div className="text-[9px] font-mono w-[155px] flex-shrink-0" style={{ color: "var(--tx2)" }}>{label}</div>
      <div className="flex-1 h-[5px] rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,.06)" }}>
        <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, background: color }} />
      </div>
      <div className="text-[9px] font-mono font-semibold w-[38px] text-right" style={{ color }}>{display}</div>
    </div>
  );
}

// ── Funnel row ────────────────────────────────────────────────────────────────
export function FunnelRow({
  label, value, max, color, pct,
}: {
  label: string; value: number; max: number; color: string; pct: string;
}) {
  const w = Math.max(4, (value / max) * 100);
  return (
    <div className="flex items-center gap-2">
      <div className="text-[9px] font-mono text-right w-[58px] flex-shrink-0" style={{ color: "var(--tx3)" }}>{label}</div>
      <div className="flex-1 h-[26px] rounded-md overflow-hidden" style={{ background: "rgba(255,255,255,.04)" }}>
        <div
          className="h-full rounded-md flex items-center pl-3 text-[9px] font-semibold font-mono whitespace-nowrap"
          style={{ width: `${w}%`, background: color, transition: "width .8s cubic-bezier(0.16,1,0.3,1)", color: "rgba(255,255,255,.9)" }}
        >
          {value.toLocaleString()}
        </div>
      </div>
      <div className="text-[9px] font-mono w-[44px] text-right" style={{ color: "var(--tx2)" }}>{pct}</div>
    </div>
  );
}
