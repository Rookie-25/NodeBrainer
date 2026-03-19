// "use client";
// import React from "react";
// import { Responsive, WidthProvider, Layout } from "react-grid-layout";
// import "react-grid-layout/css/styles.css";
// import "react-resizable/css/styles.css";
// import { useAppStore, WIDGET_CATALOG, Tab } from "@/store/appStore";

// // Replace these with your actual widget imports
// // import { PcrWidget, CreatedWidget, TrendChartWidget } from "@/components/ui/Widgets";

// const ResponsiveGridLayout = WidthProvider(Responsive);

// export function DashboardGrid({ tab }: { tab: Tab }) {
//   const { widgetLayouts, updateWidgetLayout, widgetEditMode, toggleWidget } = useAppStore();
//   const layouts = widgetLayouts[tab] || [];

//   const onLayoutChange = (newLayout: Layout[]) => {
//     // Sync the new coordinates back to Zustand
//     const formattedLayout = newLayout.map(l => ({
//       i: l.i, x: l.x, y: l.y, w: l.w, h: l.h, minW: 2, minH: 2
//     }));
//     updateWidgetLayout(tab, formattedLayout);
//   };

//   const removeWidget = (id: string) => {
//     toggleWidget(tab, id);
//   };

//   return (
//     <div className={widgetEditMode ? "bg-blue-500/5 rounded-2xl border border-dashed border-blue-500/30 p-2" : ""}>
//       <ResponsiveGridLayout
//         className="layout"
//         layouts={{ lg: layouts }}
//         breakpoints={{ lg: 1200, md: 996, sm: 768, xs: 480, xxs: 0 }}
//         cols={{ lg: 12, md: 10, sm: 6, xs: 4, xxs: 2 }}
//         rowHeight={60}
//         onLayoutChange={onLayoutChange}
//         isDraggable={widgetEditMode}
//         isResizable={widgetEditMode}
//         margin={[16, 16]}
//         draggableHandle=".drag-handle"
//       >
//         {layouts.map((w) => {
//           const widgetMeta = WIDGET_CATALOG.find(cat => cat.id === w.i);
//           return (
//             <div key={w.i} className="relative group glass-card flex flex-col h-full overflow-hidden">

//               {/* EDIT MODE OVERLAY: Drag Handle & Context Menu */}
//               {widgetEditMode && (
//                 <div className="absolute top-0 left-0 right-0 h-8 bg-blue-900/40 border-b border-blue-500/20 z-50 flex items-center justify-between px-2 cursor-grab active:cursor-grabbing drag-handle">
//                   <span className="text-[10px] font-mono text-blue-300">⠿ Drag</span>
//                   <div className="relative group/menu">
//                     <button className="text-white/60 hover:text-white px-2">•••</button>
//                     {/* Hover Context Menu */}
//                     <div className="absolute right-0 top-full mt-1 w-32 bg-[#040c1a] border border-white/10 rounded-lg shadow-2xl opacity-0 group-hover/menu:opacity-100 pointer-events-none group-hover/menu:pointer-events-auto transition-all flex flex-col overflow-hidden">
//                       <button className="text-left px-4 py-2 text-[11px] text-white/80 hover:bg-white/5">Edit</button>
//                       <button onClick={() => removeWidget(w.i)} className="text-left px-4 py-2 text-[11px] text-red-400 hover:bg-red-500/10">Remove</button>
//                     </div>
//                   </div>
//                 </div>
//               )}

//               {/* RENDER ACTUAL WIDGET CONTENT HERE */}
//               <div className={`flex-1 p-4 ${widgetEditMode ? "pt-10 pointer-events-none opacity-50" : ""}`}>
//                 {/* Example placeholder - Replace with actual widget switch statement */}
//                 <div className="flex items-center gap-2 mb-2">
//                   <span className="text-xl">{widgetMeta?.icon}</span>
//                   <span className="text-sm font-bold text-white/80">{widgetMeta?.title}</span>
//                 </div>
//               </div>

