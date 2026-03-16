"use client";
import { useState, useRef, useEffect } from "react";
import { useAppStore } from "@/store/appStore";
import { sendChat } from "@/lib/api";
import toast from "react-hot-toast";

interface Message {
  role: "user" | "assistant";
  content: string;
  chart?: { type: string; title: string; labels: string[]; datasets: { label: string; data: number[] }[]; colors?: string[] } | null;
  sql?: string | null;
}

const SUGGESTED = [
  "Which channel has the highest PCR?",
  "What is CAR?",
  "Show me the top 5 users by uploads",
  "Which input type converts best?",
  "How many dormant channels are there?",
  "Compare English vs Hindi publishing",
];

const MODE_LABELS = {
  analytics: { icon: "⊕", label: "Deep Analytics", desc: "Text-to-SQL on real data" },
  definitions: { icon: "◈", label: "Definitions", desc: "KPI metric dictionary" },
  quality: { icon: "⚠", label: "Data Quality", desc: "ETL errors & anomalies" },
};

export function CopilotSidebar() {
  const { copilotOpen, toggleCopilot, copilotMode, setCopilotMode } = useAppStore();
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hi! I'm the Frammer AI Copilot. I can answer questions about your analytics data, explain KPI definitions, or surface data quality issues. Try asking me something!",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const send = async (text?: string) => {
    const msg = (text || input).trim();
    if (!msg || loading) return;
    setInput("");
    const userMsg: Message = { role: "user", content: msg };
    const history = messages.map(m => ({ role: m.role, content: m.content }));
    setMessages(prev => [...prev, userMsg, { role: "assistant", content: "…" }]);
    setLoading(true);
    try {
      const res = await sendChat({ message: msg, history, mode: copilotMode });
      setMessages(prev => [
        ...prev.slice(0, -1),
        { role: "assistant", content: res.reply, chart: res.chart, sql: res.sql },
      ]);
    } catch {
      setMessages(prev => [
        ...prev.slice(0, -1),
        {
          role: "assistant",
          content: "⚠ Could not reach the backend. Make sure `ANTHROPIC_API_KEY` is set in your `.env` and the backend is running.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className={`copilot-sidebar flex flex-col ${copilotOpen ? "open" : ""}`}
      style={{ fontFamily: "var(--fh)" }}
    >
      {/* Header */}
      <div className="flex items-center justify-between flex-shrink-0 p-4" style={{ borderBottom: "1px solid var(--bd)" }}>
        <div>
          <div className="font-bold text-[14px]" style={{ color: "var(--tx)", letterSpacing: "-.3px" }}>
            ✦ AI Copilot
          </div>
          <div className="text-[9px] font-mono mt-[1px]" style={{ color: "var(--tx3)" }}>
            Frammer Intelligence · NLQ
          </div>
        </div>
        <button
          onClick={toggleCopilot}
          className="w-7 h-7 rounded-full flex items-center justify-center text-[14px] transition-all"
          style={{ background: "var(--sf2)", border: "1px solid var(--bd)", color: "var(--tx2)" }}
        >×</button>
      </div>

      {/* Mode selector */}
      <div className="flex gap-1 flex-shrink-0 p-3" style={{ borderBottom: "1px solid var(--bd)" }}>
        {(Object.entries(MODE_LABELS) as [keyof typeof MODE_LABELS, typeof MODE_LABELS[keyof typeof MODE_LABELS]][]).map(([key, { icon, label }]) => (
          <button
            key={key}
            onClick={() => setCopilotMode(key)}
            className="flex-1 py-2 rounded-[9px] text-[9px] font-mono font-semibold cursor-pointer transition-all"
            style={{
              background: copilotMode === key ? "var(--acc3)" : "var(--sf)",
              border: `1px solid ${copilotMode === key ? "rgba(232,54,106,.3)" : "var(--bd)"}`,
              color: copilotMode === key ? "var(--acc2)" : "var(--tx3)",
            }}
          >
            {icon} {label}
          </button>
        ))}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-3 flex flex-col gap-2">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
            <div
              className="rounded-2xl px-3 py-2 max-w-[90%] text-[11px] leading-relaxed"
              style={{
                background: m.role === "user" ? "var(--acc3)" : "var(--sf2)",
                border: `1px solid ${m.role === "user" ? "rgba(232,54,106,.25)" : "var(--bd)"}`,
                color: m.role === "user" ? "var(--acc2)" : "var(--tx)",
                borderRadius: m.role === "user" ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
              }}
            >
              {m.content === "…" ? (
                <div className="flex gap-1 items-center h-4">
                  {[0, 1, 2].map(j => (
                    <div
                      key={j}
                      className="w-[5px] h-[5px] rounded-full"
                      style={{
                        background: "var(--acc)",
                        animation: `bounce 1s ease-in-out ${j * 0.15}s infinite`,
                      }}
                    />
                  ))}
                </div>
              ) : (
                <div style={{ whiteSpace: "pre-wrap" }}>{m.content}</div>
              )}

              {/* SQL disclosure */}
              {m.sql && (
                <details className="mt-2">
                  <summary className="text-[8px] font-mono cursor-pointer" style={{ color: "var(--tx3)" }}>
                    View SQL ▾
                  </summary>
                  <pre
                    className="mt-1 text-[8px] rounded p-2 overflow-x-auto"
                    style={{ background: "rgba(0,0,0,.3)", color: "#67e8f9", fontFamily: "var(--fm)" }}
                  >
                    {m.sql}
                  </pre>
                </details>
              )}

              {/* Inline chart spec preview */}
              {m.chart && (
                <div
                  className="mt-2 p-2 rounded-lg text-[8px] font-mono"
                  style={{ background: "rgba(59,130,246,.1)", border: "1px solid rgba(59,130,246,.2)", color: "#93c5fd" }}
                >
                  📊 {m.chart.title} ({m.chart.type} chart) — {m.chart.labels?.length || 0} data points
                  <button
                    className="ml-2 underline cursor-pointer"
                    onClick={() => toast("Chart widgets coming soon — add to dashboard is in roadmap!", { icon: "📊" })}
                    style={{ color: "var(--blue2)" }}
                  >
                    ➕ Add to Dashboard
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
        <div ref={endRef} />
      </div>

      {/* Suggestions */}
      {messages.length < 3 && (
        <div className="flex-shrink-0 px-3 pb-2 flex flex-wrap gap-1">
          {SUGGESTED.slice(0, 4).map((s, i) => (
            <button
              key={i}
              onClick={() => send(s)}
              className="text-[9px] font-mono px-2 py-1 rounded-full cursor-pointer transition-all"
              style={{ background: "var(--sf)", border: "1px solid var(--bd)", color: "var(--tx3)" }}
            >
              {s}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <div
        className="flex-shrink-0 flex gap-2 p-3"
        style={{ borderTop: "1px solid var(--bd)" }}
      >
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && !e.shiftKey && send()}
          placeholder="Ask anything about your data…"
          className="flex-1 rounded-[9px] px-3 py-2 text-[11px] outline-none transition-all"
          style={{
            background: "var(--inp)", border: "1px solid var(--bd)",
            color: "var(--tx)", fontFamily: "var(--fh)",
          }}
          onFocus={e => (e.target.style.borderColor = "rgba(59,130,246,.5)")}
          onBlur={e => (e.target.style.borderColor = "var(--bd)")}
        />
        <button
          onClick={() => send()}
          disabled={!input.trim() || loading}
          className="w-9 h-9 rounded-[9px] flex items-center justify-center font-bold text-[14px] flex-shrink-0 cursor-pointer transition-all disabled:opacity-40"
          style={{ background: "var(--acc)", color: "#fff" }}
        >
          ↑
        </button>
      </div>
    </div>
  );
}
