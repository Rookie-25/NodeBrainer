// "use client";
// import { useState, useRef, useEffect } from "react";
// import { useAppStore } from "@/store/appStore";
// import { sendChat } from "@/lib/api";
// import toast from "react-hot-toast";

// interface Message {
//   role: "user" | "assistant";
//   content: string;
//   chart?: { type: string; title: string; labels: string[]; datasets: { label: string; data: number[] }[]; colors?: string[] } | null;
//   sql?: string | null;
// }

// const SUGGESTED = [
//   "Which channel has the highest PCR?",
//   "What is CAR?",
//   "Show me the top 5 users by uploads",
//   "Which input type converts best?",
//   "How many dormant channels are there?",
//   "Compare English vs Hindi publishing",
// ];

// const MODE_LABELS = {
//   analytics: { icon: "⊕", label: "Deep Analytics", desc: "Text-to-SQL on real data" },
//   definitions: { icon: "◈", label: "Definitions", desc: "KPI metric dictionary" },
//   quality: { icon: "⚠", label: "Data Quality", desc: "ETL errors & anomalies" },
// };

// export function CopilotSidebar() {
//   const { copilotOpen, toggleCopilot, copilotMode, setCopilotMode } = useAppStore();
//   const [messages, setMessages] = useState<Message[]>([
//     {
//       role: "assistant",
//       content: "Hi! I'm the Frammer AI Copilot. I can answer questions about your analytics data, explain KPI definitions, or surface data quality issues. Try asking me something!",
//     },
//   ]);
//   const [input, setInput] = useState("");
//   const [loading, setLoading] = useState(false);
//   const endRef = useRef<HTMLDivElement>(null);

//   useEffect(() => {
//     endRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [messages]);

//   const send = async (text?: string) => {
//     const msg = (text || input).trim();
//     if (!msg || loading) return;
//     setInput("");
//     const userMsg: Message = { role: "user", content: msg };
//     const history = messages.map(m => ({ role: m.role, content: m.content }));
//     setMessages(prev => [...prev, userMsg, { role: "assistant", content: "…" }]);
//     setLoading(true);
//     try {
//       const res = await sendChat({ message: msg, history, mode: copilotMode });
//       setMessages(prev => [
//         ...prev.slice(0, -1),
//         { role: "assistant", content: res.reply, chart: res.chart, sql: res.sql },
//       ]);
//     } catch {
//       setMessages(prev => [
//         ...prev.slice(0, -1),
//         {
//           role: "assistant",
//           content: "⚠ Could not reach the backend. Make sure `ANTHROPIC_API_KEY` is set in your `.env` and the backend is running.",
//         },
//       ]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div
//       className={`copilot-sidebar flex flex-col ${copilotOpen ? "open" : ""}`}
//       style={{ fontFamily: "var(--fh)" }}
//     >
//       {/* Header */}
//       <div className="flex items-center justify-between flex-shrink-0 p-4" style={{ borderBottom: "1px solid var(--bd)" }}>
//         <div>
//           <div className="font-bold text-[14px]" style={{ color: "var(--tx)", letterSpacing: "-.3px" }}>
//             ✦ AI Copilot
//           </div>
//           <div className="text-[9px] font-mono mt-[1px]" style={{ color: "var(--tx3)" }}>
//             Frammer Intelligence · NLQ
//           </div>
//         </div>
//         <button
//           onClick={toggleCopilot}
//           className="w-7 h-7 rounded-full flex items-center justify-center text-[14px] transition-all"
//           style={{ background: "var(--sf2)", border: "1px solid var(--bd)", color: "var(--tx2)" }}
//         >×</button>
//       </div>