//             </div>
//           );
//         })}
//       </ResponsiveGridLayout>
//     </div>
//   );
// }
// "use client";
// import React, { useEffect, useState } from "react";
// import { Responsive, WidthProvider, Layout } from "react-grid-layout";
// import { useAppStore, Tab } from "@/store/appStore";
// import { WidgetRenderer } from "./WidgetRenderer";

// const ResponsiveGridLayout = WidthProvider(Responsive);

// export function DashboardGrid({ tab, data, storeData }: { tab: Tab; data: any; storeData: any }) {
//   const [mounted, setMounted] = useState(false);
//   const { widgetLayouts, updateWidgetLayout, widgetEditMode, toggleWidget } = useAppStore();

//   // Guard against undefined layouts
//   const layouts = widgetLayouts[tab] || [];

//   // Wait for client mount to prevent React Hydration errors (RGL requires this)
//   useEffect(() => {
//     setMounted(true);
//   }, []);

//   const onLayoutChange = (newLayout: Layout[]) => {
//     const formattedLayout = newLayout.map((l) => ({
//       i: l.i, x: l.x, y: l.y, w: l.w, h: l.h, minW: 2, minH: 2
//     }));
//     updateWidgetLayout(tab, formattedLayout);
//   };

//   if (!mounted) return null;

//   // frontend/src/components/dashboard/DashboardGrid.tsx

// // ... (imports and top of component are fine)

//   return (
//     <div className={`transition-all duration-500 ease-out relative rounded-[32px] ${
//       widgetEditMode ? "grid-edit-mode bg-blue-900/5 ring-1 ring-inset ring-blue-500/20 p-2 sm:p-4" : "p-0"
//     }`}>
      
//       <ResponsiveGridLayout
//         className="layout min-h-[800px] z-10" // Give it a minimum height
//         layouts={{ lg: layouts }}
//         breakpoints={{ lg: 1200 }}
//         cols={{ lg: 12 }}
//         rowHeight={30} // Use a smaller rowHeight for finer control
//         margin={[24, 24]}
//         onLayoutChange={onLayoutChange}
//         isDraggable={widgetEditMode}
//         isResizable={widgetEditMode}
//         draggableHandle=".custom-drag-handle"
//         useCSSTransforms={true}
//         resizeHandle={
//           <div className="react-resizable-handle absolute bottom-1 right-1 cursor-nwse-resize w-6 h-6 flex items-end justify-end group z-50 p-1 opacity-0 transition-opacity">
//             <svg viewBox="0 0 10 10" width="12px" height="12px" className="fill-white/20 group-hover:fill-white/60 transition-colors">
//                <polygon points="10,10 10,0 0,10" />
//             </svg>
//           </div>
//         }
//       >
//         {layouts.map((w) => (
//           <div key={w.i} className="glass-card group" style={{ borderRadius: "24px" }}>
            
//             {/* EDIT MODE OVERLAY */}
//             {widgetEditMode && (
//               <>
//                 <div className="custom-drag-handle absolute inset-x-0 top-0 h-[60%] z-40 cursor-grab active:cursor-grabbing" />
//                 <button 
//                   onClick={() => toggleWidget(tab, w.i)}
//                   className="absolute top-3 right-3 z-50 w-6 h-6 flex items-center justify-center rounded-full bg-red-900/50 hover:bg-red-500/80 text-red-200 hover:text-white border border-red-500/30 transition-all opacity-0 group-hover:opacity-100 shadow-xl"
//                 >
//                   <span className="mb-[1px]">✕</span>
//                 </button>
//               </>
//             )}

//             {/* THE WIDGET CONTENT - THIS IS THE CRITICAL CHANGE */}
//             <div className={`fill-parent transition-opacity duration-300 ${widgetEditMode ? "opacity-60 blur-[1px] pointer-events-none" : "opacity-100"}`}>
//               <WidgetRenderer widgetId={w.i} data={data} storeData={storeData} />
//             </div>

