// // "use client";
// // import { useAppStore, WIDGET_CATALOG } from "@/store/appStore";

// // export function WidgetPalette() {
// //   const {
// //     widgetPaletteOpen, toggleWidgetPalette,
// //     activeTab, activeWidgets, toggleWidget,
// //     dynamicWidgets, resetWidgetLayout,
// //   } = useAppStore();

// //   const tabWidgets   = WIDGET_CATALOG.filter((w) => w.tab === activeTab);
// //   const tabActive    = activeWidgets[activeTab] ?? [];
// //   const dynamicForTab = dynamicWidgets.filter((w) => w.tab === activeTab);

// //   if (!widgetPaletteOpen) return null;

// //   return (
// //     <>
// //       {/* Backdrop */}
// //       <div
// //         className="fixed inset-0 z-[350]"
// //         onClick={toggleWidgetPalette}
// //       />

// //       {/* Panel */}
// //       <div
// //         className="fixed right-0 top-0 bottom-0 z-[360] flex flex-col"
// //         style={{
// //           width: "280px",
// //           background: "rgba(4,8,18,.97)",
// //           backdropFilter: "blur(40px)",
// //           borderLeft: "1px solid rgba(255,255,255,.1)",
// //           boxShadow: "-20px 0 60px rgba(0,0,0,.5)",
// //           animation: "slideInRight .25s cubic-bezier(0.16,1,0.3,1)",
// //         }}
// //       >
// //         {/* Header */}
// //         <div
// //           className="flex items-center justify-between px-5 py-4 flex-shrink-0"
// //           style={{ borderBottom: "1px solid rgba(255,255,255,.07)" }}
// //         >
// //           <div>
// //             <div className="text-[13px] font-semibold" style={{ color: "var(--tx)", letterSpacing: "-.3px" }}>
// //               Widget Palette
// //             </div>
// //             <div className="text-[9px] font-mono mt-[2px]" style={{ color: "var(--tx3)" }}>
// //               Toggle to show or hide widgets
// //             </div>
// //           </div>
// //           <button
// //             onClick={toggleWidgetPalette}
// //             className="w-7 h-7 rounded-full flex items-center justify-center text-[14px]"
// //             style={{ background: "rgba(255,255,255,.07)", border: "1px solid rgba(255,255,255,.1)", color: "var(--tx2)" }}
// //           >
// //             ×
// //           </button>
// //         </div>

// //         {/* Tab label */}
// //         <div className="px-5 pt-4 pb-2">
// //           <div
// //             className="text-[8px] font-mono uppercase tracking-widest"
// //             style={{ color: "rgba(120,165,255,.4)" }}
// //           >
// //             {activeTab} tab widgets
// //           </div>
// //         </div>

// //         {/* Widget list */}
// //         <div className="flex-1 overflow-y-auto px-4 pb-4">
// //           {tabWidgets.map((w) => {
// //             const isActive = tabActive.includes(w.id);
// //             return (
// //               <div
// //                 key={w.id}
// //                 onClick={() => toggleWidget(activeTab, w.id)}
// //                 className="flex items-center gap-3 px-3 py-3 rounded-xl mb-2 cursor-pointer transition-all"
// //                 style={{
// //                   background: isActive ? "rgba(59,130,246,.08)" : "rgba(255,255,255,.03)",
// //                   border: `1px solid ${isActive ? "rgba(59,130,246,.25)" : "rgba(255,255,255,.07)"}`,
// //                 }}
// //                 onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = isActive ? "rgba(59,130,246,.12)" : "rgba(255,255,255,.06)"; }}
// //                 onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = isActive ? "rgba(59,130,246,.08)" : "rgba(255,255,255,.03)"; }}
// //               >
// //                 <span className="text-[16px] w-7 text-center flex-shrink-0">{w.icon}</span>
// //                 <span
// //                   className="flex-1 text-[12px] font-medium"
// //                   style={{ color: isActive ? "var(--tx)" : "var(--tx2)" }}
// //                 >
// //                   {w.title}
// //                 </span>
// //                 {/* Toggle indicator */}
// //                 <div
// //                   className="w-8 h-4 rounded-full relative flex-shrink-0 transition-all"
// //                   style={{
// //                     background: isActive ? "var(--blue)" : "rgba(255,255,255,.1)",
// //                     border: `1px solid ${isActive ? "rgba(59,130,246,.5)" : "rgba(255,255,255,.15)"}`,
// //                   }}
// //                 >
// //                   <div
// //                     className="absolute top-[2px] w-[10px] h-[10px] rounded-full transition-all"
// //                     style={{
// //                       background: isActive ? "#fff" : "rgba(255,255,255,.4)",
// //                       left: isActive ? "16px" : "2px",
// //                     }}
// //                   />
// //                 </div>
// //               </div>
// //             );
// //           })}

