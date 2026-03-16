"use client";
import { useEffect, useState } from "react";
import { Bar } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Tooltip, Legend } from "chart.js";
import { fetchChannels, fetchChannelUsers, fetchPlatformMatrix } from "@/lib/api";
import { CardTitle, CardSub } from "@/components/ui/Card";
import { InfoButton } from "@/components/ui/KpiModal";
import { useAppStore } from "@/store/appStore";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);
const gc = () => ({ G: "rgba(255,255,255,.05)", T: "rgba(140,180,255,.42)" });

export default function ChannelsTab() {
  const [channels, setChannels] = useState<Record<string, unknown>[]>([]);
  const [chUsers, setChUsers] = useState<Record<string, unknown>[]>([]);
  const [platMatrix, setPlatMatrix] = useState<{ channels: string[]; platforms: string[]; matrix: number[][] } | null>(null);
  const { setFilter } = useAppStore();

  useEffect(() => {
    fetchChannels().then(setChannels);
    fetchChannelUsers().then(setChUsers);
    fetchPlatformMatrix().then(setPlatMatrix);
  }, []);

  const { G, T } = gc();
  const ch = channels.map(c => c.channel as string);
  const chPcr = channels.map(c => c.pcr as number);
  const chCar = channels.map(c => c.car as number);
  const chUpl = channels.map(c => c.uploaded as number);
  const chCre = channels.map(c => c.created as number);
  const chPub = channels.map(c => c.published as number);

  const users = chUsers.slice(0, 20);
  const usrNames = users.map(u => (u.user as string).slice(0, 13));
  const usrUpi = users.map(u => u.upi as number);

  return (
    <div className="panel-enter flex flex-col gap-4">
      {/* PCR + CAR charts */}
      <div className="grid grid-cols-2 gap-4">
        <div className="glass-card no-hover p-5">
          <CardTitle>PCR by Channel <InfoButton kpiId="pcr" /></CardTitle>
          <CardSub>Publish Conversion Rate — click to cross-filter</CardSub>
          <div style={{ height: "220px" }}>
            <Bar
              data={{
                labels: ch,
                datasets: [{
                  data: chPcr,
                  backgroundColor: chPcr.map(v => v > 0 ? "rgba(16,185,129,.5)" : "rgba(255,255,255,.04)"),
                  borderColor: chPcr.map(v => v > 0 ? "#10b981" : "rgba(255,255,255,.08)"),
                  borderWidth: 1, borderRadius: 3,
                }],
              }}
              options={{
                responsive: true, maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: { x: { grid: { color: G }, ticks: { color: T, font: { size: 9 } } }, y: { grid: { color: G }, ticks: { color: T, font: { size: 9 } }, title: { display: true, text: "PCR (%)", color: T, font: { size: 8 } } } },
                onClick: (_e, elements) => {
                  if (elements.length > 0) {
                    const idx = elements[0].index;
                    setFilter("channel", ch[idx]);
                  }
                },
              }}
            />
          </div>
        </div>

        <div className="glass-card no-hover p-5">
          <CardTitle>CAR by Channel <InfoButton kpiId="car" /></CardTitle>
          <CardSub>Content Amplification Ratio</CardSub>
          <div style={{ height: "220px" }}>
            <Bar
              data={{
                labels: ch,
                datasets: [{
                  data: chCar,
                  backgroundColor: chCar.map(v => v >= 5 ? "rgba(245,158,11,.6)" : v >= 3 ? "rgba(139,92,246,.5)" : "rgba(255,255,255,.07)"),
                  borderRadius: 3, borderWidth: 0,
                }],
              }}
              options={{
                responsive: true, maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: { x: { grid: { color: G }, ticks: { color: T, font: { size: 9 } } }, y: { grid: { color: G }, ticks: { color: T, font: { size: 9 } }, title: { display: true, text: "CAR (×)", color: T, font: { size: 8 } } } },
              }}
            />
          </div>
        </div>
      </div>

      {/* Funnel + Heatmap */}
      <div className="grid grid-cols-2 gap-4">
        <div className="glass-card no-hover p-5">
          <CardTitle>Upload→Create→Publish Funnel (Top 10)</CardTitle>
          <div style={{ height: "220px" }}>
            <Bar
              data={{
                labels: ch.slice(0, 10),
                datasets: [
                  { label: "Uploaded", data: chUpl.slice(0, 10), backgroundColor: "rgba(59,130,246,.4)" },
                  { label: "Created", data: chCre.slice(0, 10), backgroundColor: "rgba(16,185,129,.35)" },
                  { label: "Published", data: chPub.slice(0, 10), backgroundColor: "rgba(232,54,106,.65)" },
                ],
              }}
              options={{
                responsive: true, maintainAspectRatio: false,
                plugins: { legend: { display: true, labels: { boxWidth: 8, padding: 8, color: T, font: { size: 9 } } } },
                scales: { x: { grid: { color: G }, ticks: { color: T, font: { size: 9 } } }, y: { grid: { color: G }, ticks: { color: T, font: { size: 9 } } } },
              }}
            />
          </div>
        </div>

        {/* Heatmap */}
        <div className="glass-card no-hover p-5">
          <CardTitle>Platform × Channel Heatmap <InfoButton kpiId="pdi" /></CardTitle>
          <CardSub>Published count per platform</CardSub>
          <div style={{ overflowX: "auto", marginTop: "8px" }}>
            {platMatrix && (() => {
              const maxVal = Math.max(...platMatrix.matrix.flat());
              return (
                <table style={{ borderCollapse: "collapse", fontSize: "9px", fontFamily: "var(--fm)", width: "100%" }}>
                  <thead>
                    <tr>
                      <th style={{ padding: "5px 8px", color: "var(--tx3)", fontWeight: 500, textAlign: "left", fontSize: "8px" }}></th>
                      {platMatrix.platforms.map(p => (
                        <th key={p} style={{ padding: "5px 6px", color: "var(--tx3)", fontWeight: 500, fontSize: "8px", textAlign: "center" }}>{p.slice(0, 6)}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {platMatrix.channels.map((channel, ci) => (
                      <tr key={channel}>
                        <td style={{ padding: "5px 8px", color: "var(--tx2)", fontWeight: 600, paddingRight: "10px" }}>{channel}</td>
                        {platMatrix.matrix[ci].map((v, pi) => {
                          const a = v > 0 ? 0.12 + (v / maxVal) * 0.78 : 0;
                          return (
                            <td
                              key={pi}
                              style={{
                                padding: "5px 6px", textAlign: "center",
                                background: `rgba(59,130,246,${a.toFixed(2)})`,
                                border: "1px solid var(--bd)",
                                color: v > 0 ? "rgba(147,197,253,.9)" : "var(--tx3)",
                              }}
                            >
                              {v || "—"}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              );
            })()}
          </div>
        </div>
      </div>

      {/* UPI + Channel-User Table */}
      <div className="grid grid-cols-2 gap-4">
        <div className="glass-card no-hover p-5">
          <CardTitle>User Productivity Index — Top 20 <InfoButton kpiId="upi" /></CardTitle>
          <CardSub>Created ÷ Uploaded per user</CardSub>
          <div style={{ height: "250px" }}>
            <Bar
              data={{
                labels: usrNames,
                datasets: [{
                  data: usrUpi,
                  backgroundColor: usrUpi.map(v => v >= 4 ? "rgba(139,92,246,.7)" : v >= 2.5 ? "rgba(59,130,246,.55)" : "rgba(255,255,255,.08)"),
                  borderRadius: 3, borderWidth: 0,
                }],
              }}
              options={{
                indexAxis: "y" as const,
                responsive: true, maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                  x: { grid: { color: G }, ticks: { color: T, font: { size: 9 } } },
                  y: { grid: { display: false }, ticks: { color: T, font: { size: 8 } } },
                },
              }}
            />
          </div>
        </div>

        <div className="glass-card no-hover p-5">
          <CardTitle>Channel × User Detail <InfoButton kpiId="upi" /></CardTitle>
          <div style={{ overflowX: "auto", maxHeight: "270px", overflowY: "auto", marginTop: "8px" }}>
            <table className="data-table" style={{ minWidth: "500px" }}>
              <thead>
                <tr>
                  <th>Ch</th><th>User</th><th className="n">Upl</th>
                  <th className="n">Cre</th><th className="n">Pub</th><th className="n">PCR%</th>
                </tr>
              </thead>
              <tbody>
                {chUsers.slice(0, 30).map((row, i) => (
                  <tr key={i}>
                    <td style={{ color: "var(--tx)", fontWeight: 600 }}>{row.channel as string}</td>
                    <td style={{ color: "var(--tx2)" }}>{row.user as string}</td>
                    <td className="n">{(row.uploaded as number).toLocaleString()}</td>
                    <td className="n">{(row.created as number).toLocaleString()}</td>
                    <td className="n">{row.published as number}</td>
                    <td className="n" style={{ color: (row.pcr as number) > 0 ? "#6ee7b7" : "rgba(130,170,255,.28)", fontWeight: 600 }}>
                      {(row.pcr as number).toFixed(2)}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
