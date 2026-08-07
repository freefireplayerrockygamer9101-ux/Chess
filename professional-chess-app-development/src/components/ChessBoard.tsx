"use client";
import React, { useState, useCallback, useMemo } from "react";
import { Chess, type Square } from "chess.js";
import { useAppStore } from "@/lib/store";

const PIECE_UNICODE: Record<string, string> = {
  wk: "♔", wq: "♕", wr: "♖", wb: "♗", wn: "♘", wp: "♙",
  bk: "♚", bq: "♛", br: "♜", bb: "♝", bn: "♞", bp: "♟",
};

const BOARD_THEMES: Record<string, { light: string; dark: string }> = {
  green: { light: "#EEEED2", dark: "#769656" },
  brown: { light: "#F0D9B5", dark: "#B58863" },
  blue: { light: "#DEE3E6", dark: "#8CA2AD" },
  purple: { light: "#E8DAF5", dark: "#9B72C4" },
  grey: { light: "#CCCCCC", dark: "#888888" },
  red: { light: "#F5D5D5", dark: "#C46B6B" },
};

const FILES = ["a", "b", "c", "d", "e", "f", "g", "h"];
const RANKS = ["8", "7", "6", "5", "4", "3", "2", "1"];

interface ChessBoardProps {
  chess: Chess;
  onMove: (from: string, to: string, promotion?: string) => void;
  flipped?: boolean;
  disabled?: boolean;
  lastMove?: { from: string; to: string } | null;
  highlightSquares?: string[];
  inCheck?: boolean;
}