// //           {/* LLM-generated dynamic widgets */}
// //           {dynamicForTab.length > 0 && (
// //             <>
// //               <div
// //                 className="text-[8px] font-mono uppercase tracking-widest mt-4 mb-2"
// //                 style={{ color: "rgba(232,54,106,.5)" }}
// //               >
// //                 AI-generated
// //               </div>
// //               {dynamicForTab.map((w) => {
// //                 const isActive = tabActive.includes(w.id);
// //                 return (
// //                   <div
// //                     key={w.id}
// //                     onClick={() => toggleWidget(activeTab, w.id)}
// //                     className="flex items-center gap-3 px-3 py-3 rounded-xl mb-2 cursor-pointer transition-all"
// //                     style={{
// //                       background: isActive ? "rgba(232,54,106,.08)" : "rgba(255,255,255,.03)",
// //                       border: `1px solid ${isActive ? "rgba(232,54,106,.25)" : "rgba(255,255,255,.07)"}`,
// //                     }}
// //                   >
// //                     <span className="text-[16px]">📊</span>
// //                     <span className="flex-1 text-[11px]" style={{ color: "var(--tx2)" }}>{w.title}</span>
// //                     <span
// //                       className="text-[8px] font-mono px-1.5 py-0.5 rounded-full"
// //                       style={{ background: "rgba(232,54,106,.15)", color: "var(--acc2)" }}
// //                     >
// //                       AI
// //                     </span>
// //                   </div>
// //                 );
// //               })}
// //             </>
// //           )}
// //         </div>

// //         {/* Footer */}
// //         <div
// //           className="flex-shrink-0 px-4 py-3"
// //           style={{ borderTop: "1px solid rgba(255,255,255,.07)" }}
// //         >
// //           <button
// //             onClick={() => { resetWidgetLayout(activeTab); }}
// //             className="w-full py-2 rounded-xl text-[10px] font-mono cursor-pointer transition-all"
// //             style={{
// //               background: "rgba(255,255,255,.05)",
// //               border: "1px solid rgba(255,255,255,.1)",
// //               color: "var(--tx3)",
// //             }}
// //             onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,.09)"; }}
// //             onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,.05)"; }}
// //           >
// //             ↺ Reset to default layout
// //           </button>
// //         </div>
// //       </div>

// //       <style>{`
// //         @keyframes slideInRight {
// //           from { transform: translateX(100%); opacity: 0; }
// //           to   { transform: translateX(0);    opacity: 1; }
// //         }
// //       `}</style>
// //     </>
// //   );
// // }

// "use client";
// import { useEffect, useRef } from "react";
// import { useAppStore, WIDGET_CATALOG } from "@/store/appStore";

// export function WidgetPalette() {
//   const { 
//     widgetPaletteOpen, toggleWidgetPalette, 
//     activeTab, activeWidgets, 
//     toggleWidget, resetWidgetLayout 
//   } = useAppStore();
  
