"use client";
import { useEffect, useState, useCallback } from "react";
import { fetchVideos } from "@/lib/api";

interface VideoRow { headline: string; published: string; team: string; input_type: string; user: string; video_id: string; platform: string; url: string; }
interface VideosResp { rows: VideoRow[]; total: number; page: number; page_size: number; total_pages: number; }

export default function ExplorerTab() {
  const [data, setData] = useState<VideosResp | null>(null);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [inputType, setInputType] = useState("");
  const [platform, setPlatform] = useState("");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);

  const load = useCallback(async (pg = 1) => {
    setLoading(true);
    try {
      const res = await fetchVideos({ page: pg, page_size: 10, search, status, input_type: inputType, platform });
      setData(res);
    } finally {
      setLoading(false);
    }
  }, [search, status, inputType, platform]);

  useEffect(() => { load(1); setPage(1); }, [search, status, inputType, platform]);
  useEffect(() => { load(page); }, [page]);

  const exportCsv = () => {
    if (!data) return;
    const cols = ["headline","published","team","input_type","user","video_id","platform","url"];
    const rows = data.rows.map(r => cols.map(c => `"${(r as Record<string,string>)[c] || ""}"`).join(","));
    const blob = new Blob([cols.join(",") + "\n" + rows.join("\n")], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "frammer_videos.csv";
    a.click();
  };

  return (
    <div className="panel-enter flex flex-col gap-4">
      {/* Summary stats */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "Total Videos (DB sample)", v: data?.total || 0, color: "#60a5fa" },
          { label: "Published (sample)", v: data ? data.rows.filter(r => r.published === "Yes").length : 0, color: "#6ee7b7" },
          { label: "Unpublished (sample)", v: data ? data.rows.filter(r => r.published === "No").length : 0, color: "#fca5a5" },
          { label: "Unknown Team (sample)", v: data ? data.rows.filter(r => r.team === "Unknown").length : 0, color: "#fde68a" },
        ].map(({ label, v, color }) => (
          <div key={label} className="glass-card no-hover p-4">
            <div className="text-[9px] font-mono uppercase tracking-[.12em] mb-2" style={{ color: "var(--tx3)" }}>{label}</div>
            <div className="text-[28px] font-bold font-mono" style={{ color, letterSpacing: "-1px" }}>{v.toLocaleString()}</div>
          </div>
        ))}
      </div>

      {/* Search + filters */}
      <div className="glass-card no-hover p-5">
        <div className="flex items-center justify-between mb-3">
          <div className="text-[9px] font-mono uppercase tracking-[.12em]" style={{ color: "var(--tx3)" }}>
            Video-Level Explorer <span style={{ color: "var(--tx3)", marginLeft: "4px" }}>· {data?.total ?? 0} records</span>
          </div>
          <button
            onClick={exportCsv}
            className="text-[10px] font-mono px-3 py-[6px] rounded-[9px] cursor-pointer transition-all"
            style={{ background: "var(--sf2)", border: "1px solid var(--bd2)", color: "var(--tx2)" }}
          >
            ⬇ CSV
          </button>
        </div>

        {/* Filter row */}
        <div className="flex gap-2 flex-wrap mb-3">
          <input
            type="text" value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search headline, user, type…"
            className="flex-1 min-w-[160px] rounded-[9px] px-3 py-[7px] text-[10px] font-mono outline-none transition-all"
            style={{ background: "var(--inp)", border: "1px solid var(--bd)", color: "var(--tx)" }}
            onFocus={e => (e.target.style.borderColor = "rgba(59,130,246,.5)")}
            onBlur={e => (e.target.style.borderColor = "var(--bd)")}
          />
          {[
            { val: status, set: setStatus, opts: ["", "Yes", "No"], labels: ["All Status", "Published", "Unpublished"] },
            { val: inputType, set: setInputType, opts: ["", "interview", "news bulletin", "special reports", "speech", "debate", "press conference", "discussion-show"], labels: ["All Types", "Interview", "News Bulletin", "Special Reports", "Speech", "Debate", "Press Conference", "Discussion-Show"] },
            { val: platform, set: setPlatform, opts: ["", "YouTube", "Shorts", "Facebook", "Instagram", "Reels"], labels: ["All Platforms", "YouTube", "Shorts", "Facebook", "Instagram", "Reels"] },
          ].map(({ val, set, opts, labels }, i) => (
            <select
              key={i} value={val} onChange={e => set(e.target.value)}
              className="rounded-[9px] px-3 py-[7px] text-[10px] font-mono outline-none"
              style={{ background: "var(--inp)", border: "1px solid var(--bd)", color: "var(--tx)" }}
            >
              {opts.map((o, j) => <option key={o} value={o}>{labels[j]}</option>)}
            </select>
          ))}
          <button
            onClick={() => { setSearch(""); setStatus(""); setInputType(""); setPlatform(""); }}
            className="text-[10px] font-mono px-3 py-[7px] rounded-[9px] cursor-pointer transition-all"
            style={{ background: "var(--sf2)", border: "1px solid var(--bd2)", color: "var(--tx2)" }}
          >
            Reset
          </button>
        </div>

        {/* Table */}
        <div style={{ overflowX: "auto", maxHeight: "380px", overflowY: "auto", borderRadius: "var(--r)", border: "1px solid var(--bd)" }}>
          <table className="data-table" style={{ minWidth: "800px" }}>
            <thead>
              <tr>
                <th style={{ width: "26%" }}>Headline</th>
                <th>Type</th>
                <th>Uploaded By</th>
                <th>Team</th>
                <th>Status</th>
                <th>Platform</th>
                <th>Video ID</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={7} style={{ textAlign: "center", padding: "20px", color: "var(--tx3)", fontFamily: "var(--fm)" }}>Loading…</td></tr>
              ) : data?.rows.map((row, i) => (
                <tr key={i}>
                  <td style={{ color: "var(--tx)", maxWidth: "200px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{row.headline}</td>
                  <td style={{ textTransform: "capitalize" }}>{row.input_type}</td>
                  <td>{row.user}</td>
                  <td style={{ color: row.team === "Unknown" ? "#fde68a" : "var(--tx2)" }}>{row.team}</td>
                  <td>
                    <span className="text-[8px] font-mono font-semibold px-2 py-[2px] rounded-full" style={{
                      background: row.published === "Yes" ? "rgba(16,185,129,.15)" : "rgba(100,116,139,.1)",
                      color: row.published === "Yes" ? "#6ee7b7" : "var(--tx3)",
                      border: `1px solid ${row.published === "Yes" ? "rgba(16,185,129,.3)" : "rgba(100,116,139,.2)"}`,
                    }}>
                      {row.published === "Yes" ? "Published" : "Unpublished"}
                    </span>
                  </td>
                  <td>{row.platform || "—"}</td>
                  <td className="font-mono text-[8px]" style={{ color: "var(--tx3)" }}>{row.video_id}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center gap-3 mt-3" style={{ fontFamily: "var(--fm)", fontSize: "10px", color: "var(--tx3)" }}>
          <button
            onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
            className="px-3 py-[5px] rounded-[7px] cursor-pointer transition-all disabled:opacity-25"
            style={{ background: "var(--sf)", border: "1px solid var(--bd)", color: "var(--tx2)", fontFamily: "var(--fm)", fontSize: "10px" }}
          >← Prev</button>
          <span>Page {page} of {data?.total_pages || 1}</span>
          <button
            onClick={() => setPage(p => p + 1)} disabled={!data || page >= data.total_pages}
            className="px-3 py-[5px] rounded-[7px] cursor-pointer transition-all disabled:opacity-25"
            style={{ background: "var(--sf)", border: "1px solid var(--bd)", color: "var(--tx2)", fontFamily: "var(--fm)", fontSize: "10px" }}
          >Next →</button>
          <span style={{ marginLeft: "8px" }}>{data?.total.toLocaleString() || 0} total records</span>
        </div>
      </div>
    </div>
  );
}
