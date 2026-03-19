"use client";
import { useAppStore } from "@/store/appStore";

interface Props {
  widgetId: string;
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Wrap any widget with this component.
 * In edit mode: shows a subtle crosshair handle + move cursor + drag indicator.
 * Out of edit mode: renders children transparently with zero overhead.
 */
export function EditableWidget({ widgetId, children, className, style }: Props) {
  const { widgetEditMode, toggleWidget, activeTab, activeWidgets } = useAppStore();
  const isActive = (activeWidgets[activeTab] ?? []).includes(widgetId);

  if (!widgetEditMode) {
    return (
      <div className={className} style={style}>
        {children}
      </div>
    );
  }

  return (
    <div
      className={className}
      style={{
        ...style,
        position: "relative",
        cursor: "move",
        outline: "1px dashed rgba(59,130,246,.35)",
        outlineOffset: "2px",
        borderRadius: "var(--rl)",
        userSelect: "none",
      }}
    >
      {children}

      {/* Top-left: move crosshair */}
      <div
        title="Drag to move"
        style={{
          position: "absolute",
          top: "6px",
          left: "6px",
          zIndex: 50,
          width: "20px",
          height: "20px",
          borderRadius: "5px",
          background: "rgba(59,130,246,.75)",
          border: "1px solid rgba(59,130,246,.9)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "move",
          boxShadow: "0 2px 8px rgba(0,0,0,.4)",
          fontSize: "10px",
          color: "#fff",
          backdropFilter: "blur(4px)",
        }}
      >
        ✛
      </div>

      {/* Top-right: hide/remove toggle */}
      <div
        title="Hide this widget"
        onClick={(e) => {
          e.stopPropagation();
          toggleWidget(activeTab, widgetId);
        }}
        style={{
          position: "absolute",
          top: "6px",
          right: "6px",
          zIndex: 50,
          width: "20px",
          height: "20px",
          borderRadius: "5px",
          background: "rgba(232,54,106,.7)",
          border: "1px solid rgba(232,54,106,.9)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          boxShadow: "0 2px 8px rgba(0,0,0,.4)",
          fontSize: "11px",
          color: "#fff",
          backdropFilter: "blur(4px)",
        }}
      >
        ×
      </div>

      {/* Bottom-right: resize hint */}
      <div
        title="Drag corner to resize"
        style={{
          position: "absolute",
          bottom: "4px",
          right: "4px",
          zIndex: 50,
          width: "14px",
          height: "14px",
          cursor: "se-resize",
          opacity: 0.7,
        }}
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M2 12 L12 12 L12 2" stroke="rgba(59,130,246,.8)" strokeWidth="1.5" strokeLinecap="round"/>
          <path d="M6 12 L12 12 L12 6" stroke="rgba(59,130,246,.6)" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      </div>

      {/* Faint label */}
      <div
        style={{
          position: "absolute",
          bottom: "6px",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 50,
          fontSize: "8px",
          fontFamily: "var(--fm)",
          color: "rgba(59,130,246,.6)",
          whiteSpace: "nowrap",
          pointerEvents: "none",
          letterSpacing: ".08em",
        }}
      >
        {widgetId.replace(/_/g, " ")}
      </div>
    </div>
  );
}