//   const ref = useRef<HTMLDivElement>(null);

//   // Close the drawer if the user clicks outside of it
//   useEffect(() => {
//     if (!widgetPaletteOpen) return;
//     const handler = (e: MouseEvent) => {
//       if (ref.current && !ref.current.contains(e.target as Node)) {
//         toggleWidgetPalette();
//       }
//     };
//     // Small timeout to prevent immediate closure when clicking the trigger button
//     setTimeout(() => document.addEventListener("mousedown", handler), 50);
//     return () => document.removeEventListener("mousedown", handler);
//   }, [widgetPaletteOpen, toggleWidgetPalette]);

//   if (!widgetPaletteOpen) return null;

//   // Get widgets specifically meant for the current tab
//   const currentActive = activeWidgets[activeTab] ||[];
//   const availableWidgets = WIDGET_CATALOG.filter((w) => w.tab === activeTab);

//   return (
//     <>
//       {/* 1. The Backdrop Blur Overlay */}
//       <div 
//         className="fixed inset-0 z-[900] bg-black/40 backdrop-blur-sm transition-opacity"
//         style={{ animation: "fadeIn 0.2s ease-out forwards" }}
//       />

//       {/* 2. The Sliding Glass Drawer */}
//       <div
//         ref={ref}
//         className="fixed top-0 right-0 h-full w-[380px] z-[901] flex flex-col shadow-2xl"
//         style={{
//           background: "var(--sbar)", // Uses your global glassmorphism color
//           backdropFilter: "blur(40px) saturate(150%)",
//           borderLeft: "1px solid var(--bd)",
//           animation: "slideInRight 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards",
//         }}
//       >
//         {/* Header */}
//         <div className="flex items-center justify-between px-6 py-5" style={{ borderBottom: "1px solid var(--bd)" }}>
//           <div>
//             <h2 className="text-[16px] font-bold" style={{ color: "var(--tx)", letterSpacing: "-0.3px" }}>
//               Widget Palette
//             </h2>
//             <p className="text-[10px] font-mono mt-1" style={{ color: "var(--tx3)" }}>
//               Customize {activeTab.toUpperCase()} layout
//             </p>
//           </div>
//           <button 
//             onClick={toggleWidgetPalette} 
//             className="w-8 h-8 flex items-center justify-center rounded-full transition-colors hover:bg-white/10"
//             style={{ color: "var(--tx2)" }}
//           >
//             ✕
//           </button>
//         </div>

//         {/* Widget List */}
//         <div className="flex-1 overflow-y-auto p-5 space-y-3">
//           {availableWidgets.length === 0 ? (
//             <div className="text-center mt-12 text-[11px]" style={{ color: "var(--tx3)" }}>
//               No modular widgets available for this tab.
//             </div>
//           ) : (
//             availableWidgets.map((w) => {
//               const isActive = currentActive.includes(w.id);
//               return (
//                 <div
//                   key={w.id}
//                   onClick={() => toggleWidget(activeTab, w.id)}
//                   className="group flex items-center justify-between p-3 rounded-[12px] cursor-pointer transition-all duration-200"
//                   style={{
//                     background: isActive ? "rgba(59,130,246,0.08)" : "var(--inp)",
//                     border: `1px solid ${isActive ? "rgba(59,130,246,0.3)" : "var(--bd)"}`,
//                   }}
//                 >
//                   <div className="flex items-center gap-4">
//                     {/* Widget Icon */}
//                     <div 
//                       className="w-10 h-10 flex items-center justify-center rounded-lg text-[14px] transition-transform group-hover:scale-110"
//                       style={{ background: "var(--sf)", color: isActive ? "var(--blue2)" : "var(--tx)" }}
//                     >
//                       {w.icon}
//                     </div>
//                     {/* Widget Text */}
//                     <div>
//                       <p className="text-[12px] font-semibold" style={{ color: isActive ? "var(--tx)" : "var(--tx2)" }}>
//                         {w.title}
//                       </p>
//                       <p className="text-[9px]" style={{ color: "var(--tx3)" }}>
//                         {w.description}
//                       </p>
//                     </div>
//                   </div>

