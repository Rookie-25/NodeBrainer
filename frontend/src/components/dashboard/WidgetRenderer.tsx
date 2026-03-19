"use client";
import React from "react";
import {
  PcrWidget, CreatedWidget, CarWidget, PyrWidget,
  UploadedWidget, ActiveChannelsWidget, UnpublishedGapWidget, UnknownTeamWidget,
  TrendChartWidget, InputDonutWidget, OutputDonutWidget,
  ScorecardWidget
} from "@/components/ui/Widgets";

interface Props {
  widgetId: string;
  data: any;
  storeData: any;
}

export function WidgetRenderer({ widgetId, data, storeData }: Props) {
  // This router maps a string ID to the correct React component
  switch (widgetId) {
    // KPI Cards
    case "pcr":           return <PcrWidget summary={data.summary} />;
    case "created":       return <CreatedWidget summary={data.summary} />;
    case "car":           return <CarWidget summary={data.summary} />;
    case "pyr":           return <PyrWidget summary={data.summary} />;
    case "uploaded":      return <UploadedWidget summary={data.summary} />;
    case "active_ch":     return <ActiveChannelsWidget summary={data.summary} />;
    case "unpublished":   return <UnpublishedGapWidget summary={data.summary} />;
    case "unknown_team":  return <UnknownTeamWidget summary={data.summary} />;
    
    // Charts
    case "trend_chart":   return <TrendChartWidget monthly={data.monthly} />;
    case "input_donut":   return <InputDonutWidget filters={storeData.filters} setFilter={storeData.setFilter} />;
    case "output_donut":  return <OutputDonutWidget />;

    // Tables
    case "scorecard":     return <ScorecardWidget channels={data.channels} filters={storeData.filters} setFilter={storeData.setFilter} />;

    default:
      return (
        <div className="p-4 text-white/50 text-xs text-center flex items-center justify-center h-full font-mono">
          [{widgetId}]<br />Component coming soon
        </div>
      );
  }
}