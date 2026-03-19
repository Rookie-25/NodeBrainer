// "use client";
// import { useEffect, useState } from "react";
// import { Bar, Line } from "react-chartjs-2";
// import {
//   Chart as ChartJS, CategoryScale, LinearScale, BarElement,
//   LineElement, PointElement, Tooltip, Legend, Filler,
// } from "chart.js";
// import { fetchMonthly } from "@/lib/api";
// import { CardTitle, CardSub } from "@/components/ui/Card";
// import { InfoButton } from "@/components/ui/KpiModal";

// ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, Tooltip, Legend, Filler);
// const gc = () => ({ G: "rgba(255,255,255,.05)", T: "rgba(140,180,255,.42)" });

// export default function TrendsTab() {
//   const [monthly, setMonthly] = useState<Record<string, unknown[]> | null>(null);

//   useEffect(() => { fetchMonthly().then(setMonthly); }, []);

//   if (!monthly) return <div className="flex items-center justify-center h-full"><div className="text-[12px] font-mono" style={{ color: "var(--tx3)" }}>Loading…</div></div>;

//   const { G, T } = gc();
//   const months = monthly.months as string[];
//   const upl = monthly.uploaded as number[];
//   const cre = monthly.created as number[];
//   const pub = monthly.published as number[];
//   const uplH = monthly.upl_hrs as number[];
//   const creH = monthly.cre_hrs as number[];
//   const pubH = monthly.pub_hrs as number[];
//   const pyr = monthly.pyr as number[];
//   const car = monthly.car as number[];
//   const pcr = monthly.pcr as number[];
//   const mgr = monthly.mgr as number[];

//   const baseLineOpts = (yt: string, min?: number) => ({
//     responsive: true, maintainAspectRatio: false,
//     plugins: { legend: { display: true, labels: { boxWidth: 8, padding: 8, color: T, font: { size: 9 } } } },
//     scales: {
//       x: { grid: { color: G }, ticks: { color: T, font: { size: 9 } } },
//       y: { grid: { color: G }, ticks: { color: T, font: { size: 9 } }, title: { display: true, text: yt, color: T, font: { size: 8 } }, ...(min !== undefined ? { min } : {}) },
//     },
//   });

//   return (
//     <div className="panel-enter flex flex-col gap-5">
//       {/* Count chart */}
//       <div className="grid grid-cols-2 gap-4">
//         <div className="glass-card no-hover p-5">
//           <CardTitle>Monthly Count — All Stages <InfoButton kpiId="mgr" /></CardTitle>
//           <CardSub>Grouped bars · published line (right axis)</CardSub>
//           <div style={{ height: "230px" }}>
//             <Bar
//               data={{
//                 labels: months,
//                 datasets: [
//                   { label: "Created", data: cre, backgroundColor: "rgba(16,185,129,.18)", borderColor: "#10b981", borderWidth: 1, yAxisID: "y" },
//                   { label: "Uploaded", data: upl, backgroundColor: "rgba(59,130,246,.28)", borderColor: "#3b82f6", borderWidth: 1, yAxisID: "y" },
//                   { label: "Published", data: pub, type: "line" as const, borderColor: "#e8366a", borderWidth: 2, pointRadius: 3, fill: false, tension: 0.3, yAxisID: "y2" },
//                 ],
//               }}
//               options={{
//                 responsive: true, maintainAspectRatio: false,
//                 plugins: { legend: { display: true, labels: { boxWidth: 8, padding: 8, color: T, font: { size: 9 } } } },
//                 scales: {
//                   x: { grid: { color: G }, ticks: { color: T, font: { size: 8 } } },
//                   y: { grid: { color: G }, ticks: { color: T, font: { size: 9 } }, title: { display: true, text: "Count", color: T, font: { size: 8 } } },
//                   y2: { position: "right", grid: { display: false }, ticks: { color: T, font: { size: 9 } } },
//                 },
//               }}
//             />
//           </div>
//         </div>