//                   {/* iOS Style Toggle Switch */}
//                   <div 
//                     className={`w-8 h-[18px] rounded-full relative transition-colors duration-300 ${isActive ? 'bg-blue-500' : 'bg-gray-600/50'}`}
//                   >
//                     <div 
//                       className={`absolute top-[2px] w-[14px] h-[14px] rounded-full bg-white transition-transform duration-300 shadow-sm ${isActive ? 'translate-x-[16px]' : 'translate-x-[2px]'}`} 
//                     />
//                   </div>
//                 </div>
//               );
//             })
//           )}
//         </div>

//         {/* Footer / Reset Button */}
//         <div className="p-5" style={{ borderTop: "1px solid var(--bd)" }}>
//           <button
//             onClick={() => {
//               resetWidgetLayout(activeTab);
//               toggleWidgetPalette();
//             }}
//             className="w-full py-3 rounded-[10px] text-[11px] font-semibold font-mono tracking-wide flex items-center justify-center gap-2 transition-all hover:brightness-110"
//             style={{ 
//               background: "rgba(239,68,68,0.1)", 
//               color: "#fca5a5", 
//               border: "1px solid rgba(239,68,68,0.2)" 
//             }}
//           >
//             <span>↺</span> RESET TO DEFAULT LAYOUT
//           </button>
//         </div>
//       </div>

//       {/* Inline Animations so you don't have to touch CSS */}
//       <style dangerouslySetInnerHTML={{__html: `
//         @keyframes slideInRight {
//           from { transform: translateX(100%); }
//           to { transform: translateX(0); }
//         }
//         @keyframes fadeIn {
//           from { opacity: 0; }
//           to { opacity: 1; }
//         }
//       `}} />
//     </>
//   );
// }

"use client";
import { useEffect, useState } from "react";
import { useAppStore, WIDGET_CATALOG } from "@/store/appStore";
import { DragDropContext, Droppable, Draggable, DropResult } from "@hello-pangea/dnd";

