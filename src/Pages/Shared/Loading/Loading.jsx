import React from "react";

export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="flex flex-col items-center gap-6">
        
        {/* Spinner */}
        <div className="w-14 h-14 border-4 border-gray-300 border-t-blue-600 rounded-full animate-spin"></div>

        {/* App / Page Title */}
        <h2 className="text-xl font-semibold text-gray-700">
          Loading, please wait...
        </h2>

        {/* Optional subtle text */}
        <p className="text-sm text-gray-500 text-center max-w-xs">
          We are preparing everything for you. This will only take a moment.
        </p>

      </div>
    </div>
  );
}