//         <div className="glass-card no-hover p-5">
//           <CardTitle>Monthly Duration (hrs) <InfoButton kpiId="pyr" /></CardTitle>
//           <CardSub>Uploaded · Created · Published hours</CardSub>
//           <div style={{ height: "230px" }}>
//             <Bar
//               data={{
//                 labels: months,
//                 datasets: [
//                   { label: "Created Hrs", data: creH, backgroundColor: "rgba(16,185,129,.25)", borderColor: "#10b981", borderWidth: 1 },
//                   { label: "Uploaded Hrs", data: uplH, backgroundColor: "rgba(59,130,246,.3)", borderColor: "#3b82f6", borderWidth: 1 },
//                   { label: "Published Hrs", data: pubH, backgroundColor: "rgba(232,54,106,.4)", borderColor: "#e8366a", borderWidth: 1 },
//                 ],
//               }}
//               options={{
//                 responsive: true, maintainAspectRatio: false,
//                 plugins: { legend: { display: true, labels: { boxWidth: 8, padding: 8, color: T, font: { size: 9 } } } },
//                 scales: { x: { grid: { color: G }, ticks: { color: T, font: { size: 8 } } }, y: { grid: { color: G }, ticks: { color: T, font: { size: 9 } }, title: { display: true, text: "Hours", color: T, font: { size: 8 } } } },
//               }}
//             />
//           </div>
//         </div>
//       </div>

//       {/* PYR + MoM */}
//       <div className="grid grid-cols-2 gap-4">
//         <div className="glass-card no-hover p-5">
//           <CardTitle>Processing Yield Rate (PYR) by Month <InfoButton kpiId="pyr" /></CardTitle>
//           <CardSub>Created hrs ÷ Uploaded hrs · 1.5× target</CardSub>
//           <div style={{ height: "200px" }}>
//             <Line
//               data={{
//                 labels: months,
//                 datasets: [
//                   { label: "PYR (×)", data: pyr, borderColor: "#06b6d4", borderWidth: 2.5, pointRadius: 4, pointBackgroundColor: "#06b6d4", tension: 0.35, fill: true, backgroundColor: "rgba(6,182,212,.07)" },
//                   { label: "1.5× target", data: new Array(12).fill(1.5), borderColor: "rgba(255,255,255,.12)", borderDash: [4, 4], borderWidth: 1, pointRadius: 0, fill: false },
//                 ],
//               }}
//               options={baseLineOpts("Yield (×)", 1) as Parameters<typeof Line>[0]["options"]}
//             />
//           </div>
//         </div>

//         <div className="glass-card no-hover p-5">
//           <CardTitle>MoM Growth Rate <InfoButton kpiId="mgr" /></CardTitle>
//           <CardSub>% change in uploads vs prior month</CardSub>
//           <div style={{ height: "200px" }}>
//             <Bar
//               data={{
//                 labels: months.slice(1),
//                 datasets: [{
//                   data: mgr.slice(1),
//                   backgroundColor: mgr.slice(1).map(v => v >= 0 ? "rgba(16,185,129,.55)" : "rgba(232,54,106,.5)"),
//                   borderRadius: 4, borderWidth: 0,
//                 }],
//               }}
//               options={{
//                 responsive: true, maintainAspectRatio: false,
//                 plugins: { legend: { display: false } },
//                 scales: { x: { grid: { color: G }, ticks: { color: T, font: { size: 9 } } }, y: { grid: { color: G }, ticks: { color: T, font: { size: 9 } } } },
//               }}
//             />
//           </div>
//         </div>
//       </div>

//       {/* CAR + PCR */}
//       <div className="grid grid-cols-2 gap-4">
//         <div className="glass-card no-hover p-5">
//           <CardTitle>CAR by Month <InfoButton kpiId="car" /></CardTitle>
//           <CardSub>3× target line</CardSub>
//           <div style={{ height: "190px" }}>
//             <Line
//               data={{
//                 labels: months,
//                 datasets: [
//                   { label: "CAR (×)", data: car, borderColor: "#8b5cf6", borderWidth: 2.5, pointRadius: 4, pointBackgroundColor: "#8b5cf6", tension: 0.3, fill: true, backgroundColor: "rgba(139,92,246,.07)" },
//                   { label: "3× target", data: new Array(12).fill(3), borderColor: "rgba(255,255,255,.1)", borderDash: [4, 4], borderWidth: 1, pointRadius: 0, fill: false },
//                 ],
//               }}
//               options={baseLineOpts("CAR (×)") as Parameters<typeof Line>[0]["options"]}
//             />
//           </div>
//         </div>