//       {/* Mode selector */}
//       <div className="flex gap-1 flex-shrink-0 p-3" style={{ borderBottom: "1px solid var(--bd)" }}>
//         {(Object.entries(MODE_LABELS) as [keyof typeof MODE_LABELS, typeof MODE_LABELS[keyof typeof MODE_LABELS]][]).map(([key, { icon, label }]) => (
//           <button
//             key={key}
//             onClick={() => setCopilotMode(key)}
//             className="flex-1 py-2 rounded-[9px] text-[9px] font-mono font-semibold cursor-pointer transition-all"
//             style={{
//               background: copilotMode === key ? "var(--acc3)" : "var(--sf)",
//               border: `1px solid ${copilotMode === key ? "rgba(232,54,106,.3)" : "var(--bd)"}`,
//               color: copilotMode === key ? "var(--acc2)" : "var(--tx3)",
//             }}
//           >
//             {icon} {label}
//           </button>
//         ))}
//       </div>

//       {/* Messages */}
//       <div className="flex-1 overflow-y-auto p-3 flex flex-col gap-2">
//         {messages.map((m, i) => (
//           <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
//             <div
//               className="rounded-2xl px-3 py-2 max-w-[90%] text-[11px] leading-relaxed"
//               style={{
//                 background: m.role === "user" ? "var(--acc3)" : "var(--sf2)",
//                 border: `1px solid ${m.role === "user" ? "rgba(232,54,106,.25)" : "var(--bd)"}`,
//                 color: m.role === "user" ? "var(--acc2)" : "var(--tx)",
//                 borderRadius: m.role === "user" ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
//               }}
//             >
//               {m.content === "…" ? (
//                 <div className="flex gap-1 items-center h-4">
//                   {[0, 1, 2].map(j => (
//                     <div
//                       key={j}
//                       className="w-[5px] h-[5px] rounded-full"
//                       style={{
//                         background: "var(--acc)",
//                         animation: `bounce 1s ease-in-out ${j * 0.15}s infinite`,
//                       }}
//                     />
//                   ))}
//                 </div>
//               ) : (
//                 <div style={{ whiteSpace: "pre-wrap" }}>{m.content}</div>
//               )}

//               {/* SQL disclosure */}
//               {m.sql && (
//                 <details className="mt-2">
//                   <summary className="text-[8px] font-mono cursor-pointer" style={{ color: "var(--tx3)" }}>
//                     View SQL ▾
//                   </summary>
//                   <pre
//                     className="mt-1 text-[8px] rounded p-2 overflow-x-auto"
//                     style={{ background: "rgba(0,0,0,.3)", color: "#67e8f9", fontFamily: "var(--fm)" }}
//                   >
//                     {m.sql}
//                   </pre>
//                 </details>
//               )}

//               {/* Inline chart spec preview */}
//               {m.chart && (
//                 <div
//                   className="mt-2 p-2 rounded-lg text-[8px] font-mono"
//                   style={{ background: "rgba(59,130,246,.1)", border: "1px solid rgba(59,130,246,.2)", color: "#93c5fd" }}
//                 >
//                   📊 {m.chart.title} ({m.chart.type} chart) — {m.chart.labels?.length || 0} data points
//                   <button
//                     className="ml-2 underline cursor-pointer"
//                     onClick={() => toast("Chart widgets coming soon — add to dashboard is in roadmap!", { icon: "📊" })}
//                     style={{ color: "var(--blue2)" }}
//                   >
//                     ➕ Add to Dashboard
//                   </button>
//                 </div>
//               )}
//             </div>
//           </div>
//         ))}
//         <div ref={endRef} />
//       </div>

//       {/* Suggestions */}
//       {messages.length < 3 && (
//         <div className="flex-shrink-0 px-3 pb-2 flex flex-wrap gap-1">
//           {SUGGESTED.slice(0, 4).map((s, i) => (
//             <button
//               key={i}
//               onClick={() => send(s)}
//               className="text-[9px] font-mono px-2 py-1 rounded-full cursor-pointer transition-all"
//               style={{ background: "var(--sf)", border: "1px solid var(--bd)", color: "var(--tx3)" }}
//             >
//               {s}
//             </button>
//           ))}
//         </div>
//       )}