export default function ChessBoard({
  chess,
  onMove,
  flipped = false,
  disabled = false,
  lastMove = null,
  highlightSquares = [],
  inCheck = false,
}: ChessBoardProps) {
  const { boardTheme, showCoordinates, showLegalMoves } = useAppStore();
  const [selectedSquare, setSelectedSquare] = useState<string | null>(null);
  const [legalMoves, setLegalMoves] = useState<string[]>([]);
  const [showPromotion, setShowPromotion] = useState<{ from: string; to: string } | null>(null);
  const [dragPiece, setDragPiece] = useState<{ square: string; x: number; y: number } | null>(null);

  const theme = BOARD_THEMES[boardTheme] || BOARD_THEMES.green;

  const files = flipped ? [...FILES].reverse() : FILES;
  const ranks = flipped ? [...RANKS].reverse() : RANKS;

  const board = chess.board();

  const kingSquare = useMemo(() => {
    if (!inCheck) return null;
    const turn = chess.turn();
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const p = board[r][c];
        if (p && p.type === "k" && p.color === turn) {
          return FILES[c] + RANKS[r];
        }
      }
    }
    return null;
  }, [inCheck, chess, board]);

  const handleSquareClick = useCallback(
    (square: string) => {
      if (disabled) return;

      if (selectedSquare) {
        if (selectedSquare === square) {
          setSelectedSquare(null);
          setLegalMoves([]);
          return;
        }

        if (legalMoves.includes(square)) {
          // Check for promotion
          const piece = chess.get(selectedSquare as Square);
          if (
            piece &&
            piece.type === "p" &&
            ((piece.color === "w" && square[1] === "8") ||
              (piece.color === "b" && square[1] === "1"))
          ) {
            setShowPromotion({ from: selectedSquare, to: square });
            return;
          }

          onMove(selectedSquare, square);
          setSelectedSquare(null);
          setLegalMoves([]);
          return;
        }

        // Select new piece
        const piece = chess.get(square as Square);
        if (piece && piece.color === chess.turn()) {
          setSelectedSquare(square);
          if (showLegalMoves) {
            const moves = chess.moves({ square: square as Square, verbose: true });
            setLegalMoves(moves.map((m) => m.to));
          }
          return;
        }

        setSelectedSquare(null);
        setLegalMoves([]);
        return;
      }

      const piece = chess.get(square as Square);
      if (piece && piece.color === chess.turn()) {
        setSelectedSquare(square);
        if (showLegalMoves) {
          const moves = chess.moves({ square: square as Square, verbose: true });
          setLegalMoves(moves.map((m) => m.to));
        }
      }
    },
    [chess, disabled, legalMoves, onMove, selectedSquare, showLegalMoves]
  );

  const handlePromotion = (piece: string) => {
    if (showPromotion) {
      onMove(showPromotion.from, showPromotion.to, piece);
      setShowPromotion(null);
      setSelectedSquare(null);
      setLegalMoves([]);
    }
  };

  const getSquareColor = (r: number, c: number) => {
    return (r + c) % 2 === 0 ? theme.light : theme.dark;
  };

  return (
    <div className="relative select-none">
      <div
        className="grid grid-cols-8 border-2 border-gray-800 rounded-lg overflow-hidden shadow-2xl"
        style={{ aspectRatio: "1/1" }}
      >
        {ranks.map((rank, ri) =>
          files.map((file, fi) => {
            const square = file + rank;
            const r = RANKS.indexOf(rank);
            const c = FILES.indexOf(file);
            const piece = board[r]?.[c];
            const isSelected = selectedSquare === square;
            const isLegal = legalMoves.includes(square);
            const isLastMove = lastMove && (lastMove.from === square || lastMove.to === square);
            const isHighlighted = highlightSquares.includes(square);
            const isKingInCheck = kingSquare === square;
            const hasPiece = !!piece;

            return (
              <div
                key={square}
                className="relative flex items-center justify-center cursor-pointer transition-all"
                style={{
                  backgroundColor: isKingInCheck
                    ? "#FF4444"
                    : isSelected
                    ? "#FFFF44AA"
                    : isLastMove
                    ? `${getSquareColor(ri, fi)}DD`
                    : isHighlighted
                    ? "#FF884488"
                    : getSquareColor(ri, fi),
                  boxShadow: isLastMove ? "inset 0 0 10px rgba(255,255,0,0.4)" : undefined,
                }}
                onClick={() => handleSquareClick(square)}
              >
                {/* Coordinate labels */}
                {showCoordinates && fi === 0 && (
                  <span
                    className="absolute top-0.5 left-0.5 text-[9px] sm:text-[10px] font-bold leading-none"
                    style={{ color: (ri + fi) % 2 === 0 ? theme.dark : theme.light }}
                  >
                    {rank}
                  </span>
                )}
                {showCoordinates && ri === 7 && (
                  <span
                    className="absolute bottom-0.5 right-1 text-[9px] sm:text-[10px] font-bold leading-none"
                    style={{ color: (ri + fi) % 2 === 0 ? theme.dark : theme.light }}
                  >
                    {file}
                  </span>
                )}

                {/* Legal move indicators */}
                {isLegal && !hasPiece && (
                  <div className="absolute w-[28%] h-[28%] rounded-full bg-black/20" />
                )}
                {isLegal && hasPiece && (
                  <div className="absolute inset-0 border-[3px] rounded-full border-black/25 m-[4%]" />
                )}

                {/* Piece */}
                {piece && (
                  <span
                    className="text-[min(7vw,48px)] sm:text-[min(5.5vw,56px)] leading-none drop-shadow-md hover:scale-110 transition-transform"
                    style={{
                      filter: piece.color === "b" ? "drop-shadow(1px 1px 1px rgba(255,255,255,0.3))" : "drop-shadow(1px 1px 2px rgba(0,0,0,0.4))",
                    }}
                  >
                    {PIECE_UNICODE[piece.color + piece.type]}
                  </span>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Promotion dialog */}
      {showPromotion && (
        <div className="absolute inset-0 bg-black/60 flex items-center justify-center z-50 rounded-lg">
          <div className="bg-gray-900 rounded-xl p-4 border border-amber-500/50">
            <p className="text-center text-amber-400 font-semibold mb-3">Choose Promotion</p>
            <div className="flex gap-2">
              {["q", "r", "b", "n"].map((p) => {
                const color = chess.turn();
                return (
                  <button
                    key={p}
                    onClick={() => handlePromotion(p)}
                    className="w-14 h-14 flex items-center justify-center text-4xl bg-gray-800 hover:bg-amber-500/30 rounded-lg border border-gray-600 hover:border-amber-400 transition-all"
                  >
                    {PIECE_UNICODE[color + p]}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
