// import axios from "axios";

// const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1";

// export const api = axios.create({
//   baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000',
//   timeout: 60000,
//   headers: { "Content-Type": "application/json" },
// });
// // ── Axios Error Interceptor for Deep Debugging ──────────────────────────────
// api.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     console.error("====================================");
//     console.error("🔥 API ERROR DETECTED 🔥");
//     console.error("URL FAILED:", error.config?.url);
//     console.error("STATUS CODE:", error.response?.status || "NETWORK/TIMEOUT ERROR");
    
//     // If the backend sent our custom traceback, print it!
//     if (error.response?.data?.traceback) {
//       console.error("🐍 PYTHON TRACEBACK:");
//       console.error(error.response.data.traceback);
//     } else {
//       console.error("ERROR MESSAGE:", error.message);
//     }
//     console.error("====================================");
    
//     return Promise.reject(error);
//   }
// );
// // ── Typed API functions ───────────────────────────────────────────────────────
// export const fetchSummary = () => api.get("/analytics/summary").then(r => r.data);
// export const fetchMonthly = () => api.get("/analytics/monthly").then(r => r.data);
// export const fetchChannels = () => api.get("/analytics/channels").then(r => r.data);
// export const fetchChannelUsers = (channel?: string) =>
//   api.get("/analytics/channel-users", { params: { channel } }).then(r => r.data);
// export const fetchInputTypes = () => api.get("/analytics/input-types").then(r => r.data);
// export const fetchOutputTypes = () => api.get("/analytics/output-types").then(r => r.data);
// export const fetchLanguages = () => api.get("/analytics/languages").then(r => r.data);
// export const fetchUsers = (limit = 20) =>
//   api.get("/analytics/users", { params: { limit } }).then(r => r.data);
// export const fetchPlatformMatrix = () => api.get("/analytics/platform-matrix").then(r => r.data);
// export const fetchVideos = (params: Record<string, string | number>) =>
//   api.get("/analytics/videos", { params }).then(r => r.data);
// export const fetchAnomalies = () => api.get("/analytics/anomalies").then(r => r.data);
// export const fetchMetricDictionary = () => api.get("/chat/metric-dictionary").then(r => r.data);
// export const sendChat = (body: {
//   message: string;
//   history: { role: string; content: string }[];
//   mode: string;
// }) => api.post("/chat/", body).then(r => r.data);


import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1";
export const WS_URL = process.env.NEXT_PUBLIC_WS_URL || "ws://localhost:8000/ws";

export const api = axios.create({
  baseURL: API_URL,
  timeout: 30000,
  headers: { "Content-Type": "application/json" },
});

// ── Analytics ─────────────────────────────────────────────────────────────────
export const fetchSummary      = () => api.get("/analytics/summary").then(r => r.data);
export const fetchMonthly      = () => api.get("/analytics/monthly").then(r => r.data);
export const fetchChannels     = () => api.get("/analytics/channels").then(r => r.data);
export const fetchChannelUsers = (channel?: string) =>
  api.get("/analytics/channel-users", { params: { channel } }).then(r => r.data);
export const fetchInputTypes   = () => api.get("/analytics/input-types").then(r => r.data);
export const fetchOutputTypes  = () => api.get("/analytics/output-types").then(r => r.data);
export const fetchLanguages    = () => api.get("/analytics/languages").then(r => r.data);
export const fetchUsers        = (limit = 20) =>
  api.get("/analytics/users", { params: { limit } }).then(r => r.data);
export const fetchPlatformMatrix = () => api.get("/analytics/platform-matrix").then(r => r.data);
export const fetchVideos       = (params: Record<string, string | number>) =>
  api.get("/analytics/videos", { params }).then(r => r.data);

// ── Rule-based anomalies ──────────────────────────────────────────────────────
export const fetchAnomalies    = () => api.get("/analytics/anomalies").then(r => r.data);

// ── ML endpoints (new) ────────────────────────────────────────────────────────
export const fetchMlAnomalies  = () => api.get("/analytics/ml-anomalies").then(r => r.data);
export const fetchForecast     = () => api.get("/analytics/forecast").then(r => r.data);
export const fetchHealthScore  = () => api.get("/analytics/health-score").then(r => r.data);

// ── Chat / NLQ ────────────────────────────────────────────────────────────────
export const fetchMetricDictionary = () => api.get("/chat/metric-dictionary").then(r => r.data);
export const fetchCopilotModes     = () => api.get("/chat/modes").then(r => r.data);
export const sendChat = (body: {
  message: string;
  history: { role: string; content: string }[];
  mode: string;
}) => api.post("/chat/", body).then(r => r.data);

// ── Export ────────────────────────────────────────────────────────────────────
export const downloadReport = () => {
  window.open(`${API_URL}/export/report`, "_blank");
};