//         <div className="glass-card no-hover p-5">
//           <CardTitle>Monthly PCR Trend <InfoButton kpiId="pcr" /></CardTitle>
//           <CardSub>Faded = zero-publish months</CardSub>
//           <div style={{ height: "190px" }}>
//             <Bar
//               data={{
//                 labels: months,
//                 datasets: [{
//                   data: pcr,
//                   backgroundColor: pcr.map(v => v === 0 ? "rgba(232,54,106,.15)" : "rgba(232,54,106,.6)"),
//                   borderColor: pcr.map(v => v === 0 ? "rgba(232,54,106,.3)" : "#e8366a"),
//                   borderWidth: 1, borderRadius: 3,
//                 }],
//               }}
//               options={{
//                 responsive: true, maintainAspectRatio: false,
//                 plugins: { legend: { display: false } },
//                 scales: { x: { grid: { color: G }, ticks: { color: T, font: { size: 9 } } }, y: { grid: { color: G }, ticks: { color: T, font: { size: 9 } } } },
//               }}
//             />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

"use client";
import { useEffect, useState } from "react";
import { Bar, Line } from "react-chartjs-2";
import {
  Chart as ChartJS, CategoryScale, LinearScale, BarElement,
  LineElement, PointElement, Tooltip, Legend, Filler,
} from "chart.js";
import { fetchMonthly, fetchForecast } from "@/lib/api";
import { CardTitle, CardSub } from "@/components/ui/Card";
import { InfoButton } from "@/components/ui/KpiModal";
import { ChartSkeleton } from "@/components/ui/SkeletonLoader";
import { useAppStore } from "@/store/appStore";
import { getChartContextItems } from "@/components/ui/ContextMenu";


ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, Tooltip, Legend, Filler);
const gc = () => ({ G: "rgba(255,255,255,.05)", T: "rgba(140,180,255,.42)" });

