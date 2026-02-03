import React from "react";

export default function ChartSkeleton({ height = 300 }) {
  return (
    <div className="animate-pulse">
      <div className="h-4 w-32 bg-gray-200 rounded mb-4" />
      <div
        className="w-full bg-gray-200 rounded-lg"
        style={{ height }}
      />
    </div>
  );
}