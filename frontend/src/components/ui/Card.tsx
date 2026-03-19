import React from "react";
import clsx from "clsx";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  noHover?: boolean;
  accentColor?: string;
  glowColor?: string;
  style?: React.CSSProperties;
}

export const Card = ({
  children,
  className,
  noHover = false,
  accentColor,
  glowColor,
  style,
}: CardProps) => (
  <div
    className={clsx("glass-card", noHover && "no-hover", className)}
    style={{
      ...style,
      ...(accentColor ? { "--CAL": accentColor } as React.CSSProperties : {}),
    }}
  >
    {accentColor && (
      <div
        className="absolute top-0 left-0 right-0 h-[2px] z-10 rounded-t"
        style={{ background: accentColor }}
      />
    )}
    {glowColor && (
      <div
        className="absolute inset-0 pointer-events-none rounded-[var(--rl)]"
        style={{ background: glowColor }}
      />
    )}
    {children}
  </div>
);

export const CardTitle = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <div
    className={clsx(
      "text-[9px] font-semibold uppercase tracking-[.14em] font-mono mb-1 flex items-center gap-[5px]",
      className
    )}
    style={{ color: "var(--tx3)" }}
  >
    {children}
  </div>
);

export const CardSub = ({
  children,
}: {
  children: React.ReactNode;
}) => (
  <div className="text-[11px] mb-4" style={{ color: "var(--tx2)" }}>
    {children}
  </div>
);
