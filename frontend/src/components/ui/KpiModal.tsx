"use client";
import { useAppStore } from "@/store/appStore";
import { useEffect, useState } from "react";
import { fetchMetricDictionary } from "@/lib/api";

const KPI_FALLBACK: Record<string, {
  name: string; abbr: string; formula: string;
  int: string; val: string; lbl: string;
}> = {
  pcr: { name: "Publish Conversion Rate", abbr: "PCR — most critical funnel metric", formula: "PCR = (Published ÷ Created) × 100", int: "Of everything Frammer generates, what fraction reaches a live audience? Low PCR = editorial bottleneck.", val: "0.74% overall", lbl: "Critical — 99.3% of outputs never published" },
  car: { name: "Content Amplification Ratio", abbr: "CAR — Frammer's core value promise", formula: "CAR = Created Count ÷ Uploaded Count", int: "For every video uploaded, how many outputs does Frammer produce? Healthy target: ≥ 3×.", val: "3.35× overall", lbl: "1.75× to 12.71× across channels" },
  pyr: { name: "Processing Yield Rate", abbr: "PYR — duration-based amplification", formula: "PYR = Created Duration (hrs) ÷ Uploaded Duration (hrs)", int: "PYR=1.68× means 60 min uploaded → ~101 min output.", val: "1.68× average", lbl: "Peak: 1.99× (Jul 2025)" },
  mgr: { name: "Monthly Growth Rate", abbr: "MGR — momentum indicator", formula: "MGR = (Current − Prior) ÷ Prior × 100", int: "MoM % change. Three zero-publish months are critical editorial gaps.", val: "+37.4% uploads MoM (Feb)", lbl: "Strongest month of the year" },
  itpe: { name: "Input Type Publish Efficiency", abbr: "ITPE — content category conversion", formula: "ITPE = Published ÷ Created × 100 [per input type]", int: "Discussion-show leads at 3.80%. News bulletins most reliable at scale.", val: "Best: Discussion-show 3.80%", lbl: "Worst: Press conference 0.21%" },
  otds: { name: "Output Type Diversity Score", abbr: "OTDS — feature utilisation depth", formula: "OTDS = (Distinct output types ÷ 5) × 100", int: "My Key Moments achieves 2.59% PCR.", val: "5/5 output types active", lbl: "Best PCR: My Key Moments 2.59%" },
  upi: { name: "User Productivity Index", abbr: "UPI — per-user output efficiency", formula: "UPI = Created Count ÷ Uploaded Count [per user]", int: "High UPI = power user leveraging all Frammer features.", val: "Range: 1.47× – 4.88×", lbl: "Top: Anamika Singh 4.88×" },
  pdi: { name: "Platform Diversity Index", abbr: "PDI — distribution breadth", formula: "PDI = (Active platforms ÷ 8 total) × 100", int: "Channel D publishes to YouTube + Reels + Shorts + Facebook.", val: "Best: Channel D — 5 platforms", lbl: "5 of 8 platforms ever used" },
  lci: { name: "Language Coverage Index", abbr: "LCI — multilingual reach", formula: "LCI = Non-primary uploads ÷ Total × 100", int: "English 59%, Hindi 40%. Only 4 other languages.", val: "English 59%, Hindi 40%", lbl: "6 languages total" },
  dcs: { name: "Data Completeness Score", abbr: "DCS — data governance health", formula: "DCS = (Complete rows ÷ Total rows) × 100", int: "Team Name at 0.7% completeness is the most urgent fix.", val: "~80% overall", lbl: "Critical: Team Name field 0.7%" },
};

export function InfoButton({ kpiId }: { kpiId: string }) {
  const openKpiModal = useAppStore((s) => s.openKpiModal);
  return (
    <button
      onClick={(e) => { e.stopPropagation(); openKpiModal(kpiId); }}
      className="inline-flex items-center justify-center w-[15px] h-[15px] rounded-full border font-mono text-[8px] font-semibold cursor-pointer transition-all ml-[3px] align-middle"
      style={{
        background: "var(--sf2)", border: "1px solid var(--bd2)",
        color: "var(--tx3)", verticalAlign: "middle",
      }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLElement).style.background = "var(--acc)";
        (e.currentTarget as HTMLElement).style.borderColor = "var(--acc)";
        (e.currentTarget as HTMLElement).style.color = "#fff";
        (e.currentTarget as HTMLElement).style.boxShadow = "0 0 10px rgba(232,54,106,.4)";
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLElement).style.background = "var(--sf2)";
        (e.currentTarget as HTMLElement).style.borderColor = "var(--bd2)";
        (e.currentTarget as HTMLElement).style.color = "var(--tx3)";
        (e.currentTarget as HTMLElement).style.boxShadow = "";
      }}
    >
      i
    </button>
  );
}

