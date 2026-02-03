// components/skeletons/TaskCardSkeleton.jsx
import React from "react";

export default function TaskCardSkeleton() {
  return (
    <div className="bg-white rounded-xl py-4 shadow-md shadow-gray-100 border border-gray-200/50 animate-pulse">
      
      {/* Status + Priority */}
      <div className="flex items-end gap-3 px-4">
        <div className="h-5 w-20 bg-gray-200 rounded" />
        <div className="h-5 w-24 bg-gray-200 rounded" />
      </div>

      {/* Content */}
      <div className="px-4 mt-4">
        <div className="h-4 bg-gray-200 rounded w-3/4 mb-2" />
        <div className="h-3 bg-gray-200 rounded w-full mb-1" />
        <div className="h-3 bg-gray-200 rounded w-5/6 mb-3" />

        {/* Progress */}
        <div className="h-2 bg-gray-200 rounded w-full mt-3" />
      </div>

      {/* Dates */}
      <div className="px-4 mt-4 flex justify-between">
        <div>
          <div className="h-3 w-16 bg-gray-200 rounded mb-1" />
          <div className="h-4 w-24 bg-gray-200 rounded" />
        </div>
        <div>
          <div className="h-3 w-16 bg-gray-200 rounded mb-1" />
          <div className="h-4 w-24 bg-gray-200 rounded" />
        </div>
      </div>

      {/* Avatars */}
      <div className="px-4 mt-4 flex gap-2">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="h-8 w-8 bg-gray-200 rounded-full"
          />
        ))}
      </div>
    </div>
  );
}