//           </div>
//         ))}
//       </ResponsiveGridLayout>
//     </div>
//   );
// }

/* Hide it completely when NOT in edit mode */
// "use client";
// import React, { useState, useEffect } from "react";
// import { Responsive, WidthProvider } from "react-grid-layout";
// import { useAppStore } from "@/store/appStore";
// import { WidgetRenderer } from "./WidgetRenderer";

// // CSS Imports are required here in some versions of Next.js
// import "/node_modules/react-grid-layout/css/styles.css";
// import "/node_modules/react-resizable/css/styles.css";

// const ResponsiveGridLayout = WidthProvider(Responsive);

// export function DashboardGrid({ tab, data, storeData }: { tab: any, data: any, storeData: any }) {
//   const [mounted, setMounted] = useState(false);
//   const { widgetLayouts, updateWidgetLayout, widgetEditMode, toggleWidget } = useAppStore();

//   useEffect(() => { setMounted(true); }, []);

//   const layouts = widgetLayouts[tab] || [];

//   if (!mounted) return null;

//   return (
//     <div className={`w-full min-h-screen ${widgetEditMode ? "bg-blue-500/5 ring-2 ring-blue-500/20 rounded-[40px] p-4" : ""}`}>
//       <ResponsiveGridLayout
//         className="layout"
//         layouts={{ lg: layouts }}
//         breakpoints={{ lg: 1200, md: 996, sm: 768 }}
//         cols={{ lg: 12, md: 10, sm: 6 }}
//         rowHeight={100}
//         draggableHandle=".drag-target"
//         isDraggable={widgetEditMode}
//         isResizable={widgetEditMode}
//         onLayoutChange={(currentLayout) => updateWidgetLayout(tab, currentLayout)}
//         margin={[20, 20]}
//         // ── ADD THIS PART BELOW ──
//         resizeHandle={
//           <div className="react-resizable-handle absolute bottom-2 right-2 cursor-nwse-resize z-50 p-1 opacity-0 group-hover:opacity-100 transition-opacity">
//             <svg viewBox="0 0 10 10" width="16px" height="16px" style={{ filter: 'drop-shadow(0 0 6px var(--acc))' }}>
//               <path d="M10 0 L10 10 L0 10 Z" fill="var(--acc)" fillOpacity="0.9" />
//               <line x1="3" y1="10" x2="10" y2="3" stroke="white" strokeWidth="1" opacity="0.6" />
//               <line x1="6" y1="10" x2="10" y2="6" stroke="white" strokeWidth="1" opacity="0.6" />
//             </svg>
//           </div>
//         }
//         // ── END OF ADDITION ──
//       >
//         {layouts.map((l) => (
//           <div key={l.i} className="glass-card flex flex-col relative group" style={{ borderRadius: '24px' }}>
//             {widgetEditMode && (
//               <>
//                 {/* Drag target - moved to top half so it doesn't block resize handle in bottom right */}
//                 <div className="drag-target absolute inset-x-0 top-0 h-3/4 z-40 cursor-grab active:cursor-grabbing bg-blue-500/5 hover:bg-blue-500/10 transition-colors" />
                
//                 <button 
//                   onClick={() => toggleWidget(tab, l.i)}
//                   className="absolute top-3 right-3 z-50 w-7 h-7 bg-red-500/80 text-white rounded-full flex items-center justify-center text-xs shadow-lg hover:bg-red-600 transition-colors"
//                 >✕</button>
//               </>
//             )}
//             <div className="widget-container-fill h-full w-full">
//               <WidgetRenderer widgetId={l.i} data={data} storeData={storeData} />
//             </div>
//           </div>
//         ))}
//       </ResponsiveGridLayout>
//     </div>
//   );
// }
// "use client";
// import React, { useState, useEffect } from "react";
// import { Responsive, WidthProvider } from "react-grid-layout";
// import { useAppStore } from "@/store/appStore";
// import { WidgetRenderer } from "./WidgetRenderer";

