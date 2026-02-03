import React from "react";

export default function UserCardSkeleton() {
  return (
    <div className="user-card p-2 animate-pulse">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-full bg-gray-200" />

        <div className="flex-1">
          <div className="h-3 bg-gray-200 rounded w-24 mb-2" />
          <div className="h-2 bg-gray-200 rounded w-32" />
        </div>
      </div>

      <div className="flex gap-3 mt-5">
        {[1, 2, 3].map((_, i) => (
          <div
            key={i}
            className="flex-1 h-10 bg-gray-200 rounded"
          />
        ))}
      </div>
    </div>
  );
}