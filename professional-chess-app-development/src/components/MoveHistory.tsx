"use client";
import React, { useRef, useEffect } from "react";

interface MoveHistoryProps {
  moves: string[];
  currentMoveIndex: number;
  onMoveClick: (index: number) => void;
}

export default function MoveHistory({ moves, currentMoveIndex, onMoveClick }: MoveHistoryProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [moves.length]);

  const pairs: { num: number; white: string; black?: string }[] = [];
  for (let i = 0; i < moves.length; i += 2) {
    pairs.push({
      num: Math.floor(i / 2) + 1,
      white: moves[i],
      black: moves[i + 1],
    });
  }

  return (
    <div ref={scrollRef} className="bg-gray-900/80 rounded-lg border border-gray-700 p-3 max-h-[280px] overflow-y-auto scrollbar-thin">
      <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Moves</h3>
      {pairs.length === 0 ? (
        <p className="text-gray-500 text-sm italic">No moves yet</p>
      ) : (
        <div className="space-y-0.5">
          {pairs.map((pair) => (
            <div key={pair.num} className="flex items-center text-sm">
              <span className="w-8 text-gray-500 font-mono text-xs">{pair.num}.</span>
              <button
                onClick={() => onMoveClick((pair.num - 1) * 2)}
                className={`px-2 py-0.5 rounded font-mono text-xs flex-1 text-left transition-colors ${
                  currentMoveIndex === (pair.num - 1) * 2
                    ? "bg-amber-500/30 text-amber-300"
                    : "text-gray-300 hover:bg-gray-700"
                }`}
              >
                {pair.white}
              </button>
              {pair.black && (
                <button
                  onClick={() => onMoveClick((pair.num - 1) * 2 + 1)}
                  className={`px-2 py-0.5 rounded font-mono text-xs flex-1 text-left transition-colors ${
                    currentMoveIndex === (pair.num - 1) * 2 + 1
                      ? "bg-amber-500/30 text-amber-300"
                      : "text-gray-300 hover:bg-gray-700"
                  }`}
                >
                  {pair.black}
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
