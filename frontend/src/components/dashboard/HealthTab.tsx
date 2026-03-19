// "use client";
// import { useEffect, useState } from "react";
// import { Line } from "react-chartjs-2";
// import { Chart as ChartJS, CategoryScale, LinearScale, LineElement, PointElement, Tooltip, Legend, Filler } from "chart.js";
// import { fetchAnomalies, fetchMonthly } from "@/lib/api";
// import { CardTitle } from "@/components/ui/Card";
// import { DimBar } from "@/components/ui/Widgets";

// ChartJS.register(CategoryScale, LinearScale, LineElement, PointElement, Tooltip, Legend, Filler);
// const gc = () => ({ G: "rgba(255,255,255,.05)", T: "rgba(140,180,255,.42)" });

// export default function HealthTab() {
//   const [anomalies, setAnomalies] = useState<Record<string, unknown>[]>([]);
//   const [monthly, setMonthly] = useState<Record<string, unknown[]> | null>(null);

//   useEffect(() => {
//     fetchAnomalies().then(setAnomalies);
//     fetchMonthly().then(setMonthly);
//   }, []);

//   const { G, T } = gc();

//   const dims = [
//     { label: "Content Production", val: 88, max: 100, color: "var(--green)", fmt: "88" },
//     { label: "Platform Amplification", val: 75, max: 100, color: "var(--blue)", fmt: "75" },
//     { label: "Publishing Efficiency", val: 7, max: 100, color: "#ef4444", fmt: "7" },
//     { label: "Channel Activation", val: 33, max: 100, color: "var(--amber)", fmt: "33" },
//     { label: "Data Completeness", val: 80, max: 100, color: "var(--amber)", fmt: "80" },
//   ];

//   const recommendations = [
//     { sev: "red", title: "Fix Team Name field", body: "Mandate team_name at upload. Unblocks all team analytics.", bg: "rgba(239,68,68,.06)", border: "rgba(239,68,68,.15)", col: "#fca5a5" },
//     { sev: "yellow", title: "Activate dormant channels", body: "12 channels never published. CSM outreach needed.", bg: "rgba(245,158,11,.06)", border: "rgba(245,158,11,.15)", col: "#fde68a" },
//     { sev: "green", title: "Scale discussion-show", body: "3.80% PCR — highest converting type. Prioritise.", bg: "rgba(16,185,129,.06)", border: "rgba(16,185,129,.15)", col: "#6ee7b7" },
//     { sev: "red", title: "Editorial calendar gaps", body: "Mar, Jul, Sep 2025 had zero publishes. Build publishing schedule.", bg: "rgba(239,68,68,.06)", border: "rgba(239,68,68,.15)", col: "#fca5a5" },
//   ];

//   const inputHealth = [
//     { label: "Discussion Show", val: 3.80, max: 5, color: "var(--green)" },
//     { label: "News Bulletin", val: 1.21, max: 5, color: "var(--amber)" },
//     { label: "Interview", val: 0.70, max: 5, color: "var(--amber)" },
//     { label: "Speech", val: 0.50, max: 5, color: "#ef4444" },
//     { label: "Press Conference", val: 0.21, max: 5, color: "#ef4444" },
//   ];

//   // Health score ring
//   const score = 62;
//   const circumference = 2 * Math.PI * 56;
//   const dash = (score / 100) * circumference;

//   return (
//     <div className="panel-enter flex flex-col gap-4">
//       {/* Section header */}
//       <div className="flex items-center gap-3" style={{ marginBottom: "4px" }}>
//         <div>
//           <div className="text-[22px] font-bold" style={{ color: "var(--tx)", letterSpacing: "-.5px" }}>Media Health Monitor</div>
//           <div className="text-[11px]" style={{ color: "var(--tx3)" }}>Operational fitness · 5 dimensions</div>
//         </div>
//       </div>

