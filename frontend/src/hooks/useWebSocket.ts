// "use client";
// import { useEffect, useRef, useCallback } from "react";
// import { useAppStore } from "@/store/appStore";
// import { WS_URL } from "@/lib/api";
// import toast from "react-hot-toast";

// export function useWebSocket() {
//   const { setWsConnected, pushLiveAnomaly } = useAppStore();
//   const wsRef = useRef<WebSocket | null>(null);
//   const reconnectRef = useRef<NodeJS.Timeout | null>(null);

//   const connect = useCallback(() => {
//     if (wsRef.current?.readyState === WebSocket.OPEN) return;

//     try {
//       const ws = new WebSocket(WS_URL);
//       wsRef.current = ws;

//       ws.onopen = () => {
//         setWsConnected(true);
//         if (reconnectRef.current) clearTimeout(reconnectRef.current);
//       };

//       ws.onmessage = (event) => {
//         try {
//           const data = JSON.parse(event.data);
//           switch (data.type) {
//             case "connected":
//               // Initial snapshot received — no toast needed
//               break;

//             case "anomaly":
//             case "anomaly_scan":
//               const anomalies = data.anomalies || [data];
//               anomalies.forEach((a: { severity: string; metric: string; message: string }) => {
//                 if (a.severity === "critical") {
//                   toast.error(`🔴 [${a.metric}] ${a.message}`, {
//                     duration: 8000,
//                     style: {
//                       background: "rgba(239,68,68,.12)",
//                       border: "1px solid rgba(239,68,68,.3)",
//                       color: "#fca5a5",
//                     },
//                   });
//                   pushLiveAnomaly(a);
//                 }
//               });
//               break;

//             case "data_update":
//               toast.success(`📊 ${data.message}`, { duration: 4000 });
//               break;

//             case "ticker_update":
//               // Handled by TopBar directly via WS event
//               break;

//             case "heartbeat":
//               // Silent — keeps connection alive
//               break;
//           }
//         } catch {
//           // Ignore malformed messages
//         }
//       };

//       ws.onclose = () => {
//         setWsConnected(false);
//         wsRef.current = null;
//         // Reconnect after 5s
//         reconnectRef.current = setTimeout(connect, 5000);
//       };

//       ws.onerror = () => {
//         ws.close();
//       };
//     } catch {
//       // WS not available (e.g. during SSR)
//       reconnectRef.current = setTimeout(connect, 5000);
//     }
//   }, [setWsConnected, pushLiveAnomaly]);

//   useEffect(() => {
//     connect();
//     return () => {
//       if (reconnectRef.current) clearTimeout(reconnectRef.current);
//       wsRef.current?.close();
//     };
//   }, [connect]);

//   return wsRef;
// }
"use client";
import { useEffect, useRef, useCallback } from "react";
import { useAppStore } from "@/store/appStore";
import { WS_URL } from "@/lib/api";
import toast from "react-hot-toast";

export function useWebSocket() {
  const {
    setWsConnected, pushNotification,
    liveMode, notificationsMuted,
  } = useAppStore();

  const wsRef = useRef<WebSocket | null>(null);
  const reconnectRef = useRef<NodeJS.Timeout | null>(null);
  // Track liveMode in a ref so the WS handler always reads current value
  const liveModeRef = useRef(liveMode);
  const mutedRef = useRef(notificationsMuted);

  useEffect(() => { liveModeRef.current = liveMode; }, [liveMode]);
  useEffect(() => { mutedRef.current = notificationsMuted; }, [notificationsMuted]);

  const connect = useCallback(() => {
    if (wsRef.current?.readyState === WebSocket.OPEN) return;
    try {
      const ws = new WebSocket(WS_URL);
      wsRef.current = ws;

      ws.onopen = () => {
        setWsConnected(true);
        if (reconnectRef.current) clearTimeout(reconnectRef.current);
      };

      // ws.onmessage = (event) => {
      //   const anomalyData = JSON.parse(event.data);
      //   pushNotification(anomalyData);
      // };
      // frontend/src/hooks/useWebSocket.ts (Replace the onmessage block)

ws.onmessage = (event) => {
  try {
    const data = JSON.parse(event.data);
    
    // 1. Intercept standard connection messages
    if (data.type === "connection" || data.message?.includes("connected")) {
      toast.success("Live feed connected", {
        style: { background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.3)', color: '#6ee7b7' }
      });
      return; // Stop here, do NOT push to the notification panel
    }

    // 2. Only push actual anomalies
    if (data.metric && data.severity) {
      pushNotification({
        severity: data.severity,
        metric: data.metric,
        message: data.message,
        month: data.month || "Live",
        source: data.source || "WebSocket",
      });
    }
  } catch (e) {
    console.error("Failed to parse WebSocket message:", e);
  }
};

      ws.onclose = () => {
        setWsConnected(false);
        wsRef.current = null;
        reconnectRef.current = setTimeout(connect, 5000);
      };

      ws.onerror = () => ws.close();
    } catch {
      reconnectRef.current = setTimeout(connect, 5000);
    }
  }, [setWsConnected, pushNotification]);

  useEffect(() => {
    connect();
    return () => {
      if (reconnectRef.current) clearTimeout(reconnectRef.current);
      wsRef.current?.close();
    };
  }, [connect]);

  return wsRef;
}
