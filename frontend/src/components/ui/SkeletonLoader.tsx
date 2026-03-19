import React from "react";

const shimmer = {
  background: "linear-gradient(90deg, rgba(255,255,255,.04) 25%, rgba(255,255,255,.09) 50%, rgba(255,255,255,.04) 75%)",
  backgroundSize: "200% 100%",
  animation: "shimmer 1.6s ease-in-out infinite",
} as React.CSSProperties;

// Inject shimmer keyframe once
if (typeof document !== "undefined") {
  const id = "frammer-shimmer-style";
  if (!document.getElementById(id)) {
    const s = document.createElement("style");
    s.id = id;
    s.textContent = `@keyframes shimmer{0%{background-position:200% 0}100%{background-position:-200% 0}}`;
    document.head.appendChild(s);
  }
}

// ── Primitive ────────────────────────────────────────────────────────────────
export function SkeletonBox({ h = "16px", w = "100%", radius = "6px", className = "" }: {
  h?: string; w?: string; radius?: string; className?: string;
}) {
  return (
    <div
      className={className}
      style={{ height: h, width: w, borderRadius: radius, ...shimmer, flexShrink: 0 }}
    />
  );
}

// ── Stat Card Skeleton ────────────────────────────────────────────────────────
export function StatCardSkeleton() {
  return (
    <div
      className="rounded-[var(--rl)] p-5 flex flex-col gap-3"
      style={{ background: "var(--card)", border: "1px solid var(--bd)", minHeight: "90px" }}
    >
      <SkeletonBox h="8px" w="60%" />
      <SkeletonBox h="32px" w="70%" />
      <SkeletonBox h="8px" w="45%" />
    </div>
  );
}

// ── Chart Skeleton ────────────────────────────────────────────────────────────
export function ChartSkeleton({ height = "220px" }: { height?: string }) {
  return (
    <div
      className="rounded-[var(--rl)] p-5"
      style={{ background: "var(--card)", border: "1px solid var(--bd)" }}
    >
      <SkeletonBox h="8px" w="40%" />
      <div className="mt-2 mb-4"><SkeletonBox h="8px" w="55%" /></div>
      <div
        className="rounded-lg flex items-end gap-1 overflow-hidden px-2 pb-2"
        style={{ height, background: "rgba(255,255,255,.02)" }}
      >
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className="flex-1 rounded-sm"
            style={{
              height: `${30 + Math.sin(i) * 25 + 20}%`,
              ...shimmer,
              opacity: 0.6 + (i % 3) * 0.15,
            }}
          />
        ))}
      </div>
    </div>
  );
}

// ── Table Skeleton ────────────────────────────────────────────────────────────
export function TableSkeleton({ rows = 6, cols = 6 }: { rows?: number; cols?: number }) {
  return (
    <div
      className="rounded-[var(--rl)] overflow-hidden"
      style={{ background: "var(--card)", border: "1px solid var(--bd)" }}
    >
      {/* Header */}
      <div
        className="flex gap-4 px-4 py-3"
        style={{ background: "rgba(0,0,0,.15)", borderBottom: "1px solid var(--bd)" }}
      >
        {Array.from({ length: cols }).map((_, i) => (
          <SkeletonBox key={i} h="7px" w={`${60 + i * 8}px`} />
        ))}
      </div>
      {/* Rows */}
      {Array.from({ length: rows }).map((_, ri) => (
        <div
          key={ri}
          className="flex gap-4 px-4 py-[10px]"
          style={{ borderBottom: "1px solid rgba(255,255,255,.04)" }}
        >
          {Array.from({ length: cols }).map((_, ci) => (
            <SkeletonBox key={ci} h="7px" w={`${50 + ci * 10}px`} />
          ))}
        </div>
      ))}
    </div>
  );
}

// ── Executive Tab Skeleton (full page) ────────────────────────────────────────
export function ExecutiveTabSkeleton() {
  return (
    <div className="flex flex-col gap-4">
      {/* Hero row */}
      <div className="grid grid-cols-4 gap-4">
        {[0, 1, 2, 3].map(i => <StatCardSkeleton key={i} />)}
      </div>
      {/* Context row */}
      <div className="grid grid-cols-4 gap-4">
        {[0, 1, 2, 3].map(i => <StatCardSkeleton key={i} />)}
      </div>
      {/* Charts row */}
      <div className="grid grid-cols-3 gap-4">
        <ChartSkeleton height="240px" />
        <ChartSkeleton height="240px" />
        <ChartSkeleton height="240px" />
      </div>
      {/* Table */}
      <TableSkeleton rows={6} cols={8} />
    </div>
  );
}