//       {/* Health ring + dimensions */}
//       <div className="grid grid-cols-3 gap-4">
//         <div className="glass-card no-hover p-5 flex flex-col items-center">
//           <CardTitle>Overall Health Score</CardTitle>
//           <div className="relative mt-3" style={{ width: "140px", height: "140px" }}>
//             <svg width="140" height="140" viewBox="0 0 140 140" className="health-ring">
//               <circle cx="70" cy="70" r="56" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="10" />
//               <circle
//                 cx="70" cy="70" r="56" fill="none"
//                 stroke="url(#hg)" strokeWidth="10"
//                 strokeDasharray={`${dash} ${circumference}`}
//                 strokeLinecap="round"
//               />
//               <defs>
//                 <linearGradient id="hg" x1="0%" y1="0%" x2="100%" y2="0%">
//                   <stop offset="0%" stopColor="#e8366a" />
//                   <stop offset="50%" stopColor="#f59e0b" />
//                   <stop offset="100%" stopColor="#10b981" />
//                 </linearGradient>
//               </defs>
//             </svg>
//             <div className="absolute inset-0 flex flex-col items-center justify-center">
//               <div className="text-[28px] font-bold font-mono" style={{ color: "var(--tx)", lineHeight: 1 }}>{score}</div>
//               <div className="text-[9px] font-mono" style={{ color: "var(--tx3)", marginTop: "2px" }}>/ 100</div>
//             </div>
//           </div>
//           <div className="text-[10px] text-center mt-2" style={{ color: "var(--tx2)" }}>Moderate — PCR critically low</div>
//         </div>

//         <div className="glass-card no-hover p-5" style={{ gridColumn: "span 2" }}>
//           <CardTitle>Dimension Scores</CardTitle>
//           <div className="flex flex-col gap-3 mt-3">
//             {dims.map(d => <DimBar key={d.label} label={d.label} value={d.val} max={d.max} color={d.color} fmt={d.fmt} />)}
//           </div>
//           <div className="mt-3 p-3 rounded-[10px]" style={{ background: "rgba(239,68,68,.06)", border: "1px solid rgba(239,68,68,.15)" }}>
//             <div className="text-[10px] font-semibold mb-1" style={{ color: "#fca5a5" }}>⚠ Primary Risk: Publishing Efficiency score 7/100</div>
//             <div className="text-[10px]" style={{ color: "var(--tx2)" }}>14,803 created outputs never published. Immediate editorial workflow intervention required.</div>
//           </div>
//         </div>
//       </div>

//       {/* Velocity + Input Health + Recommendations */}
//       <div className="grid grid-cols-3 gap-4">
//         <div className="glass-card no-hover p-5">
//           <CardTitle>Production Velocity</CardTitle>
//           {monthly && (
//             <div style={{ height: "175px" }}>
//               <Line
//                 data={{
//                   labels: monthly.months as string[],
//                   datasets: [
//                     { label: "Created", data: monthly.created as number[], borderColor: "#10b981", borderWidth: 2, pointRadius: 3, fill: true, backgroundColor: "rgba(16,185,129,.07)", tension: 0.3 },
//                     { label: "Uploaded", data: monthly.uploaded as number[], borderColor: "#3b82f6", borderWidth: 1.5, pointRadius: 2, fill: false, tension: 0.3 },
//                   ],
//                 }}
//                 options={{
//                   responsive: true, maintainAspectRatio: false,
//                   plugins: { legend: { display: true, labels: { boxWidth: 7, padding: 6, color: T, font: { size: 8 } } } },
//                   scales: { x: { grid: { color: G }, ticks: { color: T, font: { size: 8 } } }, y: { grid: { color: G }, ticks: { color: T, font: { size: 9 } } } },
//                 }}
//               />
//             </div>
//           )}
//         </div>