export default function TrendsTab() {
  const [monthly, setMonthly] = useState<Record<string, unknown[]> | null>(null);
  const [forecast, setForecast] = useState<Record<string, unknown> | null>(null);
  const { openContextMenu } = useAppStore();

  useEffect(() => {
    fetchMonthly().then(setMonthly);
    fetchForecast().then(setForecast).catch(() => {});
  }, []);

  const ctx = (metric: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    openContextMenu(e.clientX, e.clientY, getChartContextItems({ metric }));
  };

  if (!monthly) {
    return (
      <div className="flex flex-col gap-4">
        <div className="grid grid-cols-2 gap-4">{[0,1].map(i=><ChartSkeleton key={i} height="240px"/>)}</div>
        <div className="grid grid-cols-2 gap-4">{[0,1].map(i=><ChartSkeleton key={i} height="210px"/>)}</div>
        <div className="grid grid-cols-2 gap-4">{[0,1].map(i=><ChartSkeleton key={i} height="200px"/>)}</div>
      </div>
    );
  }

  const { G, T } = gc();
  const months  = monthly.months  as string[];
  const upl     = monthly.uploaded as number[];
  const cre     = monthly.created  as number[];
  const pub     = monthly.published as number[];
  const uplH    = monthly.upl_hrs  as number[];
  const creH    = monthly.cre_hrs  as number[];
  const pyr     = monthly.pyr      as number[];
  const car     = monthly.car      as number[];
  const pcr     = monthly.pcr      as number[];
  const mgr     = monthly.mgr      as number[];

  // Forecast data
  // const fcastUpl  = forecast?.uploaded  as { forecast_months: string[]; forecast_values: number[]; forecast_lower: number[]; forecast_upper: number[] } | undefined;
  // const fcastCre  = forecast?.created   as typeof fcastUpl | undefined;
  // const fcastPub  = forecast?.published as typeof fcastUpl | undefined;
  interface ForecastSeries {
  forecast_months: string[];
  forecast_values: number[];
  forecast_lower: number[];
  forecast_upper: number[];
  trend_direction: string;
  trend_slope: number;
  r_squared: number;
  }

  const fcastUpl = forecast?.uploaded  as ForecastSeries | undefined;
  const fcastCre = forecast?.created   as ForecastSeries | undefined;
  const fcastPub = forecast?.published as ForecastSeries | undefined;
  const fMonths   = fcastUpl?.forecast_months || [];
  const allMonths = [...months, ...fMonths];

  const baseOpts = (yt: string, min?: number) => ({
    responsive: true, maintainAspectRatio: false,
    plugins: { legend: { display: true, labels: { boxWidth: 8, padding: 8, color: T, font: { size: 9 } } } },
    scales: {
      x: { grid: { color: G }, ticks: { color: T, font: { size: 8 } } },
      y: { grid: { color: G }, ticks: { color: T, font: { size: 9 } }, title: { display: !!yt, text: yt, color: T, font: { size: 8 } }, ...(min !== undefined ? { min } : {}) },
    },
  });

  return (
    <div className="panel-enter flex flex-col gap-4">
      {/* Count + Duration */}
      <div className="grid grid-cols-2 gap-4">
        <div className="glass-card no-hover p-5" onContextMenu={ctx("Monthly counts")}>
          <CardTitle>Monthly Count — All Stages <InfoButton kpiId="mgr" /></CardTitle>
          <CardSub>Grouped bars · Published on right axis</CardSub>
          <div style={{ height: "230px" }}>
            <Bar
              data={{
                labels: months,
                datasets: [
                  { label: "Created",   data: cre, backgroundColor: "rgba(16,185,129,.18)", borderColor: "#10b981", borderWidth: 1, yAxisID: "y" },
                  { label: "Uploaded",  data: upl, backgroundColor: "rgba(59,130,246,.28)", borderColor: "#3b82f6", borderWidth: 1, yAxisID: "y" },
                  { label: "Published", data: pub, type: "line" as const, borderColor: "#e8366a", borderWidth: 2, pointRadius: 3, fill: false, tension: 0.3, yAxisID: "y2" } as never,
                ],
              }}
              options={{
                responsive: true, maintainAspectRatio: false,
                plugins: { legend: { display: true, labels: { boxWidth: 8, padding: 8, color: T, font: { size: 9 } } } },
                scales: {
                  x:  { grid: { color: G }, ticks: { color: T, font: { size: 8 } } },
                  y:  { grid: { color: G }, ticks: { color: T, font: { size: 9 } }, title: { display: true, text: "Count", color: T, font: { size: 8 } } },
                  y2: { position: "right", grid: { display: false }, ticks: { color: T, font: { size: 9 } } },
                },
              }}
            />
          </div>
        </div>

        <div className="glass-card no-hover p-5" onContextMenu={ctx("Monthly duration")}>
          <CardTitle>Monthly Duration (hrs) <InfoButton kpiId="pyr" /></CardTitle>
          <CardSub>Uploaded · Created · Published hours</CardSub>
          <div style={{ height: "230px" }}>
            <Bar
              data={{
                labels: months,
                datasets: [
                  { label: "Created Hrs",   data: creH, backgroundColor: "rgba(16,185,129,.25)", borderColor: "#10b981", borderWidth: 1 },
                  { label: "Uploaded Hrs",  data: uplH, backgroundColor: "rgba(59,130,246,.3)",  borderColor: "#3b82f6", borderWidth: 1 },
                ],
              }}
              options={baseOpts("Hours") as Parameters<typeof Bar>[0]["options"]}
            />
          </div>
        </div>
      </div>

      {/* PYR + MoM */}
      <div className="grid grid-cols-2 gap-4">
        <div className="glass-card no-hover p-5" onContextMenu={ctx("PYR")}>
          <CardTitle>Processing Yield Rate (PYR) <InfoButton kpiId="pyr" /></CardTitle>
          <CardSub>Created hrs ÷ Uploaded hrs · 1.5× target</CardSub>
          <div style={{ height: "200px" }}>
            <Line
              data={{
                labels: months,
                datasets: [
                  { label: "PYR (×)",   data: pyr, borderColor: "#06b6d4", borderWidth: 2.5, pointRadius: 4, pointBackgroundColor: "#06b6d4", tension: 0.35, fill: true, backgroundColor: "rgba(6,182,212,.07)" },
                  { label: "1.5× target", data: new Array(12).fill(1.5), borderColor: "rgba(255,255,255,.12)", borderDash: [4,4], borderWidth: 1, pointRadius: 0, fill: false },
                ],
              }}
              options={baseOpts("Yield (×)", 1) as Parameters<typeof Line>[0]["options"]}
            />
          </div>
        </div>

        <div className="glass-card no-hover p-5" onContextMenu={ctx("MoM Growth")}>
          <CardTitle>MoM Growth Rate <InfoButton kpiId="mgr" /></CardTitle>
          <CardSub>% change in uploads vs prior month</CardSub>
          <div style={{ height: "200px" }}>
            <Bar
              data={{
                labels: months.slice(1),
                datasets: [{
                  data: mgr.slice(1),
                  backgroundColor: mgr.slice(1).map(v => v >= 0 ? "rgba(16,185,129,.55)" : "rgba(232,54,106,.5)"),
                  borderRadius: 4, borderWidth: 0,
                }],
              }}
              options={{ responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { grid: { color: G }, ticks: { color: T, font: { size: 9 } } }, y: { grid: { color: G }, ticks: { color: T, font: { size: 9 } } } } }}
            />
          </div>
        </div>
      </div>

      {/* CAR + PCR */}
      <div className="grid grid-cols-2 gap-4">
        <div className="glass-card no-hover p-5" onContextMenu={ctx("CAR trend")}>
          <CardTitle>CAR by Month <InfoButton kpiId="car" /></CardTitle>
          <CardSub>3× target line</CardSub>
          <div style={{ height: "190px" }}>
            <Line
              data={{
                labels: months,
                datasets: [
                  { label: "CAR (×)",   data: car, borderColor: "#8b5cf6", borderWidth: 2.5, pointRadius: 4, pointBackgroundColor: "#8b5cf6", tension: 0.3, fill: true, backgroundColor: "rgba(139,92,246,.07)" },
                  { label: "3× target", data: new Array(12).fill(3), borderColor: "rgba(255,255,255,.1)", borderDash: [4,4], borderWidth: 1, pointRadius: 0, fill: false },
                ],
              }}
              options={baseOpts("CAR (×)") as Parameters<typeof Line>[0]["options"]}
            />
          </div>
        </div>

        <div className="glass-card no-hover p-5" onContextMenu={ctx("PCR trend")}>
          <CardTitle>Monthly PCR Trend <InfoButton kpiId="pcr" /></CardTitle>
          <CardSub>Faded = zero-publish months</CardSub>
          <div style={{ height: "190px" }}>
            <Bar
              data={{
                labels: months,
                datasets: [{
                  data: pcr,
                  backgroundColor: pcr.map(v => v === 0 ? "rgba(232,54,106,.15)" : "rgba(232,54,106,.6)"),
                  borderColor: pcr.map(v => v === 0 ? "rgba(232,54,106,.3)" : "#e8366a"),
                  borderWidth: 1, borderRadius: 3,
                }],
              }}
              options={{ responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { grid: { color: G }, ticks: { color: T, font: { size: 9 } } }, y: { grid: { color: G }, ticks: { color: T, font: { size: 9 } } } } }}
            />
          </div>
        </div>
      </div>

      {/* ── ML Forecast Panel ────────────────────────────────────────────────── */}
      {fcastUpl && (
        <div className="glass-card no-hover p-5" onContextMenu={ctx("3-month forecast")}>
          <div className="flex items-center justify-between mb-1">
            <CardTitle>3-Month Forecast (ML Prediction)</CardTitle>
            <span
              className="text-[8px] font-mono px-2 py-[2px] rounded-full"
              style={{ background: "rgba(139,92,246,.15)", color: "#c4b5fd", border: "1px solid rgba(139,92,246,.3)" }}
            >
              numpy polyfit · 80% CI
            </span>
          </div>
          <CardSub>Historical (solid) + predicted (dashed) · shaded = confidence interval</CardSub>
          <div style={{ height: "200px" }}>
            <Line
              data={{
                labels: allMonths,
                datasets: [
                  // Historical uploaded
                  {
                    label: "Uploaded (hist)",
                    data: [...upl, ...new Array(fMonths.length).fill(null)],
                    borderColor: "#3b82f6", borderWidth: 2, pointRadius: 3, fill: false, tension: 0.3,
                  },
                  // Historical created
                  {
                    label: "Created (hist)",
                    data: [...cre, ...new Array(fMonths.length).fill(null)],
                    borderColor: "#10b981", borderWidth: 2, pointRadius: 3, fill: false, tension: 0.3,
                  },
                  // Forecast uploaded
                  {
                    label: "Uploaded (forecast)",
                    data: [...new Array(months.length).fill(null), ...fcastUpl.forecast_values],
                    borderColor: "#3b82f6", borderWidth: 2, borderDash: [5, 4], pointRadius: 4,
                    pointBackgroundColor: "#3b82f6", fill: false, tension: 0.3,
                  },
                  // Forecast created
                  {
                    label: "Created (forecast)",
                    data: [...new Array(months.length).fill(null), ...fcastCre!.forecast_values],
                    borderColor: "#10b981", borderWidth: 2, borderDash: [5, 4], pointRadius: 4,
                    pointBackgroundColor: "#10b981", fill: false, tension: 0.3,
                  },
                  // Upper CI (uploaded)
                  {
                    label: "",
                    data: [...new Array(months.length).fill(null), ...fcastUpl.forecast_upper],
                    borderColor: "rgba(59,130,246,.15)", borderWidth: 0,
                    fill: "+1",
                    backgroundColor: "rgba(59,130,246,.06)", tension: 0.3, pointRadius: 0,
                  },
                  // Lower CI (uploaded)
                  {
                    label: "",
                    data: [...new Array(months.length).fill(null), ...fcastUpl.forecast_lower],
                    borderColor: "rgba(59,130,246,.15)", borderWidth: 0, fill: false, tension: 0.3, pointRadius: 0,
                  },
                ],
              }}
              options={{
                responsive: true, maintainAspectRatio: false,
                plugins: {
                  legend: { display: true, labels: { filter: (item) => !!item.text, boxWidth: 8, padding: 8, color: T, font: { size: 9 } } },
                },
                scales: {
                  x: { grid: { color: G }, ticks: { color: T, font: { size: 8 } } },
                  y: { grid: { color: G }, ticks: { color: T, font: { size: 9 } } },
                },
              }}
            />
          </div>
          <div className="flex gap-4 mt-2">
            {fcastCre && (
              <div className="text-[9px] font-mono" style={{ color: "var(--tx3)" }}>
                Created trend: <span style={{ color: (fcastCre as { trend_direction: string }).trend_direction === "up" ? "#6ee7b7" : "#fca5a5" }}>
                  {(fcastCre as { trend_direction: string }).trend_direction === "up" ? "↑" : "↓"} {Math.abs((fcastCre as { trend_slope: number }).trend_slope).toFixed(0)}/month
                </span>
              </div>
            )}
            {fcastUpl && (
              <div className="text-[9px] font-mono" style={{ color: "var(--tx3)" }}>
                Upload trend: <span style={{ color: (fcastUpl as { trend_direction: string }).trend_direction === "up" ? "#6ee7b7" : "#fca5a5" }}>
                  {(fcastUpl as { trend_direction: string }).trend_direction === "up" ? "↑" : "↓"} {Math.abs((fcastUpl as { trend_slope: number }).trend_slope).toFixed(0)}/month
                </span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
