"use client";
import { useEffect, useState, useRef } from "react";
import { Bar, Scatter, Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, PointElement, ArcElement, Tooltip, Legend, BubbleController } from "chart.js";
import { fetchInputTypes, fetchLanguages, fetchOutputTypes, fetchUsers } from "@/lib/api";
import { CardTitle, CardSub } from "@/components/ui/Card";

ChartJS.register(CategoryScale, LinearScale, BarElement, PointElement, ArcElement, Tooltip, Legend, BubbleController);
const gc = () => ({ G: "rgba(255,255,255,.05)", T: "rgba(140,180,255,.42)" });

// ──────────────────────────────────────────────────────────────────
// CONTENT INTEL TAB
// ──────────────────────────────────────────────────────────────────
export function ContentIntelTab() {
  const [inputTypes, setInputTypes] = useState<Record<string, unknown>[]>([]);
  const [outputTypes, setOutputTypes] = useState<Record<string, unknown>[]>([]);
  const [languages, setLanguages] = useState<Record<string, unknown>[]>([]);
  const [users, setUsers] = useState<Record<string, unknown>[]>([]);

  useEffect(() => {
    fetchInputTypes().then(setInputTypes);
    fetchOutputTypes().then(setOutputTypes);
    fetchLanguages().then(setLanguages);
    fetchUsers(40).then(setUsers);
  }, []);

  const { G, T } = gc();
  const COL = ["#3b82f6","#10b981","#f59e0b","#e8366a","#8b5cf6","#06b6d4","#f97316","#64748b"];

  const scatterData = users.filter(u => (u.uploaded as number) > 5).map(u => ({
    x: u.uploaded as number,
    y: u.pcr as number,
    r: Math.max(3, Math.min(18, (u.uploaded as number) / 20)),
  }));

  const calendarMonths = ["Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec","Jan","Feb"];
  const pubData = [0,44,4,3,0,7,0,10,2,7,20,14];

  return (
    <div className="panel-enter flex flex-col gap-4">
      <div className="flex items-center gap-3 mb-1">
        <div>
          <div className="text-[22px] font-bold" style={{ color: "var(--tx)", letterSpacing: "-.5px" }}>Content Intelligence</div>
          <div className="text-[11px]" style={{ color: "var(--tx3)" }}>AI-driven insights · Mar 2025–Feb 2026</div>
        </div>
      </div>

      <div className="grid grid-cols-[1fr_0.6fr_0.6fr] gap-4">
        <div className="glass-card no-hover p-5">
          <CardTitle>Input × Output CAR Matrix</CardTitle>
          <CardSub>Input volume vs output amplification</CardSub>
          <div style={{ height: "220px" }}>
            <Bar
              data={{
                labels: inputTypes.map(i => i.input_type as string),
                datasets: [
                  { label: "CAR (×)", data: inputTypes.map(i => i.car as number), backgroundColor: COL, borderRadius: 4, borderWidth: 0, yAxisID: "y" },
                ],
              }}
              options={{
                responsive: true, maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                  x: { grid: { color: G }, ticks: { color: T, font: { size: 8 }, maxRotation: 30 } },
                  y: { grid: { color: G }, ticks: { color: T, font: { size: 9 } } },
                },
              }}
            />
          </div>
        </div>

        <div className="glass-card no-hover p-5">
          <CardTitle>Language PCR</CardTitle>
          <CardSub>English 1.03% vs Hindi 0.33%</CardSub>
          <div style={{ height: "120px" }}>
            <Doughnut
              data={{
                labels: languages.map(l => l.language as string),
                datasets: [{ data: languages.map(l => l.uploaded as number), backgroundColor: COL, borderWidth: 0 }],
              }}
              options={{ responsive: true, maintainAspectRatio: false, cutout: "55%", plugins: { legend: { display: true, position: "right", labels: { boxWidth: 6, padding: 4, color: T, font: { size: 8 } } } } }}
            />
          </div>
        </div>

        <div className="glass-card no-hover p-5">
          <CardTitle>Output PCR Rank</CardTitle>
          <CardSub>My Key Moments leads</CardSub>
          <div style={{ height: "120px" }}>
            <Bar
              data={{
                labels: outputTypes.map(o => (o.output_type as string).split(" ").slice(-1)[0]),
                datasets: [{ data: outputTypes.map(o => o.pcr as number), backgroundColor: COL, borderRadius: 3, borderWidth: 0 }],
              }}
              options={{ responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { grid: { color: G }, ticks: { color: T, font: { size: 8 } } }, y: { grid: { color: G }, ticks: { color: T, font: { size: 9 } } } } }}
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="glass-card no-hover p-5">
          <CardTitle>User × PCR Scatter</CardTitle>
          <CardSub>Bubble size = upload count</CardSub>
          <div style={{ height: "240px" }}>
            <Scatter
              data={{ datasets: [{ data: scatterData, backgroundColor: "rgba(139,92,246,.6)", borderColor: "#8b5cf6", borderWidth: 1 }] }}
              options={{
                responsive: true, maintainAspectRatio: false,
                plugins: { legend: { display: false }, tooltip: { callbacks: { label: ctx => `Uploads: ${(ctx.raw as Record<string,unknown>).x}, PCR: ${((ctx.raw as Record<string,unknown>).y as number).toFixed(2)}%` } } },
                scales: { x: { grid: { color: G }, ticks: { color: T, font: { size: 9 } }, title: { display: true, text: "Uploads", color: T, font: { size: 8 } } }, y: { grid: { color: G }, ticks: { color: T, font: { size: 9 } }, title: { display: true, text: "PCR%", color: T, font: { size: 8 } } } },
              }}
            />
          </div>
        </div>

        <div className="glass-card no-hover p-5">
          <CardTitle>Editorial Calendar Gaps</CardTitle>
          <CardSub>Zero-publish months highlighted in red</CardSub>
          <div style={{ height: "240px" }}>
            <Bar
              data={{
                labels: calendarMonths,
                datasets: [{
                  data: pubData,
                  backgroundColor: pubData.map(v => v === 0 ? "rgba(239,68,68,.4)" : "rgba(232,54,106,.6)"),
                  borderColor: pubData.map(v => v === 0 ? "rgba(239,68,68,.7)" : "#e8366a"),
                  borderWidth: 1, borderRadius: 3,
                }],
              }}
              options={{
                responsive: true, maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: { x: { grid: { color: G }, ticks: { color: T, font: { size: 9 } } }, y: { grid: { color: G }, ticks: { color: T, font: { size: 9 } } } },
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────────
// KNOWLEDGE GRAPH TAB (Interactive 3D canvas)
// ──────────────────────────────────────────────────────────────────
interface Node { id: string; label: string; type: string; size: number; x: number; y: number; z: number; color: string; }
interface Edge { from: string; to: string; }

const NODE_COLORS: Record<string, string> = {
  root: "#e8366a", channel: "#3b82f6", input: "#06b6d4",
  output: "#10b981", platform: "#f59e0b", user: "rgba(147,197,253,.65)",
};

function buildGraph(): { nodes: Node[]; edges: Edge[] } {
  const nodes: Node[] = [
    { id: "root", label: "CLIENT 1", type: "root", size: 18, x: 0, y: 0, z: 0, color: NODE_COLORS.root },
  ];
  const edges: Edge[] = [];
  const channels = ["A","B","C","D","E","F","G","H"];
  channels.forEach((ch, i) => {
    const angle = (i / channels.length) * Math.PI * 2;
    const r = 120;
    nodes.push({ id: `ch_${ch}`, label: `Ch ${ch}`, type: "channel", size: 10, x: Math.cos(angle) * r, y: Math.sin(angle) * r, z: (Math.random() - 0.5) * 60, color: NODE_COLORS.channel });
    edges.push({ from: "root", to: `ch_${ch}` });
  });
  ["interview","news bulletin","speech","debate","discussion-show"].forEach((inp, i) => {
    const angle = (i / 5) * Math.PI * 2 + 0.3;
    nodes.push({ id: `inp_${i}`, label: inp, type: "input", size: 8, x: Math.cos(angle) * 200, y: Math.sin(angle) * 200, z: (Math.random() - 0.5) * 80, color: NODE_COLORS.input });
    edges.push({ from: "root", to: `inp_${i}` });
  });
  ["YouTube","Reels","Shorts","Facebook","Instagram"].forEach((plat, i) => {
    const angle = (i / 5) * Math.PI * 2 + 0.8;
    nodes.push({ id: `plat_${i}`, label: plat, type: "platform", size: 9, x: Math.cos(angle) * 170, y: Math.sin(angle) * 170, z: (Math.random() - 0.5) * 50, color: NODE_COLORS.platform });
    edges.push({ from: "root", to: `plat_${i}` });
  });
  return { nodes, edges };
}

export function KnowledgeGraphTab() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameRef = useRef<number>(0);
  const rotRef = useRef({ x: 0.3, y: 0 });
  const dragRef = useRef({ dragging: false, lastX: 0, lastY: 0 });
  const { nodes, edges } = buildGraph();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    let raf: number;

    const resize = () => { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; };
    resize();
    window.addEventListener("resize", resize);

    const proj = (x: number, y: number, z: number) => {
      const rx = rotRef.current.x, ry = rotRef.current.y;
      const cosX = Math.cos(rx), sinX = Math.sin(rx);
      const cosY = Math.cos(ry), sinY = Math.sin(ry);
      const x2 = x * cosY + z * sinY;
      const z2 = -x * sinY + z * cosY;
      const y2 = y * cosX - z2 * sinX;
      const z3 = y * sinX + z2 * cosX;
      const fov = 600;
      const scale = fov / (fov + z3 + 300);
      return { px: x2 * scale + canvas.width / 2, py: y2 * scale + canvas.height / 2, scale, depth: z3 };
    };

    const draw = () => {
      rotRef.current.y += 0.003;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw edges
      edges.forEach(e => {
        const from = nodes.find(n => n.id === e.from)!;
        const to = nodes.find(n => n.id === e.to)!;
        const pf = proj(from.x, from.y, from.z);
        const pt = proj(to.x, to.y, to.z);
        ctx.beginPath();
        ctx.moveTo(pf.px, pf.py);
        ctx.lineTo(pt.px, pt.py);
        ctx.strokeStyle = "rgba(59,130,246,.12)";
        ctx.lineWidth = 0.5;
        ctx.stroke();
      });

      // Draw nodes
      const projected = nodes.map(n => ({ ...proj(n.x, n.y, n.z), node: n })).sort((a, b) => a.depth - b.depth);
      projected.forEach(({ px, py, scale, node }) => {
        const r = node.size * scale;
        const alpha = Math.min(1, 0.4 + (scale - 0.3) * 1.5);
        ctx.beginPath();
        ctx.arc(px, py, r, 0, Math.PI * 2);
        ctx.fillStyle = node.color.replace(")", `,${alpha})`).replace("rgb(", "rgba(").replace("#", "") ;
        const col = node.color;
        // Simple fill
        ctx.fillStyle = col;
        ctx.globalAlpha = alpha;
        ctx.fill();
        ctx.globalAlpha = 1;

        if (scale > 0.7 && node.size > 8) {
          ctx.font = `${Math.round(8 * scale)}px JetBrains Mono, monospace`;
          ctx.fillStyle = "rgba(226,237,255,.65)";
          ctx.textAlign = "center";
          ctx.fillText(node.label, px, py + r + 10 * scale);
        }
      });

      raf = requestAnimationFrame(draw);
    };

    draw();

    const onDown = (e: MouseEvent) => { dragRef.current = { dragging: true, lastX: e.clientX, lastY: e.clientY }; };
    const onUp = () => { dragRef.current.dragging = false; };
    const onMove = (e: MouseEvent) => {
      if (!dragRef.current.dragging) return;
      rotRef.current.y += (e.clientX - dragRef.current.lastX) * 0.006;
      rotRef.current.x += (e.clientY - dragRef.current.lastY) * 0.006;
      dragRef.current.lastX = e.clientX;
      dragRef.current.lastY = e.clientY;
    };
    canvas.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    window.addEventListener("mousemove", onMove);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  const legend = [
    { color: NODE_COLORS.root, label: "Client root" },
    { color: NODE_COLORS.channel, label: "Channels" },
    { color: NODE_COLORS.input, label: "Input types" },
    { color: NODE_COLORS.output, label: "Output types" },
    { color: NODE_COLORS.platform, label: "Platforms" },
  ];

  return (
    <div className="panel-enter flex flex-col gap-4">
      <div>
        <div className="text-[22px] font-bold" style={{ color: "var(--tx)", letterSpacing: "-.5px" }}>Knowledge Graph</div>
        <div className="text-[11px]" style={{ color: "var(--tx3)" }}>Interactive 3D · drag to rotate</div>
      </div>

      <div className="glass-card no-hover" style={{ height: "420px", position: "relative", overflow: "hidden" }}>
        <canvas ref={canvasRef} style={{ width: "100%", height: "100%", cursor: "grab" }} />
        {/* Legend overlay */}
        <div className="absolute top-4 left-4 p-3 rounded-xl" style={{ background: "rgba(4,8,18,.75)", border: "1px solid var(--bd)", backdropFilter: "blur(12px)" }}>
          <div className="text-[8px] font-mono uppercase tracking-[.12em] mb-2" style={{ color: "var(--tx3)" }}>Node Legend</div>
          <div className="flex flex-col gap-2">
            {legend.map(l => (
              <div key={l.label} className="flex items-center gap-2">
                <div className="w-[10px] h-[10px] rounded-full flex-shrink-0" style={{ background: l.color, boxShadow: `0 0 8px ${l.color}` }} />
                <span className="text-[10px]" style={{ color: "var(--tx2)" }}>{l.label}</span>
              </div>
            ))}
          </div>
        </div>
        {/* Stats overlay */}
        <div className="absolute top-4 right-4 p-3 rounded-xl" style={{ background: "rgba(4,8,18,.75)", border: "1px solid var(--bd)", backdropFilter: "blur(12px)" }}>
          <div className="grid grid-cols-3 gap-4">
            {[{ v: nodes.length, l: "Total nodes" }, { v: edges.length, l: "Edges" }, { v: "5", l: "Node types" }].map(s => (
              <div key={s.l}>
                <div className="text-[20px] font-bold font-mono" style={{ color: "var(--tx)" }}>{s.v}</div>
                <div className="text-[9px]" style={{ color: "var(--tx3)" }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Metric Dictionary */}
      <div className="glass-card no-hover p-5">
        <CardTitle>Metric Dictionary</CardTitle>
        <div className="grid grid-cols-3 gap-3 mt-3">
          {[
            { abbr: "PCR", name: "Publish Conversion Rate", formula: "Published ÷ Created × 100", val: "0.74%", status: "critical" },
            { abbr: "CAR", name: "Content Amplification Ratio", formula: "Created ÷ Uploaded", val: "3.35×", status: "healthy" },
            { abbr: "PYR", name: "Processing Yield Rate", formula: "Cre Hrs ÷ Upl Hrs", val: "1.68×", status: "healthy" },
            { abbr: "UPI", name: "User Productivity Index", formula: "Created ÷ Uploaded per user", val: "1.47–4.88×", status: "warning" },
            { abbr: "ITPE", name: "Input Type Publish Efficiency", formula: "Published ÷ Created [per type]", val: "0.21–3.80%", status: "warning" },
            { abbr: "DCS", name: "Data Completeness Score", formula: "Complete rows ÷ Total rows × 100", val: "~80%", status: "critical" },
          ].map(m => (
            <div key={m.abbr} className="p-3 rounded-xl" style={{ background: "var(--sf)", border: "1px solid var(--bd)" }}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-bold font-mono" style={{ color: "var(--acc2)" }}>{m.abbr}</span>
                <span
                  className="text-[7px] font-mono font-semibold px-2 py-[1px] rounded-full"
                  style={{
                    background: m.status === "healthy" ? "rgba(16,185,129,.15)" : m.status === "critical" ? "rgba(239,68,68,.15)" : "rgba(245,158,11,.15)",
                    color: m.status === "healthy" ? "#6ee7b7" : m.status === "critical" ? "#fca5a5" : "#fde68a",
                  }}
                >
                  {m.status}
                </span>
              </div>
              <div className="text-[10px] font-semibold mb-1" style={{ color: "var(--tx)" }}>{m.name}</div>
              <div className="text-[9px] font-mono mb-2" style={{ color: "var(--tx3)" }}>{m.formula}</div>
              <div className="text-[11px] font-bold font-mono" style={{ color: "var(--tx2)" }}>{m.val}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