//         <div className="glass-card no-hover p-5">
//           <CardTitle>Input Type Health Matrix</CardTitle>
//           <div className="flex flex-col gap-2 mt-3">
//             {inputHealth.map(h => (
//               <DimBar key={h.label} label={h.label} value={h.val} max={h.max} color={h.color} fmt={`${h.val}%`} />
//             ))}
//           </div>
//         </div>

//         <div className="glass-card no-hover p-5">
//           <CardTitle>Recommendations</CardTitle>
//           <div className="flex flex-col gap-2 mt-3">
//             {recommendations.map((r, i) => (
//               <div key={i} className="p-3 rounded-[9px]" style={{ background: r.bg, border: `1px solid ${r.border}` }}>
//                 <div className="text-[10px] font-semibold mb-1" style={{ color: r.col }}>
//                   {r.sev === "red" ? "🔴" : r.sev === "yellow" ? "🟡" : "🟢"} {r.title}
//                 </div>
//                 <div className="text-[9px]" style={{ color: "var(--tx2)" }}>{r.body}</div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* Live Anomaly Alerts */}
//       <div className="glass-card no-hover p-5">
//         <CardTitle>Live Anomaly Alerts</CardTitle>
//         <div className="flex flex-col gap-2 mt-3">
//           {anomalies.length === 0 ? (
//             <div className="text-[11px]" style={{ color: "var(--tx3)" }}>No anomalies detected.</div>
//           ) : anomalies.map((a, i) => (
//             <div
//               key={i}
//               className="flex items-start gap-3 p-3 rounded-[9px]"
//               style={{
//                 background: a.severity === "critical" ? "rgba(239,68,68,.06)" : "rgba(245,158,11,.06)",
//                 border: `1px solid ${a.severity === "critical" ? "rgba(239,68,68,.2)" : "rgba(245,158,11,.2)"}`,
//               }}
//             >
//               <span className="text-[14px]">{a.severity === "critical" ? "🔴" : "🟡"}</span>
//               <div>
//                 <div className="text-[10px] font-semibold mb-[2px]" style={{ color: a.severity === "critical" ? "#fca5a5" : "#fde68a" }}>
//                   [{a.metric as string}] {a.message as string}
//                 </div>
//                 <div className="text-[9px] font-mono" style={{ color: "var(--tx3)" }}>{a.month as string}</div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }

"use client";
import { useEffect, useState } from "react";
import { Line } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, LineElement, PointElement, Tooltip, Legend, Filler } from "chart.js";
import { fetchAnomalies, fetchMlAnomalies, fetchMonthly, fetchHealthScore } from "@/lib/api";
import { CardTitle } from "@/components/ui/Card";
import { DimBar } from "@/components/ui/Widgets";
import { ChartSkeleton } from "@/components/ui/SkeletonLoader";
import { useAppStore } from "@/store/appStore";

ChartJS.register(CategoryScale, LinearScale, LineElement, PointElement, Tooltip, Legend, Filler);
const gc = () => ({ G: "rgba(255,255,255,.05)", T: "rgba(140,180,255,.42)" });

interface Anomaly {
  severity: string;
  month: string;
  metric: string;
  message: string;
  source?: string;
  z_score?: number;
  anomaly_score?: number;
  [key: string]: unknown;
}

interface HealthScoreData {
  overall: number;
  dimensions: Record<string, number>;
  live: boolean;
}