// // 🚨 CRITICAL: Removed the "/node_modules/" from these paths!
// import "react-grid-layout/css/styles.css";
// import "react-resizable/css/styles.css";

// const ResponsiveGridLayout = WidthProvider(Responsive);

// export function DashboardGrid({ tab, data, storeData }: { tab: any, data: any, storeData: any }) {
//   const[mounted, setMounted] = useState(false);
//   const { widgetLayouts, updateWidgetLayout, widgetEditMode, toggleWidget } = useAppStore();

//   useEffect(() => { setMounted(true); },[]);

//   const layouts = widgetLayouts[tab] ||[];

//   if (!mounted) return null;

//   return (
//     <div className={`w-full min-h-screen ${widgetEditMode ? "bg-blue-500/5 ring-2 ring-blue-500/20 rounded-[40px] p-4" : ""}`}>
//       <ResponsiveGridLayout
//         className="layout"
//         layouts={{ lg: layouts }}
//         breakpoints={{ lg: 1200, md: 996, sm: 768 }}
//         cols={{ lg: 12, md: 10, sm: 6 }}
//         rowHeight={100}
//         draggableHandle=".drag-target"
//         isDraggable={widgetEditMode}
//         isResizable={widgetEditMode}
//         onLayoutChange={(currentLayout) => updateWidgetLayout(tab, currentLayout)}
//         margin={[20, 20]}
        
//         // ── UPDATED RESIZE HANDLE ──
//         resizeHandle={
//           // Removed opacity-0. It is now always visible in Edit Mode.
//           // Pushed it slightly inward (bottom-2 right-2) and gave it z-[100]
//           <div className="react-resizable-handle absolute bottom-2 right-2 cursor-nwse-resize z-[100] flex items-center justify-center w-8 h-8 hover:scale-125 transition-transform">
//             <svg viewBox="0 0 10 10" width="16px" height="16px" style={{ filter: 'drop-shadow(0 0 6px var(--acc))' }}>
//               {/* Made the pink much brighter so it's obvious */}
//               <path d="M10 0 L10 10 L0 10 Z" fill="var(--acc)" fillOpacity="0.9" />
//               <line x1="3" y1="10" x2="10" y2="3" stroke="white" strokeWidth="1" opacity="0.8" />
//               <line x1="6" y1="10" x2="10" y2="6" stroke="white" strokeWidth="1" opacity="0.8" />
//             </svg>
//           </div>
//         }
//       >
//         {layouts.map((l) => (
//           // 1. OUTER WRAPPER: No glass-card, no overflow hidden here!
//           <div key={l.i} className="group relative">
            
//             {/* 2. INNER WRAPPER: This is your actual glass card */}
//             <div className="glass-card absolute inset-0 flex flex-col" style={{ borderRadius: '24px' }}>
              
//               {widgetEditMode && (
//                 <>
//                   <div className="drag-target absolute inset-x-0 top-0 h-3/4 z-40 cursor-grab active:cursor-grabbing bg-blue-500/5 hover:bg-blue-500/10 transition-colors" />
//                   <button 
//                     onClick={() => toggleWidget(tab, l.i)}
//                     className="absolute top-3 right-3 z-50 w-7 h-7 bg-red-500/80 text-white rounded-full flex items-center justify-center text-xs shadow-lg hover:bg-red-600 transition-colors"
//                   >✕</button>
//                 </>
//               )}
              
//               <div className="widget-container-fill h-full w-full">
//                 <WidgetRenderer widgetId={l.i} data={data} storeData={storeData} />
//               </div>
//             </div>
//             {/* The resize handle is injected down here by RGL, perfectly safe from being clipped! */}
//           </div>
//         ))}
//       </ResponsiveGridLayout>
//     </div>
//   );
// }
"use client";
import React, { useState, useEffect } from "react";
import { Responsive, WidthProvider } from "react-grid-layout";
import { useAppStore } from "@/store/appStore";
import { WidgetRenderer } from "./WidgetRenderer";