export function KpiModal() {
  const { kpiModal, closeKpiModal } = useAppStore();
  const [dict, setDict] = useState<Record<string, { name: string; formula: string; definition: string; current: string; target: string; status: string }>>({});

  useEffect(() => {
    fetchMetricDictionary().then((arr: { id: string; name: string; formula: string; definition: string; current: string; target: string; status: string }[]) => {
      const map: Record<string, typeof arr[0]> = {};
      arr.forEach(m => { map[m.id] = m; });
      setDict(map);
    }).catch(() => {});
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") closeKpiModal(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeKpiModal]);

  if (!kpiModal) return null;

  const data = dict[kpiModal] || KPI_FALLBACK[kpiModal];
  if (!data) return null;

  return (
    <div
      className="fixed inset-0 z-[500] flex items-center justify-center"
      style={{ background: "rgba(0,0,0,.52)", backdropFilter: "blur(8px)" }}
      onClick={(e) => { if (e.target === e.currentTarget) closeKpiModal(); }}
    >
      <div
        className="relative rounded-[var(--rxl)] p-7 w-[90%] max-w-[420px]"
        style={{
          background: "rgba(3,8,20,.9)",
          backdropFilter: "blur(55px) saturate(200%)",
          border: "1px solid var(--bd2)",
          boxShadow: "0 40px 80px rgba(0,0,0,.55), 0 0 30px rgba(232,54,106,.25)",
          animation: "panelIn .3s var(--ease)",
        }}
      >
        <div
          className="absolute top-0 left-0 right-0 h-[1px] rounded-t-[var(--rxl)]"
          style={{ background: "linear-gradient(90deg,transparent,rgba(232,54,106,.5),rgba(59,130,246,.5),transparent)" }}
        />
        <button
          onClick={closeKpiModal}
          className="absolute top-[14px] right-[14px] w-[26px] h-[26px] rounded-full flex items-center justify-center text-[14px] transition-all"
          style={{ background: "var(--sf2)", border: "1px solid var(--bd)", color: "var(--tx2)" }}
        >×</button>
        <div
          className="inline-block font-mono text-[8px] font-bold uppercase tracking-[.12em] px-2 py-1 rounded-md mb-2"
          style={{ background: "var(--acc3)", color: "var(--acc2)", border: "1px solid rgba(232,54,106,.2)" }}
        >
          KPI Definition
        </div>
        <h2 className="text-[18px] font-bold mb-1" style={{ color: "var(--tx)", letterSpacing: "-.4px" }}>
          {data.name || (data as { name: string }).name}
        </h2>
        <p className="text-[11px] mb-4" style={{ color: "var(--tx3)" }}>
          {(data as { definition?: string; abbr?: string }).definition || (data as { abbr?: string }).abbr}
        </p>
        <div className="rounded-xl p-3 mb-4 font-mono text-[11px]" style={{ background: "var(--sf)", border: "1px solid var(--bd)" }}>
          <span style={{ color: "var(--tx3)" }}>Formula: </span>
          <span style={{ color: "var(--acc2)" }}>{data.formula}</span>
        </div>
        <p className="text-[11px] leading-relaxed mb-4" style={{ color: "var(--tx2)" }}>
          {(data as { int?: string; definition?: string }).int || data.definition}
        </p>
        <div className="flex gap-2">
          <div className="flex-1 rounded-xl p-3" style={{ background: "var(--sf)", border: "1px solid var(--bd)" }}>
            <div className="text-[8px] font-mono mb-1" style={{ color: "var(--tx3)" }}>CURRENT VALUE</div>
            <div className="text-[13px] font-bold font-mono" style={{ color: "var(--acc2)" }}>
              {(data as { val?: string; current?: string }).val || data.current}
            </div>
          </div>
          <div className="flex-1 rounded-xl p-3" style={{ background: "var(--sf)", border: "1px solid var(--bd)" }}>
            <div className="text-[8px] font-mono mb-1" style={{ color: "var(--tx3)" }}>TARGET / CONTEXT</div>
            <div className="text-[11px]" style={{ color: "var(--tx2)" }}>
              {(data as { lbl?: string; target?: string }).lbl || data.target}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