export default function HealthTab() {
  const [ruleAnomalies, setRuleAnomalies] = useState<Anomaly[]>([]);
  const[mlAnomalies, setMlAnomalies] = useState<Anomaly[]>([]);
  const[monthly, setMonthly] = useState<Record<string, unknown[]> | null>(null);
  const[healthScore, setHealthScore] = useState<HealthScoreData | null>(null);
  const [loading, setLoading] = useState(true);
  
  // Safely pull from store and ensure it's always an array
  const liveNotifications = useAppStore((state) => state.notifications) ||[];

  useEffect(() => {
    // We use .catch(() =>[]) to ensure that if the backend endpoint doesn't exist
    // or fails, we default to an empty array instead of undefined, preventing crashes.
    Promise.all([
      fetchAnomalies().catch(() => []).then((res) => setRuleAnomalies(res ||[])),
      fetchMlAnomalies().catch(() => []).then((res) => setMlAnomalies(res ||[])),
      fetchMonthly().catch(() => null).then((res) => setMonthly(res)),
      fetchHealthScore().catch(() => null).then((res) => setHealthScore(res)),
    ]).finally(() => setLoading(false));
  },[]);

  const { G, T } = gc();

  // Safely map over arrays, ensuring they exist
  const allAnomalies: Anomaly[] =[
    ...(mlAnomalies || []).map((a) => ({ ...a, source: "ML · IsolationForest" })),
    ...(ruleAnomalies ||[]).map((a) => ({ ...a, source: "Rule-based" })),
    ...(liveNotifications as unknown as Anomaly[]).map((a) => ({ ...a, source: "Live · WebSocket" })),
  ];

  const criticalCount = allAnomalies.filter((a) => a.severity === "critical").length;

  // Provide safe fallback dimensions if healthScore is null
  const safeDimensions = healthScore?.dimensions || {
    content_production: 88,
    platform_amplification: 75,
    publishing_efficiency: 7,
    channel_activation: 33,
    data_completeness: 80,
  };

  const dims =[
    { label: "Content Production", val: safeDimensions.content_production, color: "var(--green)" },
    { label: "Platform Amplification", val: safeDimensions.platform_amplification, color: "var(--blue)" },
    { label: "Publishing Efficiency", val: safeDimensions.publishing_efficiency, color: safeDimensions.publishing_efficiency < 20 ? "#ef4444" : "var(--amber)" },
    { label: "Channel Activation", val: safeDimensions.channel_activation, color: "var(--amber)" },
    { label: "Data Completeness", val: safeDimensions.data_completeness, color: "var(--amber)" },
  ];

  const recommendations =[
    { sev: "red", title: "Fix Team Name field", body: "Mandate team_name at upload. Unblocks all team analytics." },
    { sev: "red", title: "Build editorial calendar", body: "3 zero-publish months in 2025. Schedule publishing pipeline." },
    { sev: "yellow", title: "Activate dormant channels", body: "12 channels never published. CSM outreach needed." },
    { sev: "green", title: "Scale discussion-show", body: "3.80% PCR — highest converting type. Prioritise production." },
    { sev: "green", title: "My Key Moments strategy", body: "2.59% PCR — users requesting this have stronger intent." },
  ];

  const score = healthScore?.overall ?? 62;
  const circumference = 2 * Math.PI * 56;
  const dash = (score / 100) * circumference;
  const scoreColor = score >= 70 ? "#10b981" : score >= 40 ? "#f59e0b" : "#ef4444";

  if (loading) {
    return (
      <div className="flex flex-col gap-4">
        <div className="grid grid-cols-3 gap-4">
          <ChartSkeleton height="200px" />
          <ChartSkeleton height="200px" />
          <ChartSkeleton height="200px" />
        </div>
        <ChartSkeleton height="160px" />
      </div>
    );
  }

  return (
    <div className="panel-enter flex flex-col gap-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[20px] font-bold" style={{ color: "var(--tx)", letterSpacing: "-.4px" }}>Media Health Monitor</div>
          <div className="text-[11px]" style={{ color: "var(--tx3)" }}>
            Operational fitness · ML-powered · {allAnomalies.length} anomalies detected
          </div>
        </div>
        {criticalCount > 0 && (
          <div
            className="flex items-center gap-2 px-3 py-2 rounded-xl text-[10px] font-mono animate-pulse"
            style={{ background: "rgba(239,68,68,.1)", border: "1px solid rgba(239,68,68,.3)", color: "#fca5a5" }}
          >
            🔴 {criticalCount} critical alerts
          </div>
        )}
      </div>

      {/* Health ring + Dimensions + Recs */}
      <div className="grid grid-cols-3 gap-4">
        {/* Ring */}
        <div className="glass-card no-hover p-5 flex flex-col items-center">
          <CardTitle>Overall Health Score</CardTitle>
          <div className="relative mt-3" style={{ width: "140px", height: "140px" }}>
            <svg width="140" height="140" viewBox="0 0 140 140" className="health-ring">
              <circle cx="70" cy="70" r="56" fill="none" stroke="rgba(255,255,255,.06)" strokeWidth="10" />
              <circle cx="70" cy="70" r="56" fill="none" stroke="url(#hg)" strokeWidth="10"
                strokeDasharray={`${dash} ${circumference}`} strokeLinecap="round" />
              <defs>
                <linearGradient id="hg" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#e8366a" />
                  <stop offset="50%" stopColor="#f59e0b" />
                  <stop offset="100%" stopColor="#10b981" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="text-[28px] font-bold font-mono" style={{ color: scoreColor, lineHeight: 1 }}>{score}</div>
              <div className="text-[9px] font-mono" style={{ color: "var(--tx3)", marginTop: "2px" }}>/ 100</div>
            </div>
          </div>
          <div className="text-[10px] text-center mt-2" style={{ color: "var(--tx2)" }}>
            {score >= 70 ? "Healthy" : score >= 40 ? "Moderate" : "At Risk"}
            {healthScore?.live && <span className="ml-2 text-[8px]" style={{ color: "var(--green)" }}>● live</span>}
          </div>
        </div>

        {/* Dimensions */}
        <div className="glass-card no-hover p-5" style={{ gridColumn: "span 2" }}>
          <CardTitle>Dimension Scores</CardTitle>
          <div className="flex flex-col gap-3 mt-3">
            {dims.map(d => <DimBar key={d.label} label={d.label} value={d.val} max={100} color={d.color} fmt={String(d.val)} />)}
          </div>
          {dims.find(d => d.val < 20) && (
            <div className="mt-3 p-3 rounded-[10px]" style={{ background: "rgba(239,68,68,.06)", border: "1px solid rgba(239,68,68,.15)" }}>
              <div className="text-[10px] font-semibold mb-1" style={{ color: "#fca5a5" }}>
                ⚠ Critical: {dims.find(d => d.val < 20)?.label} score below 20
              </div>
              <div className="text-[10px]" style={{ color: "var(--tx2)" }}>
                Immediate intervention required — this dimension is dragging the overall score.
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Velocity + Input Health + Recs */}
      <div className="grid grid-cols-3 gap-4">
        <div className="glass-card no-hover p-5">
          <CardTitle>Production Velocity</CardTitle>
          {monthly && monthly.months && (
            <div style={{ height: "175px" }}>
              <Line
                data={{
                  labels: monthly.months as string[],
                  datasets:[
                    { label: "Created", data: monthly.created as number[], borderColor: "#10b981", borderWidth: 2, pointRadius: 3, fill: true, backgroundColor: "rgba(16,185,129,.07)", tension: 0.3 },
                    { label: "Uploaded", data: monthly.uploaded as number[], borderColor: "#3b82f6", borderWidth: 1.5, pointRadius: 2, fill: false, tension: 0.3 },
                  ],
                }}
                options={{ responsive: true, maintainAspectRatio: false, plugins: { legend: { display: true, labels: { boxWidth: 7, padding: 6, color: T, font: { size: 8 } } } }, scales: { x: { grid: { color: G }, ticks: { color: T, font: { size: 7 } } }, y: { grid: { color: G }, ticks: { color: T, font: { size: 9 } } } } }}
              />
            </div>
          )}
        </div>

        <div className="glass-card no-hover p-5">
          <CardTitle>Input Type Health</CardTitle>
          <div className="flex flex-col gap-2 mt-3">
            {[
              { label: "Discussion Show", val: 3.80, max: 5, color: "var(--green)" },
              { label: "News Bulletin", val: 1.21, max: 5, color: "var(--amber)" },
              { label: "Interview", val: 0.70, max: 5, color: "var(--amber)" },
              { label: "Speech", val: 0.50, max: 5, color: "#ef4444" },
              { label: "Press Conference", val: 0.21, max: 5, color: "#ef4444" },
            ].map(h => <DimBar key={h.label} label={h.label} value={h.val} max={h.max} color={h.color} fmt={`${h.val}%`} />)}
          </div>
        </div>

        <div className="glass-card no-hover p-5">
          <CardTitle>Recommendations</CardTitle>
          <div className="flex flex-col gap-2 mt-3">
            {recommendations.map((r, i) => (
              <div key={i} className="p-2 rounded-[9px]" style={{
                background: r.sev === "red" ? "rgba(239,68,68,.06)" : r.sev === "yellow" ? "rgba(245,158,11,.06)" : "rgba(16,185,129,.06)",
                border: `1px solid ${r.sev === "red" ? "rgba(239,68,68,.2)" : r.sev === "yellow" ? "rgba(245,158,11,.2)" : "rgba(16,185,129,.2)"}`,
              }}>
                <div className="text-[9px] font-semibold mb-[2px]" style={{ color: r.sev === "red" ? "#fca5a5" : r.sev === "yellow" ? "#fde68a" : "#6ee7b7" }}>
                  {r.sev === "red" ? "🔴" : r.sev === "yellow" ? "🟡" : "🟢"} {r.title}
                </div>
                <div className="text-[8px]" style={{ color: "var(--tx2)" }}>{r.body}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Unified Anomaly Feed */}
      <div className="glass-card no-hover p-5">
        <div className="flex items-center justify-between mb-3">
          <CardTitle>
            Anomaly Feed
            <span className="ml-2 text-[8px] font-mono px-2 py-[1px] rounded-full"
              style={{ background: "rgba(139,92,246,.15)", color: "#c4b5fd", border: "1px solid rgba(139,92,246,.25)" }}>
              ML + Rule-based + Live
            </span>
          </CardTitle>
          <div className="text-[9px] font-mono" style={{ color: "var(--tx3)" }}>
            {allAnomalies.length} total · {criticalCount} critical
          </div>
        </div>
        <div className="flex flex-col gap-2" style={{ maxHeight: "300px", overflowY: "auto" }}>
          {allAnomalies.length === 0 ? (
            <div className="text-[11px] text-center py-4" style={{ color: "var(--tx3)" }}>No anomalies detected — system healthy.</div>
          ) : allAnomalies.map((a, i) => (
            <div
              key={i}
              className="flex items-start gap-3 p-3 rounded-[9px]"
              style={{
                background: a.severity === "critical" ? "rgba(239,68,68,.06)" : "rgba(245,158,11,.06)",
                border: `1px solid ${a.severity === "critical" ? "rgba(239,68,68,.2)" : "rgba(245,158,11,.2)"}`,
              }}
            >
              <span className="text-[14px] flex-shrink-0">{a.severity === "critical" ? "🔴" : "🟡"}</span>
              <div className="flex-1 min-w-0">
                <div className="text-[10px] font-semibold mb-[2px]" style={{ color: a.severity === "critical" ? "#fca5a5" : "#fde68a" }}>
                  [{a.metric as string}] {a.message as string}
                </div>
                <div className="flex items-center gap-3 text-[8px] font-mono" style={{ color: "var(--tx3)" }}>
                  <span>{a.month as string}</span>
                  <span className="px-1 rounded" style={{ background: "rgba(255,255,255,.06)" }}>{a.source as string}</span>
                  {a.z_score !== undefined && a.z_score > 0 && <span>z={a.z_score}</span>}
                  {a.anomaly_score !== undefined && <span>score={a.anomaly_score}</span>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}