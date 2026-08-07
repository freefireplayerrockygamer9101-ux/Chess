"use client";
import React from "react";

interface GameClockProps {
  time: number; // seconds
  active: boolean;
  color: "white" | "black";
}

export default function GameClock({ time, active, color }: GameClockProps) {
  const minutes = Math.floor(time / 60);
  const seconds = time % 60;
  const isLow = time < 30;

  return (
    <div
      className={`
        px-4 py-2 rounded-lg font-mono text-2xl font-bold tracking-wider
        ${active ? (isLow ? "bg-red-600 text-white animate-pulse" : "bg-amber-500 text-black") : "bg-gray-800 text-gray-400"}
        ${color === "white" ? "border-l-4 border-white" : "border-l-4 border-gray-600"}
        transition-all duration-300
      `}
    >
      {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
    </div>
  );
}
