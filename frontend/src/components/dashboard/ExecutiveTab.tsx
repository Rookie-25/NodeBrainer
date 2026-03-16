"use client";
import { useEffect, useState } from "react";
import { Bar, Line, Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS, CategoryScale, LinearScale, BarElement, LineElement,
  PointElement, ArcElement, Tooltip, Legend, Filler,
} from "chart.js";
import { fetchSummary, fetchMonthly, fetchChannels } from "@/lib/api";
import { Card, CardTitle, CardSub } from "@/components/ui/Card";
import { StatWidget, AccentWidget, DimBar } from "@/components/ui/Widgets";
import { InfoButton } from "@/components/ui/KpiModal";
import { useAppStore } from "@/store/appStore";

ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, ArcElement, Tooltip, Legend, Filler);

const COL = ["#3b82f6","#10b981","#f59e0b","#e8366a","#8b5cf6","#06b6d4","#f97316","#64748b","#84cc16","#ec4899"];
const gc = () => ({ G: "rgba(255,255,255,.05)", T: "rgba(140,180,255,.42)" });

export default function ExecutiveTab() {
  const [summary, setSummary] = useState<Record<string,number> | null>(null);
  const [monthly, setMonthly] = useState<Record<string,unknown[]> | null>(null);
  const [channels, setChannels] = useState<Record<string,unknown>[] | null>(null);
  const { setActiveTab } = useAppStore();

  useEffect(() => {
    fetchSummary().then(setSummary);
    fetchMonthly().then(setMonthly);
    fetchChannels().then(setChannels);
  }, []);

  if (!summary || !monthly || !channels) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-[12px] font-mono" style={{ color: "var(--tx3)" }}>Loading data…</div>
      </div>
    );
  }

  const { G, T } = gc();
  const months = monthly.months as string[];
  const upl = monthly.uploaded as number[];
  const cre = monthly.created as number[];
  const pub = monthly.published as number[];

  return (
    <div className="panel-enter">
      {/* Hero Scorecards */}
      <div className="grid grid-cols-4 gap-4 mb-5">
        <AccentWidget label="Overall PCR" value={`${summary.overall_pcr}%`} sub={`${summary.total_published} / ${summary.total_created} published`} kpiId="pcr" />
        <StatWidget label="Total Created" value={summary.total_created.toLocaleString()} sub="AI-generated outputs" color="#6ee7b7" gradient="linear-gradient(90deg,#10b981,#14b8a6)" kpiId="cre" />
        <StatWidget label="CAR Overall" value={`${summary.overall_car}×`} sub="Content amplification" color="#c4b5fd" gradient="linear-gradient(90deg,#8b5cf6,#3b82f6)" kpiId="car" />
        <StatWidget label="PYR Average" value={`${summary.overall_pyr}×`} sub="Duration yield" color="#67e8f9" gradient="linear-gradient(90deg,#06b6d4,#3b82f6)" kpiId="pyr" />
      </div>

      {/* Second row — context cards */}
      <div className="grid grid-cols-4 gap-4 mb-5">
        <div className="glass-card no-hover p-4">
          <div className="text-[9px] font-mono uppercase tracking-[.12em] mb-2" style={{ color: "var(--tx3)" }}>Total Uploaded</div>
          <div className="text-[28px] font-bold font-mono mb-1" style={{ color: "#60a5fa", letterSpacing: "-1px" }}>{summary.total_uploaded.toLocaleString()}</div>
          <div className="text-[9px]" style={{ color: "var(--tx3)" }}>Pipeline entries</div>
        </div>
        <div className="glass-card no-hover p-4">
          <div className="text-[9px] font-mono uppercase tracking-[.12em] mb-2" style={{ color: "var(--tx3)" }}>Active Channels <InfoButton kpiId="car" /></div>
          <div className="text-[28px] font-bold font-mono mb-1" style={{ color: "#6ee7b7", letterSpacing: "-1px" }}>{summary.active_channels} <span className="text-[13px]" style={{ color: "var(--tx3)" }}>/ {summary.total_channels}</span></div>
          <div className="text-[9px]" style={{ color: "#fca5a5" }}>{summary.dormant_channels} dormant channels</div>
        </div>
        <div className="glass-card no-hover p-4">
          <div className="text-[9px] font-mono uppercase tracking-[.12em] mb-2" style={{ color: "var(--tx3)" }}>Unpublished Gap <InfoButton kpiId="pcr" /></div>
          <div className="text-[28px] font-bold font-mono mb-1" style={{ color: "#fde68a", letterSpacing: "-1px" }}>{summary.unpublished_gap.toLocaleString()}</div>
          <div className="text-[9px]" style={{ color: "#fca5a5" }}>99.3% never published ⚠</div>
        </div>
        <div className="glass-card no-hover p-4">
          <div className="text-[9px] font-mono uppercase tracking-[.12em] mb-2" style={{ color: "var(--tx3)" }}>Unknown Team <InfoButton kpiId="dcs" /></div>
          <div className="text-[28px] font-bold font-mono mb-1" style={{ color: "#fde68a", letterSpacing: "-1px" }}>{summary.unknown_team_count.toLocaleString()}</div>
          <div className="text-[9px]" style={{ color: "#fca5a5" }}>~99.3% missing team field</div>
        </div>
      </div>

      {/* Main chart + donuts */}
      <div className="grid grid-cols-[1fr_1fr_1fr] gap-4 mb-5">
        <div className="col-span-1 glass-card no-hover p-5">
          <CardTitle>Upload → Create → Publish Trend</CardTitle>
          <CardSub>12-month · Published on right axis</CardSub>
          <div style={{ height: "220px" }}>
            <Bar
              data={{
                labels: months,
                datasets: [
                  { label: "Created", data: cre, backgroundColor: "rgba(16,185,129,.18)", borderColor: "#10b981", borderWidth: 1.5, yAxisID: "y" },
                  { label: "Uploaded", data: upl, backgroundColor: "rgba(59,130,246,.28)", borderColor: "#3b82f6", borderWidth: 1.5, yAxisID: "y" },
                  { label: "Published", data: pub, type: "line" as const, borderColor: "#e8366a", borderWidth: 2.5, pointRadius: 4, pointBackgroundColor: "#e8366a", tension: 0.3, fill: false, yAxisID: "y2" },
                ],
              }}
              options={{
                responsive: true, maintainAspectRatio: false,
                plugins: { legend: { display: true, labels: { boxWidth: 8, padding: 8, color: T, font: { size: 9 } } } },
                scales: {
                  x: { grid: { color: G }, ticks: { color: T, maxRotation: 0, font: { size: 8 } } },
                  y: { grid: { color: G }, ticks: { color: T, font: { size: 9 } } },
                  y2: { position: "right", grid: { display: false }, ticks: { color: T, font: { size: 9 } } },
                },
              }}
            />
          </div>
        </div>

        <div className="glass-card no-hover p-5">
          <CardTitle>Input Mix (Uploaded)</CardTitle>
          <CardSub>By content category</CardSub>
          <div style={{ height: "220px" }}>
            <Doughnut
              data={{
                labels: ["Interview","News Bulletin","Special Reports","Speech","Debate","Press Conf","Other"],
                datasets: [{ data: [1299,1026,755,742,290,280,61], backgroundColor: COL, borderWidth: 0, hoverOffset: 6 }],
              }}
              options={{
                responsive: true, maintainAspectRatio: false, cutout: "62%",
                plugins: { legend: { display: true, position: "bottom", labels: { boxWidth: 7, padding: 5, color: T, font: { size: 8 } } } },
              }}
            />
          </div>
        </div>

        <div className="glass-card no-hover p-5">
          <CardTitle>Output Mix (Created)</CardTitle>
          <CardSub>By output type</CardSub>
          <div style={{ height: "220px" }}>
            <Doughnut
              data={{
                labels: ["Full Package","Key Moments","Chapters","My Key Moments","Summary"],
                datasets: [{ data: [4453,6377,2007,1237,840], backgroundColor: COL, borderWidth: 0, hoverOffset: 6 }],
              }}
              options={{
                responsive: true, maintainAspectRatio: false, cutout: "62%",
                plugins: { legend: { display: true, position: "bottom", labels: { boxWidth: 7, padding: 5, color: T, font: { size: 8 } } } },
              }}
            />
          </div>
        </div>
      </div>

      {/* Channel Scorecard Table */}
      <div className="glass-card no-hover p-5">
        <div className="flex items-center justify-between mb-3">
          <CardTitle>Channel Scorecard <InfoButton kpiId="car" /></CardTitle>
          <button
            onClick={() => setActiveTab("channels")}
            className="text-[9px] font-mono cursor-pointer transition-all px-3 py-1 rounded-full"
            style={{ background: "var(--acc3)", color: "var(--acc2)", border: "1px solid rgba(232,54,106,.2)" }}
          >
            Full analysis →
          </button>
        </div>
        <div style={{ overflowX: "auto" }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Channel</th>
                <th className="n">Uploaded</th>
                <th className="n">Created</th>
                <th className="n">Published</th>
                <th className="n">CAR</th>
                <th className="n">PCR%</th>
                <th className="n">PYR</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {(channels as Record<string,unknown>[]).map((ch) => {
                const pcr = ch.pcr as number;
                const pcrColor = pcr > 1 ? "#6ee7b7" : pcr > 0 ? "#fde68a" : "rgba(130,170,255,.28)";
                return (
                  <tr key={ch.channel as string}>
                    <td className="font-semibold" style={{ color: "var(--tx)" }}>{ch.channel as string}</td>
                    <td className="n">{(ch.uploaded as number).toLocaleString()}</td>
                    <td className="n">{(ch.created as number).toLocaleString()}</td>
                    <td className="n">{ch.published as number}</td>
                    <td className="n" style={{ color: "#c4b5fd" }}>{(ch.car as number).toFixed(2)}×</td>
                    <td className="n font-semibold" style={{ color: pcrColor }}>{pcr.toFixed(2)}%</td>
                    <td className="n" style={{ color: "#67e8f9" }}>{(ch.pyr as number).toFixed(2)}×</td>
                    <td>
                      <span
                        className="text-[8px] font-mono font-semibold px-2 py-[2px] rounded-full"
                        style={{
                          background: (ch.is_active as boolean) ? "rgba(16,185,129,.15)" : "rgba(100,116,139,.15)",
                          color: (ch.is_active as boolean) ? "#6ee7b7" : "#94a3b8",
                          border: `1px solid ${(ch.is_active as boolean) ? "rgba(16,185,129,.3)" : "rgba(100,116,139,.3)"}`,
                        }}
                      >
                        {(ch.is_active as boolean) ? "Active" : "Dormant"}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
