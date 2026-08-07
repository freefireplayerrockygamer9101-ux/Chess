"use client";
import React, { useState, useCallback } from "react";
import { Chess } from "chess.js";
import ChessBoard from "./ChessBoard";
import MoveHistory from "./MoveHistory";
import { getOpeningName } from "@/lib/chess-engine";
import { ArrowLeft, RotateCcw, Upload, Download, FlipVertical, Trash2, Copy, Check } from "lucide-react";

interface AnalysisBoardProps {
  onBack: () => void;
}

export default function AnalysisBoard({ onBack }: AnalysisBoardProps) {
  const [chess] = useState(() => new Chess());
  const [fen, setFen] = useState(chess.fen());
  const [moves, setMoves] = useState<string[]>([]);
  const [moveIndex, setMoveIndex] = useState(-1);
  const [lastMove, setLastMove] = useState<{ from: string; to: string } | null>(null);
  const [flipped, setFlipped] = useState(false);
  const [fenInput, setFenInput] = useState("");
  const [pgnInput, setPgnInput] = useState("");
  const [showImport, setShowImport] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleMove = useCallback(
    (from: string, to: string, promotion?: string) => {
      try {
        const result = chess.move({ from, to, promotion: promotion || undefined });
        if (!result) return;
        setFen(chess.fen());
        setMoves(chess.history());
        setMoveIndex(chess.history().length - 1);
        setLastMove({ from: result.from, to: result.to });
      } catch {}
    },
    [chess]
  );

  const handleReset = () => {
    chess.reset();
    setFen(chess.fen());
    setMoves([]);
    setMoveIndex(-1);
    setLastMove(null);
  };

  const handleUndo = () => {
    chess.undo();
    setFen(chess.fen());
    setMoves(chess.history());
    setMoveIndex(chess.history().length - 1);
    setLastMove(null);
  };

  const handleLoadFen = () => {
    try {
      const newChess = new Chess(fenInput.trim());
      chess.load(fenInput.trim());
      setFen(chess.fen());
      setMoves([]);
      setMoveIndex(-1);
      setLastMove(null);
      setShowImport(false);
    } catch {
      alert("Invalid FEN position");
    }
  };

  const handleLoadPgn = () => {
    try {
      chess.loadPgn(pgnInput.trim());
      setFen(chess.fen());
      setMoves(chess.history());
      setMoveIndex(chess.history().length - 1);
      setLastMove(null);
      setShowImport(false);
    } catch {
      alert("Invalid PGN");
    }
  };

  const handleCopyFen = () => {
    navigator.clipboard.writeText(chess.fen()).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleCopyPgn = () => {
    navigator.clipboard.writeText(chess.pgn()).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const opening = getOpeningName(moves.join(" "));

  return (
    <div className="max-w-5xl mx-auto">
      <button onClick={onBack} className="flex items-center gap-1 text-gray-400 hover:text-white text-sm transition-colors mb-4">
        <ArrowLeft size={16} /> Back
      </button>

      <div className="flex items-center gap-3 mb-4">
        <h1 className="text-xl font-bold text-white">🔍 Analysis Board</h1>
        <span className="text-xs bg-blue-500/20 text-blue-300 px-2 py-1 rounded-full border border-blue-500/30">
          Free Analysis
        </span>
      </div>

      <div className="flex flex-col lg:flex-row gap-4 items-start">
        {/* Board */}
        <div className="w-full max-w-[min(85vw,480px)]">
          <ChessBoard
            chess={chess}
            onMove={handleMove}
            flipped={flipped}
            lastMove={lastMove}
            inCheck={chess.isCheck()}
          />
        </div>

        {/* Controls */}
        <div className="w-full lg:w-80 space-y-3">
          {/* FEN display */}
          <div className="bg-gray-800/60 rounded-lg p-3 border border-gray-700">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-gray-500 uppercase tracking-wider">FEN</span>
              <button onClick={handleCopyFen} className="text-xs text-gray-400 hover:text-amber-400 transition-colors flex items-center gap-1">
                {copied ? <Check size={12} /> : <Copy size={12} />}
                {copied ? "Copied!" : "Copy"}
              </button>
            </div>
            <p className="text-xs text-gray-400 font-mono break-all">{chess.fen()}</p>
          </div>

          {/* Status */}
          <div className="bg-gray-800/60 rounded-lg p-3 border border-gray-700 text-center text-sm">
            {chess.isCheckmate() ? (
              <span className="text-red-400 font-semibold">Checkmate!</span>
            ) : chess.isDraw() ? (
              <span className="text-amber-400 font-semibold">Draw</span>
            ) : chess.isCheck() ? (
              <span className="text-red-400 font-semibold">{chess.turn() === "w" ? "White" : "Black"} in check</span>
            ) : (
              <span className="text-gray-300">{chess.turn() === "w" ? "White" : "Black"} to move</span>
            )}
          </div>

          {/* Opening */}
          {moves.length > 0 && (
            <div className="bg-gray-800/60 rounded-lg px-3 py-2 text-xs text-gray-400">
              📖 {opening}
            </div>
          )}

          {/* Move history */}
          <MoveHistory moves={moves} currentMoveIndex={moveIndex} onMoveClick={() => {}} />

          {/* Action buttons */}
          <div className="flex flex-wrap gap-2">
            <button onClick={handleUndo} className="flex items-center gap-1 bg-gray-800 hover:bg-gray-700 text-gray-300 px-3 py-2 rounded-lg text-xs transition-colors border border-gray-700">
              <RotateCcw size={14} /> Undo
            </button>
            <button onClick={handleReset} className="flex items-center gap-1 bg-gray-800 hover:bg-gray-700 text-gray-300 px-3 py-2 rounded-lg text-xs transition-colors border border-gray-700">
              <Trash2 size={14} /> Reset
            </button>
            <button onClick={() => setFlipped(!flipped)} className="flex items-center gap-1 bg-gray-800 hover:bg-gray-700 text-gray-300 px-3 py-2 rounded-lg text-xs transition-colors border border-gray-700">
              <FlipVertical size={14} /> Flip
            </button>
            <button onClick={() => setShowImport(!showImport)} className="flex items-center gap-1 bg-gray-800 hover:bg-gray-700 text-gray-300 px-3 py-2 rounded-lg text-xs transition-colors border border-gray-700">
              <Upload size={14} /> Import
            </button>
            <button onClick={handleCopyPgn} className="flex items-center gap-1 bg-gray-800 hover:bg-gray-700 text-gray-300 px-3 py-2 rounded-lg text-xs transition-colors border border-gray-700">
              <Download size={14} /> PGN
            </button>
          </div>

          {/* Import panel */}
          {showImport && (
            <div className="bg-gray-800/80 rounded-lg p-4 border border-gray-700 space-y-3">
              <div>
                <label className="text-xs text-gray-400 block mb-1">Load FEN</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={fenInput}
                    onChange={(e) => setFenInput(e.target.value)}
                    placeholder="Paste FEN..."
                    className="flex-1 bg-gray-900 border border-gray-600 rounded-lg px-3 py-1.5 text-xs text-white placeholder-gray-500 focus:border-amber-500 focus:outline-none"
                  />
                  <button onClick={handleLoadFen} className="bg-amber-500 hover:bg-amber-400 text-black px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors">
                    Load
                  </button>
                </div>
              </div>
              <div>
                <label className="text-xs text-gray-400 block mb-1">Load PGN</label>
                <textarea
                  value={pgnInput}
                  onChange={(e) => setPgnInput(e.target.value)}
                  placeholder="Paste PGN..."
                  className="w-full bg-gray-900 border border-gray-600 rounded-lg px-3 py-1.5 text-xs text-white placeholder-gray-500 focus:border-amber-500 focus:outline-none h-20 resize-none"
                />
                <button onClick={handleLoadPgn} className="mt-1 w-full bg-amber-500 hover:bg-amber-400 text-black px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors">
                  Load PGN
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
