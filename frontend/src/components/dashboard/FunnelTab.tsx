"use client";
import { useEffect, useState } from "react";
import { Bar, Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend } from "chart.js";
import { fetchInputTypes, fetchOutputTypes, fetchLanguages } from "@/lib/api";
import { CardTitle, CardSub } from "@/components/ui/Card";
import { StatWidget, AccentWidget, FunnelRow } from "@/components/ui/Widgets";
import { InfoButton } from "@/components/ui/KpiModal";

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend);
const gc = () => ({ G: "rgba(255,255,255,.05)", T: "rgba(140,180,255,.42)" });

export default function FunnelTab() {
  const [inputTypes, setInputTypes] = useState<Record<string, unknown>[]>([]);
  const [outputTypes, setOutputTypes] = useState<Record<string, unknown>[]>([]);
  const [languages, setLanguages] = useState<Record<string, unknown>[]>([]);

  useEffect(() => {
    fetchInputTypes().then(setInputTypes);
    fetchOutputTypes().then(setOutputTypes);
    fetchLanguages().then(setLanguages);
  }, []);

  const { G, T } = gc();
  const COL = ["#3b82f6","#10b981","#f59e0b","#e8366a","#8b5cf6","#06b6d4","#f97316","#64748b"];

  const itNames = inputTypes.map(i => i.input_type as string);
  const itPcr = inputTypes.map(i => i.pcr as number);
  const itCar = inputTypes.map(i => i.car as number);
  const otNames = outputTypes.map(o => o.output_type as string);
  const otCre = outputTypes.map(o => o.created as number);
  const otPub = outputTypes.map(o => o.published as number);
  const langNames = languages.map(l => l.language as string);
  const langUpl = languages.map(l => l.uploaded as number);

  const totalCreated = 14914;
  const totalPublished = 111;

  return (
    <div className="panel-enter flex flex-col gap-4">
      {/* Top scorecards */}
      <div className="grid grid-cols-4 gap-4">
        <AccentWidget title="Overall PCR" value="0.74%" sub="111 / 14,914 published" kpiId="pcr" />
        <StatWidget title="Best Input PCR" value="3.80%" sub="Discussion Show" color="#6ee7b7" gradient="linear-gradient(90deg,#10b981,#14b8a6)" icon="🏆" kpiId="itpe" />
        <StatWidget title="Best Output PCR" value="2.59%" sub="My Key Moments" color="#c4b5fd" gradient="linear-gradient(90deg,#8b5cf6,#a78bfa)" icon="✂" kpiId="otds" />
        <StatWidget title="Unpublished Gap" value="14,803" sub="99.3% never published" color="#fde68a" gradient="linear-gradient(90deg,#f59e0b,#fbbf24)" tag={{ text: "⚠ Waste signal", type: "warn" }} kpiId="pcr" />
      </div>

      {/* Funnel visualisation */}
      <div className="glass-card no-hover p-5">
        <CardTitle>Overall Pipeline Funnel</CardTitle>
        <CardSub>Cumulative drop-off from upload to publish</CardSub>
        <div className="flex flex-col gap-2 mt-2">
          <FunnelRow label="Uploaded" value={4453} max={4453} color="rgba(59,130,246,.65)" pct="100%" />
          <FunnelRow label="Created" value={totalCreated} max={4453} color="rgba(16,185,129,.6)" pct="335%" />
          <FunnelRow label="Published" value={totalPublished} max={4453} color="rgba(232,54,106,.7)" pct="0.74%" />
        </div>
      </div>

      {/* ITPE + CAR by input */}
      <div className="grid grid-cols-2 gap-4">
        <div className="glass-card no-hover p-5">
          <CardTitle>Input Type Publish Efficiency (ITPE) <InfoButton kpiId="itpe" /></CardTitle>
          <CardSub>PCR by input category</CardSub>
          <div style={{ height: "230px" }}>
            <Bar
              data={{
                labels: itNames,
                datasets: [{
                  data: itPcr,
                  backgroundColor: itPcr.map(v => v > 2 ? "rgba(16,185,129,.6)" : v > 0.5 ? "rgba(59,130,246,.5)" : "rgba(232,54,106,.4)"),
                  borderRadius: 4, borderWidth: 0,
                }],
              }}
              options={{
                responsive: true, maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                  x: { grid: { color: G }, ticks: { color: T, font: { size: 8 }, maxRotation: 25 } },
                  y: { grid: { color: G }, ticks: { color: T, font: { size: 9 } }, title: { display: true, text: "PCR (%)", color: T, font: { size: 8 } } },
                },
              }}
            />
          </div>
        </div>

        <div className="glass-card no-hover p-5">
          <CardTitle>CAR by Input Type <InfoButton kpiId="car" /></CardTitle>
          <CardSub>Amplification per format</CardSub>
          <div style={{ height: "230px" }}>
            <Bar
              data={{
                labels: itNames,
                datasets: [{
                  data: itCar,
                  backgroundColor: COL,
                  borderRadius: 4, borderWidth: 0,
                }],
              }}
              options={{
                responsive: true, maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                  x: { grid: { color: G }, ticks: { color: T, font: { size: 8 }, maxRotation: 25 } },
                  y: { grid: { color: G }, ticks: { color: T, font: { size: 9 } }, title: { display: true, text: "CAR (×)", color: T, font: { size: 8 } } },
                },
              }}
            />
          </div>
        </div>
      </div>

      {/* Output type + Language */}
      <div className="grid grid-cols-2 gap-4">
        <div className="glass-card no-hover p-5">
          <CardTitle>Output Type — Created vs Published <InfoButton kpiId="otds" /></CardTitle>
          <div style={{ height: "210px" }}>
            <Bar
              data={{
                labels: otNames,
                datasets: [
                  { label: "Created", data: otCre, backgroundColor: "rgba(6,182,212,.4)", borderRadius: 3 },
                  { label: "Published", data: otPub, backgroundColor: "rgba(59,130,246,.6)", borderRadius: 3 },
                ],
              }}
              options={{
                responsive: true, maintainAspectRatio: false,
                plugins: { legend: { display: true, labels: { boxWidth: 8, padding: 8, color: T, font: { size: 9 } } } },
                scales: { x: { grid: { color: G }, ticks: { color: T, font: { size: 8 }, maxRotation: 20 } }, y: { grid: { color: G }, ticks: { color: T, font: { size: 9 } } } },
              }}
            />
          </div>
        </div>

        <div className="glass-card no-hover p-5">
          <CardTitle>Language Coverage Index <InfoButton kpiId="lci" /></CardTitle>
          <CardSub>Uploads by language</CardSub>
          <div style={{ height: "210px" }}>
            <Doughnut
              data={{
                labels: langNames,
                datasets: [{ data: langUpl, backgroundColor: COL, borderWidth: 0, hoverOffset: 6 }],
              }}
              options={{
                responsive: true, maintainAspectRatio: false, cutout: "55%",
                plugins: { legend: { display: true, position: "right", labels: { boxWidth: 7, padding: 6, color: T, font: { size: 9 } } } },
              }}
            />
          </div>
        </div>
      </div>

      {/* Input Type Detail Table */}
      <div className="glass-card no-hover p-5">
        <CardTitle>Input Type Detail Table</CardTitle>
        <div style={{ overflowX: "auto", marginTop: "8px" }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Input Type</th>
                <th className="n">Uploaded</th>
                <th className="n">Created</th>
                <th className="n">Published</th>
                <th className="n">CAR</th>
                <th className="n">PCR%</th>
                <th className="n">PYR</th>
                <th className="n">Upl Hrs</th>
              </tr>
            </thead>
            <tbody>
              {inputTypes.map((row, i) => (
                <tr key={i}>
                  <td style={{ color: "var(--tx)", fontWeight: 600, textTransform: "capitalize" }}>{row.input_type as string}</td>
                  <td className="n">{(row.uploaded as number).toLocaleString()}</td>
                  <td className="n">{(row.created as number).toLocaleString()}</td>
                  <td className="n">{row.published as number}</td>
                  <td className="n" style={{ color: "#c4b5fd" }}>{(row.car as number).toFixed(2)}×</td>
                  <td className="n" style={{ color: (row.pcr as number) > 1 ? "#6ee7b7" : "#fde68a", fontWeight: 600 }}>
                    {(row.pcr as number).toFixed(2)}%
                  </td>
                  <td className="n" style={{ color: "#67e8f9" }}>{(row.pyr as number).toFixed(2)}×</td>
                  <td className="n">{(row.upl_hrs as number).toFixed(1)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
