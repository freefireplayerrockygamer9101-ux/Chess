"use client";
import React, { useState, useEffect, useCallback } from "react";
import { Chess } from "chess.js";
import ChessBoard from "./ChessBoard";
import { BUILT_IN_PUZZLES } from "@/lib/puzzles-data";
import { ArrowLeft, ChevronRight, ChevronLeft, Lightbulb, RotateCcw, Trophy, Star, Zap } from "lucide-react";

interface PuzzleModeProps {
  onBack: () => void;
}

export default function PuzzleMode({ onBack }: PuzzleModeProps) {
  const [puzzleIndex, setPuzzleIndex] = useState(0);
  const [chess, setChess] = useState(() => new Chess());
  const [fen, setFen] = useState("");
  const [status, setStatus] = useState<"solving" | "correct" | "incorrect">("solving");
  const [showHint, setShowHint] = useState(false);
  const [streak, setStreak] = useState(0);
  const [totalSolved, setTotalSolved] = useState(0);
  const [lastMove, setLastMove] = useState<{ from: string; to: string } | null>(null);

  const puzzle = BUILT_IN_PUZZLES[puzzleIndex];

  const loadPuzzle = useCallback((idx: number) => {
    const p = BUILT_IN_PUZZLES[idx];
    const newChess = new Chess(p.fen);
    setChess(newChess);
    setFen(newChess.fen());
    setStatus("solving");
    setShowHint(false);
    setLastMove(null);
  }, []);

  useEffect(() => {
    loadPuzzle(0);
  }, [loadPuzzle]);

  const handleMove = (from: string, to: string, promotion?: string) => {
    if (status !== "solving") return;

    try {
      const result = chess.move({ from, to, promotion: promotion || undefined });
      if (!result) return;

      setFen(chess.fen());
      setLastMove({ from: result.from, to: result.to });

      // Check if this is the correct solution
      const solution = puzzle.solution;
      if (result.san === solution || result.san.replace(/[+#]/g, "") === solution.replace(/[+#]/g, "")) {
        setStatus("correct");
        setStreak((s) => s + 1);
        setTotalSolved((t) => t + 1);
      } else {
        setStatus("incorrect");
        setStreak(0);
      }
    } catch {}
  };

  const nextPuzzle = () => {
    const next = (puzzleIndex + 1) % BUILT_IN_PUZZLES.length;
    setPuzzleIndex(next);
    loadPuzzle(next);
  };

  const prevPuzzle = () => {
    const prev = puzzleIndex === 0 ? BUILT_IN_PUZZLES.length - 1 : puzzleIndex - 1;
    setPuzzleIndex(prev);
    loadPuzzle(prev);
  };

  const retryPuzzle = () => {
    loadPuzzle(puzzleIndex);
  };

  const turnToMove = chess.turn() === "w" ? "White" : "Black";

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-4">
        <button onClick={onBack} className="flex items-center gap-1 text-gray-400 hover:text-white text-sm transition-colors">
          <ArrowLeft size={16} /> Back
        </button>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 text-amber-400">
            <Zap size={14} />
            <span className="text-sm font-bold">{streak}</span>
            <span className="text-xs text-gray-500">streak</span>
          </div>
          <div className="flex items-center gap-1 text-green-400">
            <Trophy size={14} />
            <span className="text-sm font-bold">{totalSolved}</span>
            <span className="text-xs text-gray-500">solved</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 items-start">
        {/* Board */}
        <div className="w-full max-w-[min(85vw,480px)]">
          <ChessBoard
            chess={chess}
            onMove={handleMove}
            disabled={status !== "solving"}
            lastMove={lastMove}
            inCheck={chess.isCheck()}
          />
        </div>

        {/* Puzzle info */}
        <div className="w-full lg:w-80 space-y-4">
          {/* Puzzle card */}
          <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-4 border border-gray-700">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-lg font-bold text-white">{puzzle.title}</h3>
              <div className="flex items-center gap-1">
                <Star size={12} className="text-amber-400" />
                <span className="text-sm font-semibold text-amber-400">{puzzle.rating}</span>
              </div>
            </div>
            <p className="text-sm text-gray-400 mb-3">{puzzle.description}</p>
            <div className="flex flex-wrap gap-1">
              {puzzle.themes.split(",").map((t) => (
                <span key={t} className="text-[10px] bg-gray-700 text-gray-300 px-2 py-0.5 rounded-full">
                  {t.trim()}
                </span>
              ))}
            </div>
          </div>

          {/* Turn indicator */}
          <div className={`p-3 rounded-lg text-center font-semibold text-sm ${
            status === "correct" ? "bg-green-500/20 text-green-300 border border-green-500/30" :
            status === "incorrect" ? "bg-red-500/20 text-red-300 border border-red-500/30" :
            "bg-gray-800 text-gray-300 border border-gray-700"
          }`}>
            {status === "correct" && "✅ Correct! Great job!"}
            {status === "incorrect" && "❌ Incorrect. Try again!"}
            {status === "solving" && `${turnToMove} to move - Find the best move!`}
          </div>

          {/* Hint */}
          {status === "solving" && (
            <button
              onClick={() => setShowHint(true)}
              className="w-full flex items-center justify-center gap-2 bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 py-2 rounded-lg transition-colors border border-amber-500/20"
            >
              <Lightbulb size={14} /> {showHint ? `Hint: Play ${puzzle.solution}` : "Show Hint"}
            </button>
          )}

          {/* Navigation */}
          <div className="flex gap-2">
            <button onClick={prevPuzzle} className="flex-1 flex items-center justify-center gap-1 bg-gray-800 hover:bg-gray-700 text-gray-300 py-2 rounded-lg transition-colors border border-gray-700">
              <ChevronLeft size={14} /> Prev
            </button>
            {status === "incorrect" && (
              <button onClick={retryPuzzle} className="flex-1 flex items-center justify-center gap-1 bg-amber-600 hover:bg-amber-500 text-white py-2 rounded-lg transition-colors font-semibold">
                <RotateCcw size={14} /> Retry
              </button>
            )}
            <button onClick={nextPuzzle} className="flex-1 flex items-center justify-center gap-1 bg-green-600 hover:bg-green-500 text-white py-2 rounded-lg transition-colors font-semibold">
              Next <ChevronRight size={14} />
            </button>
          </div>

          {/* Progress */}
          <div className="bg-gray-800/60 rounded-lg p-3">
            <div className="flex justify-between text-xs text-gray-400 mb-1">
              <span>Progress</span>
              <span>{puzzleIndex + 1} / {BUILT_IN_PUZZLES.length}</span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2">
              <div
                className="bg-gradient-to-r from-amber-500 to-green-500 h-2 rounded-full transition-all"
                style={{ width: `${((puzzleIndex + 1) / BUILT_IN_PUZZLES.length) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