//       {/* Input */}
//       <div
//         className="flex-shrink-0 flex gap-2 p-3"
//         style={{ borderTop: "1px solid var(--bd)" }}
//       >
//         <input
//           value={input}
//           onChange={e => setInput(e.target.value)}
//           onKeyDown={e => e.key === "Enter" && !e.shiftKey && send()}
//           placeholder="Ask anything about your data…"
//           className="flex-1 rounded-[9px] px-3 py-2 text-[11px] outline-none transition-all"
//           style={{
//             background: "var(--inp)", border: "1px solid var(--bd)",
//             color: "var(--tx)", fontFamily: "var(--fh)",
//           }}
//           onFocus={e => (e.target.style.borderColor = "rgba(59,130,246,.5)")}
//           onBlur={e => (e.target.style.borderColor = "var(--bd)")}
//         />
//         <button
//           onClick={() => send()}
//           disabled={!input.trim() || loading}
//           className="w-9 h-9 rounded-[9px] flex items-center justify-center font-bold text-[14px] flex-shrink-0 cursor-pointer transition-all disabled:opacity-40"
//           style={{ background: "var(--acc)", color: "#fff" }}
//         >
//           ↑
//         </button>
//       </div>
//     </div>
//   );
// }

"use client";
import { useState, useRef, useEffect, useCallback } from "react";
import { Bar, Line, Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, LineElement, PointElement, ArcElement, Tooltip, Legend, Filler } from "chart.js";
import { useAppStore, CopilotMode } from "@/store/appStore";
import { sendChat, fetchCopilotModes } from "@/lib/api";
import toast from "react-hot-toast";

interface Message {
  role: "user" | "assistant";
  content: string;
  chart?: { type: string; title: string; labels: string[]; datasets: { label: string; data: number[] }[]; colors?: string[] } | null;
  sql?: string | null;
}

ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, ArcElement, Tooltip, Legend, Filler);

const gc = () => ({ G: "rgba(255,255,255,.05)", T: "rgba(140,180,255,.42)" });

// ── Inline Chart Renderer ─────────────────────────────────────────────────────
function InlineChart({ chart }: { chart: { type: string; title: string; labels: string[]; datasets: { label: string; data: number[]; color?: string }[] } }) {
  const { G, T } = gc();
  const COL = ["#3b82f6","#10b981","#f59e0b","#e8366a","#8b5cf6","#06b6d4","#f97316"];

  const datasets = chart.datasets.map((ds, i) => ({
    label: ds.label,
    data: ds.data,
    backgroundColor: chart.type === "line"
      ? `${ds.color || COL[i % COL.length]}22`
      : ds.color || COL[i % COL.length],
    borderColor: ds.color || COL[i % COL.length],
    borderWidth: 1.5,
    borderRadius: chart.type === "bar" ? 3 : undefined,
    fill: chart.type === "line" ? true : undefined,
    tension: chart.type === "line" ? 0.3 : undefined,
    pointRadius: chart.type === "line" ? 3 : undefined,
    hoverOffset: chart.type === "donut" ? 6 : undefined,
  }));

  const baseOpts = {
    responsive: true, maintainAspectRatio: false,
    plugins: {
      legend: { display: true, position: "bottom" as const, labels: { boxWidth: 7, padding: 5, color: T, font: { size: 8 } } },
    },
    scales: chart.type !== "donut" ? {
      x: { grid: { color: G }, ticks: { color: T, font: { size: 8 }, maxRotation: 30 } },
      y: { grid: { color: G }, ticks: { color: T, font: { size: 9 } } },
    } : undefined,
  };

  const data = { labels: chart.labels, datasets };

  return (
    <div className="mt-2 rounded-xl overflow-hidden" style={{ background: "rgba(0,0,0,.25)", border: "1px solid rgba(255,255,255,.08)" }}>
      <div className="flex items-center justify-between px-3 py-2" style={{ borderBottom: "1px solid rgba(255,255,255,.06)" }}>
        <span className="text-[9px] font-mono font-semibold" style={{ color: "var(--acc2)" }}>📊 {chart.title}</span>
        <span className="text-[7px] font-mono uppercase" style={{ color: "var(--tx3)" }}>{chart.type}</span>
      </div>
      <div style={{ height: "160px", padding: "8px" }}>
        {chart.type === "bar"   && <Bar   data={data} options={baseOpts as Parameters<typeof Bar>[0]["options"]}   />}
        {chart.type === "line"  && <Line  data={data} options={baseOpts as Parameters<typeof Line>[0]["options"]}  />}
        {chart.type === "donut" && <Doughnut data={{ labels: chart.labels, datasets: [{ data: chart.datasets[0]?.data || [], backgroundColor: COL, borderWidth: 0, hoverOffset: 6 }] }} options={{ responsive: true, maintainAspectRatio: false, cutout: "55%", plugins: { legend: { display: true, position: "bottom", labels: { boxWidth: 6, padding: 4, color: T, font: { size: 8 } } } } }} />}
      </div>
    </div>
  );
}