import "react-grid-layout/css/styles.css";
import "react-resizable/css/styles.css";

const ResponsiveGridLayout = WidthProvider(Responsive);

export function DashboardGrid({ tab, data, storeData }: { tab: any, data: any, storeData: any }) {
  const [mounted, setMounted] = useState(false);
  const { widgetLayouts, activeWidgets, updateWidgetLayout, widgetEditMode, toggleWidget } = useAppStore();

  useEffect(() => { setMounted(true); }, []);

  if (!mounted) return null;

  const rawLayouts = widgetLayouts[tab] || [];
  const activeList = activeWidgets[tab] || [];
  const visibleLayouts = rawLayouts.filter(l => activeList.includes(l.i));

  return (
    <div className={`w-full min-h-[800px] transition-all duration-300 ${widgetEditMode ? "grid-edit-mode bg-blue-500/5 ring-2 ring-blue-500/20 rounded-[40px] p-4" : ""}`}>
      
      {visibleLayouts.length === 0 && (
         <div className="flex flex-col items-center justify-center pt-20">
            <p className="text-white/50 mb-4 font-mono text-sm">Dashboard is empty</p>
         </div>
      )}

      <ResponsiveGridLayout
        className="layout"
        layouts={{ lg: visibleLayouts }}
        breakpoints={{ lg: 1200, md: 996, sm: 768, xs: 480, xxs: 0 }}
        cols={{ lg: 12, md: 10, sm: 6, xs: 4, xxs: 2 }}
        rowHeight={60}
        draggableHandle=".drag-handle"
        isDraggable={widgetEditMode}
        isResizable={widgetEditMode}
        onLayoutChange={(currentLayout) => {
          const cleanLayout = currentLayout.map(l => ({
    i: l.i,
    x: l.x,
    y: l.y,
    w: l.w,
    h: l.h
  }));
  updateWidgetLayout(tab, cleanLayout);
        }}
        margin={[24, 24]}
        // ── SOTA RESIZE SVG ──
        resizeHandle={
          <div className="react-resizable-handle">
            <svg viewBox="0 0 10 10" width="16px" height="16px" style={{ filter: 'drop-shadow(0 0 4px var(--acc2))' }}>
              <path d="M10 0 L10 10 L0 10 Z" fill="var(--acc2)" fillOpacity="0.9" />
              <line x1="4" y1="10" x2="10" y2="4" stroke="white" strokeWidth="1.5" opacity="0.8" />
            </svg>
          </div>
        }
      >
        {visibleLayouts.map((l) => (
  /* 🚨 data-grid={l} is the most important part to stop overlapping */
  <div 
    key={l.i} 
    data-grid={l} 
    className="glass-card relative group overflow-hidden" 
    style={{ borderRadius: '24px' }}
  >
    {widgetEditMode && (
      <>
        {/* The Drag Handle - covers most of the card */}
        <div className="drag-target absolute inset-x-0 top-0 bottom-10 z-40 cursor-grab active:cursor-grabbing bg-blue-500/5 hover:bg-blue-500/10 transition-colors" />
        
        {/* The Remove Button */}
        <button 
          onClick={(e) => { e.stopPropagation(); toggleWidget(tab, l.i); }}
          className="absolute top-3 right-3 z-50 w-7 h-7 bg-red-500 hover:bg-red-400 text-white rounded-full flex items-center justify-center text-xs shadow-lg transition-colors cursor-pointer"
        >✕</button>
      </>
    )}
    
    {/* The actual content wrapper */}
    <div className={`absolute inset-0 w-full h-full z-10 transition-opacity ${widgetEditMode ? "opacity-50 pointer-events-none blur-[1px]" : "opacity-100"}`}>
      <WidgetRenderer widgetId={l.i} data={data} storeData={storeData} />
    </div>
  </div>
))}
      </ResponsiveGridLayout>
    </div>
  );
}