export function WidgetPalette() {
  const { widgetPaletteOpen, toggleWidgetPalette, activeTab, activeWidgets, setActiveWidgets } = useAppStore();
  
  // Local state for the drag-and-drop interactions
  const[activeIds, setActiveIds] = useState<string[]>([]);
  const [availableIds, setAvailableIds] = useState<string[]>([]);
  const [mounted, setMounted] = useState(false);

  // Initialize data when the modal opens
  useEffect(() => {
    setMounted(true);
    if (widgetPaletteOpen) {
      const currentActive = activeWidgets[activeTab] ||[];
      const tabWidgets = WIDGET_CATALOG.filter((w) => w.tab === activeTab);
      const currentAvailable = tabWidgets
        .map((w) => w.id)
        .filter((id) => !currentActive.includes(id));
      
      setActiveIds(currentActive);
      setAvailableIds(currentAvailable);
    }
  }, [widgetPaletteOpen, activeTab, activeWidgets]);

  if (!mounted || !widgetPaletteOpen) return null;

  const onDragEnd = (result: DropResult) => {
    const { source, destination } = result;
    if (!destination) return;

    // Moving within the same list
    if (source.droppableId === destination.droppableId) {
      const items = source.droppableId === "active" ? Array.from(activeIds) : Array.from(availableIds);
      const [reorderedItem] = items.splice(source.index, 1);
      items.splice(destination.index, 0, reorderedItem);

      if (source.droppableId === "active") setActiveIds(items);
      else setAvailableIds(items);
    } 
    // Moving between lists
    else {
      const sourceList = source.droppableId === "active" ? Array.from(activeIds) : Array.from(availableIds);
      const destList = destination.droppableId === "active" ? Array.from(activeIds) : Array.from(availableIds);
      
      const [movedItem] = sourceList.splice(source.index, 1);
      destList.splice(destination.index, 0, movedItem);

      if (source.droppableId === "active") {
        setActiveIds(sourceList);
        setAvailableIds(destList);
      } else {
        setAvailableIds(sourceList);
        setActiveIds(destList);
      }
    }
  };

  const handleSave = () => {
    setActiveWidgets(activeTab, activeIds);
    toggleWidgetPalette();
  };

  const getWidgetDetails = (id: string) => WIDGET_CATALOG.find((w) => w.id === id);

  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center p-6 sm:p-12">
      {/* Immersive Backdrop Blur */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-md transition-opacity"
        onClick={toggleWidgetPalette}
        style={{ animation: "fadeIn 0.3s ease-out" }}
      />

      {/* The Studio Modal */}
      <div 
        className="relative w-full max-w-[900px] h-[85vh] rounded-3xl flex flex-col overflow-hidden shadow-[0_0_100px_rgba(59,130,246,0.15)]"
        style={{
          background: "var(--bg1)",
          border: "1px solid var(--bd2)",
          animation: "modalScaleUp 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      >
        {/* Header */}
        <div className="px-8 py-6 flex items-center justify-between bg-white/5 border-b border-white/10">
          <div>
            <h2 className="text-2xl font-bold text-white tracking-tight">Dashboard Studio</h2>
            <p className="text-xs text-blue-300/70 font-mono mt-1">
              Drag and drop to customize your {activeTab.toUpperCase()} layout
            </p>
          </div>
          <button 
            onClick={toggleWidgetPalette}
            className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white flex items-center justify-center transition-all"
          >
            ✕
          </button>
        </div>

        {/* Drag and Drop Canvas */}
        <div className="flex-1 overflow-hidden">
          <DragDropContext onDragEnd={onDragEnd}>
            <div className="flex h-full gap-6 p-8">
              
              {/* Left Column: Widget Library (Available) */}
              <div className="flex-1 flex flex-col bg-black/20 rounded-2xl border border-white/5 overflow-hidden">
                <div className="p-4 border-b border-white/5 bg-white/5">
                  <h3 className="text-sm font-bold text-white/80 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-slate-500"></span> Widget Library
                  </h3>
                </div>
                <Droppable droppableId="available">
                  {(provided, snapshot) => (
                    <div 
                      ref={provided.innerRef} 
                      {...provided.droppableProps}
                      className={`flex-1 p-4 overflow-y-auto transition-colors ${snapshot.isDraggingOver ? 'bg-white/5' : ''}`}
                    >
                      {availableIds.length === 0 && (
                        <div className="h-full flex flex-col items-center justify-center text-white/30 text-xs font-mono">
                          All widgets are in use
                        </div>
                      )}
                      {availableIds.map((id, index) => {
                        const widget = getWidgetDetails(id);
                        if (!widget) return null;
                        return (
                          <Draggable key={id} draggableId={id} index={index}>
                            {(provided, snapshot) => (
                              <div
                                ref={provided.innerRef}
                                {...provided.draggableProps}
                                {...provided.dragHandleProps}
                                className={`mb-3 p-4 rounded-xl border flex items-center gap-4 transition-all ${
                                  snapshot.isDragging 
                                    ? 'bg-[#1a2333] border-blue-500/50 shadow-2xl scale-105 z-50' 
                                    : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20'
                                }`}
                              >
                                <div className="text-white/40 cursor-grab active:cursor-grabbing">⠿</div>
                                <div className="w-10 h-10 rounded-lg bg-black/40 flex items-center justify-center text-lg shadow-inner">
                                  {widget.icon}
                                </div>
                                <div>
                                  <p className="text-sm font-semibold text-white/90">{widget.title}</p>
                                  <p className="text-[10px] text-white/40 mt-0.5">{widget.description}</p>
                                </div>
                              </div>
                            )}
                          </Draggable>
                        );
                      })}
                      {provided.placeholder}
                    </div>
                  )}
                </Droppable>
              </div>

              {/* Right Column: Active Dashboard (Canvas) */}
              <div className="flex-1 flex flex-col bg-[#081020] rounded-2xl border border-blue-500/20 overflow-hidden shadow-[inset_0_0_40px_rgba(59,130,246,0.05)]">
                <div className="p-4 border-b border-blue-500/20 bg-blue-500/10">
                  <h3 className="text-sm font-bold text-blue-200 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span> Active Canvas
                  </h3>
                </div>
                <Droppable droppableId="active">
                  {(provided, snapshot) => (
                    <div 
                      ref={provided.innerRef} 
                      {...provided.droppableProps}
                      className={`flex-1 p-4 overflow-y-auto transition-colors ${snapshot.isDraggingOver ? 'bg-blue-500/5' : ''}`}
                    >
                      {activeIds.length === 0 && (
                        <div className="h-full flex flex-col items-center justify-center text-blue-300/40 text-xs font-mono border-2 border-dashed border-blue-500/20 rounded-xl">
                          Drop widgets here
                        </div>
                      )}
                      {activeIds.map((id, index) => {
                        const widget = getWidgetDetails(id);
                        if (!widget) return null;
                        return (
                          <Draggable key={id} draggableId={id} index={index}>
                            {(provided, snapshot) => (
                              <div
                                ref={provided.innerRef}
                                {...provided.draggableProps}
                                {...provided.dragHandleProps}
                                className={`mb-3 p-4 rounded-xl border flex items-center gap-4 transition-all relative overflow-hidden ${
                                  snapshot.isDragging 
                                    ? 'bg-[#101e38] border-blue-400 shadow-2xl scale-105 z-50' 
                                    : 'bg-blue-900/20 border-blue-500/30 hover:bg-blue-900/40'
                                }`}
                              >
                                {/* Glowing Left Edge for Active Items */}
                                <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.8)]" />
                                
                                <div className="text-blue-400/50 cursor-grab active:cursor-grabbing pl-2">⠿</div>
                                <div className="w-10 h-10 rounded-lg bg-blue-500/20 text-blue-300 flex items-center justify-center text-lg shadow-inner border border-blue-500/20">
                                  {widget.icon}
                                </div>
                                <div className="flex-1">
                                  <p className="text-sm font-semibold text-blue-100">{widget.title}</p>
                                  <p className="text-[10px] text-blue-300/60 mt-0.5">{widget.description}</p>
                                </div>
                              </div>
                            )}
                          </Draggable>
                        );
                      })}
                      {provided.placeholder}
                    </div>
                  )}
                </Droppable>
              </div>

            </div>
          </DragDropContext>
        </div>

        {/* Footer Actions */}
        <div className="px-8 py-5 bg-black/40 border-t border-white/5 flex items-center justify-between">
          <p className="text-xs text-white/40 font-mono">
            {activeIds.length} widgets active · Layout autosaves on apply
          </p>
          <div className="flex gap-4">
            <button 
              onClick={toggleWidgetPalette}
              className="px-6 py-2.5 rounded-xl text-sm font-semibold text-white/70 hover:bg-white/10 transition-colors"
            >
              Cancel
            </button>
            <button 
              onClick={handleSave}
              className="px-8 py-2.5 rounded-xl text-sm font-bold text-white bg-blue-600 hover:bg-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.4)] transition-all hover:scale-105 active:scale-95"
            >
              Apply Layout
            </button>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes modalScaleUp { 
          from { opacity: 0; transform: scale(0.95) translateY(10px); } 
          to { opacity: 1; transform: scale(1) translateY(0); } 
        }
      `}} />
    </div>
  );
}