// ── Message Bubble ────────────────────────────────────────────────────────────
// interface Msg {
//   role: "user" | "assistant";
//   content: string;
//   chart?: unknown;
//   sql?: string | null;
//   insight?: string;
// }
interface Message {
  role: "user" | "assistant";
  content: string;
  chart?: { type: string; title: string; labels: string[]; datasets: { label: string; data: number[] }[]; colors?: string[] } | null;
  sql?: string | null;
  insight?: string; // <-- ADD THIS LINE
}
function MessageBubble({ m }: { m: Message }) {
  const [sqlOpen, setSqlOpen] = useState(false);
  const { addDynamicWidget, activeTab } = useAppStore();

  const handleAddToWidget = () => {
    if (!m.chart) return;
    const id = `copilot_${Date.now()}`;
    const chart = m.chart as { title: string };
    addDynamicWidget({ id, title: chart.title || "Copilot Chart", chart: m.chart, tab: activeTab });
    toast.success("Chart added to widget palette!");
  };

  return (
    <div className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
      <div
        className="rounded-2xl px-3 py-2 text-[11px] leading-relaxed"
        style={{
          maxWidth: "92%",
          background: m.role === "user" ? "var(--acc3)" : "var(--sf2)",
          border: `1px solid ${m.role === "user" ? "rgba(232,54,106,.25)" : "var(--bd)"}`,
          color: m.role === "user" ? "var(--acc2)" : "var(--tx)",
          borderRadius: m.role === "user" ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
        }}
      >
        {m.content === "…" ? (
          <div className="flex gap-1 items-center h-4">
            {[0,1,2].map(j => (
              <div key={j} className="w-[5px] h-[5px] rounded-full"
                style={{ background: "var(--acc)", animation: `bounce 1s ease-in-out ${j * 0.15}s infinite` }} />
            ))}
          </div>
        ) : (
          <div style={{ whiteSpace: "pre-wrap" }}>{m.content}</div>
        )}

        {/* Insight callout */}
        {m.insight && m.role ==="assistant" && m.content !=="..." && (
          <div 
           className="mt-2 p-2 rounded-lg text-[9px]"
           style={{
           background: "rgba(16,185,129,0.08)",
           border: "1px solid rgba(16,185,129,.2)",
           color: "#6ee7b7",
           }}
          >
            {m.insight}
          </div>
        )}
        

        {/* Inline chart */}
        {m.chart && <InlineChart chart={m.chart as never} />}

        {/* Add to dashboard button */}
        {m.chart && (
          <button
            onClick={handleAddToWidget}
            className="mt-2 w-full text-[9px] font-mono py-1 rounded-lg cursor-pointer transition-all"
            style={{ background: "rgba(59,130,246,.12)", border: "1px solid rgba(59,130,246,.25)", color: "#93c5fd" }}
          >
            ➕ Add to Dashboard
          </button>
        )}

        {/* SQL disclosure */}
        {m.sql && (
          <div className="mt-2">
            <button
              onClick={() => setSqlOpen(v => !v)}
              className="text-[8px] font-mono cursor-pointer"
              style={{ color: "var(--tx3)" }}
            >
              {sqlOpen ? "▲" : "▾"} SQL query
            </button>
            {sqlOpen && (
              <pre className="mt-1 text-[8px] rounded p-2 overflow-x-auto"
                style={{ background: "rgba(0,0,0,.3)", color: "#67e8f9", fontFamily: "var(--fm)" }}>
                {m.sql}
              </pre>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// ── Mode config ───────────────────────────────────────────────────────────────
const MODE_STATIC = [
  { id: "analytics",   icon: "⊕", label: "Analytics",   available: true },
  { id: "definitions", icon: "◈", label: "Definitions",  available: true },
  { id: "quality",     icon: "⚠", label: "Quality",      available: true },
  { id: "web",         icon: "🌐", label: "Web",          available: false },
] as const;

const SUGGESTED = [
  "Which channel has the highest PCR?",
  "What is CAR?",
  "Show PCR by input type as a bar chart",
  "How many dormant channels are there?",
  "Top 5 users by uploads",
  "Compare English vs Hindi publishing",
];

// ── Main Component ────────────────────────────────────────────────────────────
export function CopilotSidebar() {
  const { copilotOpen, toggleCopilot, copilotMode, setCopilotMode } = useAppStore();
  const [messages, setMessages] = useState<Message[]>([{
    role: "assistant",
    content: "Hi! I'm the Frammer AI Copilot. I can query your data with SQL, explain KPIs, run anomaly analysis, or search the web. Try asking something!",
  }]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [modes, setModes] = useState(MODE_STATIC as unknown as { id: string; icon: string; label: string; available: boolean }[]);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  // Fetch live mode availability (web mode needs Tavily key)
  useEffect(() => {
    fetchCopilotModes().then((res: { modes: { id: string; icon: string; label: string; available: boolean }[] }) => {
      if (res.modes) setModes(res.modes.map((m: { id: string; icon: string; label: string; available: boolean }) => ({ ...m, icon: MODE_STATIC.find(s => s.id === m.id)?.icon || "◈" })));
    }).catch(() => {});
  }, []);

  // Listen for prefill events from other components (command palette, context menu)
  useEffect(() => {
    const handler = (e: CustomEvent) => {
      const msg = e.detail?.message;
      if (msg) { setInput(msg); }
    };
    window.addEventListener("copilot-prefill", handler as EventListener);
    return () => window.removeEventListener("copilot-prefill", handler as EventListener);
  }, []);

  const send = useCallback(async (text?: string) => {
    const msg = (text || input).trim();
    if (!msg || loading) return;
    setInput("");
    const history = messages.map(m => ({ role: m.role, content: m.content }));
    setMessages(prev => [...prev, { role: "user", content: msg }, { role: "assistant", content: "…" }]);
    setLoading(true);
    try {
      const res = await sendChat({ message: msg, history, mode: copilotMode });
      setMessages(prev => [
        ...prev.slice(0, -1),
        { role: "assistant", content: res.reply, chart: res.chart, sql: res.sql, insight: res.insight },
      ]);
    } catch {
      setMessages(prev => [
        ...prev.slice(0, -1),
        { role: "assistant", content: "⚠ Backend unreachable. Ensure the backend is running and GROQ_API_KEY is set in .env." },
      ]);
    } finally {
      setLoading(false);
    }
  }, [input, loading, messages, copilotMode]);

  return (
    <div className={`copilot-sidebar flex flex-col ${copilotOpen ? "open" : ""}`} style={{ fontFamily: "var(--fh)" }}>
      {/* Header */}
      <div className="flex items-center justify-between flex-shrink-0 p-4" style={{ borderBottom: "1px solid var(--bd)" }}>
        <div>
          <div className="font-bold text-[14px]" style={{ color: "var(--tx)", letterSpacing: "-.3px" }}>✦ AI Copilot</div>
          <div className="text-[9px] font-mono mt-[1px]" style={{ color: "var(--tx3)" }}>Frammer Intelligence · NLQ + SQL</div>
        </div>
        <button
          onClick={toggleCopilot}
          className="w-7 h-7 rounded-full flex items-center justify-center text-[14px]"
          style={{ background: "var(--sf2)", border: "1px solid var(--bd)", color: "var(--tx2)" }}
        >×</button>
      </div>

      {/* Mode selector */}
      <div className="flex gap-1 flex-shrink-0 p-2" style={{ borderBottom: "1px solid var(--bd)" }}>
        {modes.map(m => (
          <button
            key={m.id}
            onClick={() => m.available && setCopilotMode(m.id as CopilotMode)}
            title={m.available ? m.label : `${m.label} — requires API key`}
            className="flex-1 py-2 rounded-[9px] text-[8px] font-mono font-semibold cursor-pointer transition-all relative"
            style={{
              background: copilotMode === m.id ? "var(--acc3)" : "var(--sf)",
              border: `1px solid ${copilotMode === m.id ? "rgba(232,54,106,.3)" : "var(--bd)"}`,
              color: !m.available ? "var(--tx3)" : copilotMode === m.id ? "var(--acc2)" : "var(--tx3)",
              opacity: !m.available ? 0.5 : 1,
              cursor: !m.available ? "not-allowed" : "pointer",
            }}
          >
            {m.icon} {m.label}
            {!m.available && (
              <span className="absolute -top-[5px] -right-[5px] text-[6px] px-1 rounded-full" style={{ background: "rgba(100,116,139,.5)", color: "#94a3b8" }}>key</span>
            )}
          </button>
        ))}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-3 flex flex-col gap-2">
        {messages.map((m, i) => <MessageBubble key={i} m={m} />)}
        <div ref={endRef} />
      </div>

      {/* Suggestions (show only when few messages) */}
      {messages.length < 3 && (
        <div className="flex-shrink-0 px-3 pb-2 flex flex-wrap gap-1">
          {SUGGESTED.slice(0, 4).map((s, i) => (
            <button key={i} onClick={() => send(s)}
              className="text-[9px] font-mono px-2 py-1 rounded-full cursor-pointer"
              style={{ background: "var(--sf)", border: "1px solid var(--bd)", color: "var(--tx3)" }}>
              {s}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <div className="flex-shrink-0 flex gap-2 p-3" style={{ borderTop: "1px solid var(--bd)" }}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && !e.shiftKey && send()}
          placeholder={
            copilotMode === "web" ? "Search the web…" :
            copilotMode === "definitions" ? "Ask about any KPI…" :
            copilotMode === "quality" ? "Ask about data quality…" :
            "Ask about your analytics data…"
          }
          className="flex-1 rounded-[9px] px-3 py-2 text-[11px] outline-none"
          style={{ background: "var(--inp)", border: "1px solid var(--bd)", color: "var(--tx)", fontFamily: "var(--fh)" }}
          onFocus={e => (e.target.style.borderColor = "rgba(59,130,246,.5)")}
          onBlur={e => (e.target.style.borderColor = "var(--bd)")}
        />
        <button
          onClick={() => send()}
          disabled={!input.trim() || loading}
          className="w-9 h-9 rounded-[9px] flex items-center justify-center font-bold text-[14px] flex-shrink-0 cursor-pointer disabled:opacity-40"
          style={{ background: "var(--acc)", color: "#fff" }}
        >
          ↑
        </button>
      </div>
    </div>
  );
}
