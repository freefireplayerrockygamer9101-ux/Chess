"use client";
import React, { useState, useCallback, useEffect, useRef } from "react";
import { Chess } from "chess.js";
import ChessBoard from "./ChessBoard";
import GameClock from "./GameClock";
import MoveHistory from "./MoveHistory";
import { useAppStore } from "@/lib/store";
import { getOpeningName } from "@/lib/chess-engine";
import {
  RotateCcw,
  Flag,
  SkipBack,
  SkipForward,
  ChevronLeft,
  ChevronRight,
  Volume2,
  VolumeX,
  Handshake,
  Undo2,
  ArrowLeft,
} from "lucide-react";

type GameMode = "ai" | "local" | "online";
type Difficulty = "beginner" | "intermediate" | "advanced" | "master";

interface PlayGameProps {
  mode: GameMode;
  timeControl?: string;
  difficulty?: Difficulty;
  playerColor?: "w" | "b";
  onBack: () => void;
}

export default function PlayGame({
  mode,
  timeControl = "10+0",
  difficulty = "intermediate",
  playerColor = "w",
  onBack,
}: PlayGameProps) {
  const [chess] = useState(() => new Chess());
  const [fen, setFen] = useState(chess.fen());
  const [moves, setMoves] = useState<string[]>([]);
  const [moveIndex, setMoveIndex] = useState(-1);
  const [gameStatus, setGameStatus] = useState<"playing" | "checkmate" | "draw" | "stalemate" | "resigned" | "timeout">("playing");
  const [result, setResult] = useState<string | null>(null);
  const [lastMove, setLastMove] = useState<{ from: string; to: string } | null>(null);
  const [capturedWhite, setCapturedWhite] = useState<string[]>([]);
  const [capturedBlack, setCapturedBlack] = useState<string[]>([]);
  const [showResignConfirm, setShowResignConfirm] = useState(false);
  const [showDrawOffer, setShowDrawOffer] = useState(false);
  const [thinking, setThinking] = useState(false);

  const { soundEnabled, toggleSound } = useAppStore();

  // Timer
  const tc = timeControl.split("+");
  const baseTime = parseInt(tc[0]) * 60;
  const increment = parseInt(tc[1] || "0");
  const [whiteTime, setWhiteTime] = useState(baseTime);
  const [blackTime, setBlackTime] = useState(baseTime);
  const timerRef = useRef<ReturnType<typeof setInterval>>(null);

  // Start clock
  useEffect(() => {
    if (gameStatus !== "playing") {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    timerRef.current = setInterval(() => {
      const turn = chess.turn();
      if (turn === "w") {
        setWhiteTime((t) => {
          if (t <= 0) {
            setGameStatus("timeout");
            setResult("0-1");
            return 0;
          }
          return t - 1;
        });
      } else {
        setBlackTime((t) => {
          if (t <= 0) {
            setGameStatus("timeout");
            setResult("1-0");
            return 0;
          }
          return t - 1;
        });
      }
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [gameStatus, chess]);

  const playSound = useCallback((type: "move" | "capture" | "check" | "castle" | "end") => {
    if (!soundEnabled) return;
    // Web Audio API for sounds
    try {
      const ctx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      const freqs: Record<string, number> = { move: 600, capture: 400, check: 800, castle: 500, end: 300 };
      osc.frequency.value = freqs[type] || 600;
      osc.type = type === "capture" ? "sawtooth" : "sine";
      gain.gain.value = 0.08;
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
      osc.start();
      osc.stop(ctx.currentTime + 0.15);
    } catch {}
  }, [soundEnabled]);

  const checkGameEnd = useCallback((g: Chess) => {
    if (g.isCheckmate()) {
      setGameStatus("checkmate");
      setResult(g.turn() === "w" ? "0-1" : "1-0");
      playSound("end");
      return true;
    }
    if (g.isStalemate()) {
      setGameStatus("stalemate");
      setResult("1/2-1/2");
      playSound("end");
      return true;
    }
    if (g.isDraw()) {
      setGameStatus("draw");
      setResult("1/2-1/2");
      playSound("end");
      return true;
    }
    return false;
  }, [playSound]);

  const makeAIMove = useCallback(async () => {
    if (chess.isGameOver() || gameStatus !== "playing") return;
    setThinking(true);

    try {
      const res = await fetch("/api/ai-move", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fen: chess.fen(), difficulty }),
      });
      const data = await res.json();

      if (data.move && !chess.isGameOver()) {
        const result = chess.move(data.move);
        if (result) {
          if (result.captured) {
            if (result.color === "w") {
              setCapturedBlack((p) => [...p, result.captured!]);
            } else {
              setCapturedWhite((p) => [...p, result.captured!]);
            }
          }

          setFen(chess.fen());
          setMoves((m) => [...m, result.san]);
          setMoveIndex((i) => i + 1);
          setLastMove({ from: result.from, to: result.to });

          // Add increment
          if (increment > 0) {
            if (result.color === "w") setWhiteTime((t) => t + increment);
            else setBlackTime((t) => t + increment);
          }

          if (chess.isCheck()) playSound("check");
          else if (result.captured) playSound("capture");
          else if (result.san === "O-O" || result.san === "O-O-O") playSound("castle");
          else playSound("move");

          checkGameEnd(chess);
        }
      }
    } catch (e) {
      console.error("AI move failed", e);
    }
    setThinking(false);
  }, [chess, difficulty, gameStatus, increment, playSound, checkGameEnd]);

  const handleMove = useCallback(
    (from: string, to: string, promotion?: string) => {
      if (gameStatus !== "playing") return;
      if (mode === "ai" && chess.turn() !== playerColor) return;

      try {
        const moveResult = chess.move({ from, to, promotion: promotion || undefined });
        if (!moveResult) return;

        if (moveResult.captured) {
          if (moveResult.color === "w") {
            setCapturedBlack((p) => [...p, moveResult.captured!]);
          } else {
            setCapturedWhite((p) => [...p, moveResult.captured!]);
          }
        }

        setFen(chess.fen());
        setMoves((m) => [...m, moveResult.san]);
        setMoveIndex((i) => i + 1);
        setLastMove({ from: moveResult.from, to: moveResult.to });

        // Add increment
        if (increment > 0) {
          if (moveResult.color === "w") setWhiteTime((t) => t + increment);
          else setBlackTime((t) => t + increment);
        }

        if (chess.isCheck()) playSound("check");
        else if (moveResult.captured) playSound("capture");
        else if (moveResult.san === "O-O" || moveResult.san === "O-O-O") playSound("castle");
        else playSound("move");

        if (!checkGameEnd(chess)) {
          if (mode === "ai") {
            setTimeout(() => makeAIMove(), 300);
          }
        }
      } catch {}
    },
    [chess, gameStatus, mode, playerColor, increment, playSound, checkGameEnd, makeAIMove]
  );

  // If AI plays white, make first move
  useEffect(() => {
    if (mode === "ai" && playerColor === "b" && moves.length === 0) {
      setTimeout(() => makeAIMove(), 500);
    }
  }, [mode, playerColor, moves.length, makeAIMove]);

  const handleResign = () => {
    setGameStatus("resigned");
    if (mode === "ai") {
      setResult(playerColor === "w" ? "0-1" : "1-0");
    } else {
      setResult(chess.turn() === "w" ? "0-1" : "1-0");
    }
    playSound("end");
    setShowResignConfirm(false);
  };

  const handleDrawAccept = () => {
    setGameStatus("draw");
    setResult("1/2-1/2");
    playSound("end");
    setShowDrawOffer(false);
  };

  const handleUndo = () => {
    if (moves.length === 0) return;
    chess.undo();
    if (mode === "ai" && moves.length > 1) chess.undo();
    setFen(chess.fen());
    setMoves(chess.history());
    setMoveIndex(chess.history().length - 1);
    setLastMove(null);
  };

  const handleNewGame = () => {
    chess.reset();
    setFen(chess.fen());
    setMoves([]);
    setMoveIndex(-1);
    setGameStatus("playing");
    setResult(null);
    setLastMove(null);
    setCapturedWhite([]);
    setCapturedBlack([]);
    setWhiteTime(baseTime);
    setBlackTime(baseTime);
    setShowResignConfirm(false);
    setShowDrawOffer(false);

    if (mode === "ai" && playerColor === "b") {
      setTimeout(() => makeAIMove(), 500);
    }
  };

  const opening = getOpeningName(moves.join(" "));

  const CAPTURED_PIECES: Record<string, string> = {
    p: "♟", n: "♞", b: "♝", r: "♜", q: "♛",
  };

  const flipped = mode === "ai" && playerColor === "b";

  const statusText = () => {
    switch (gameStatus) {
      case "checkmate": return `Checkmate! ${result === "1-0" ? "White" : "Black"} wins!`;
      case "stalemate": return "Stalemate! Game drawn.";
      case "draw": return "Game drawn!";
      case "resigned": return `${result === "1-0" ? "Black" : "White"} resigned. ${result === "1-0" ? "White" : "Black"} wins!`;
      case "timeout": return `Time out! ${result === "1-0" ? "White" : "Black"} wins!`;
      default:
        if (chess.isCheck()) return `${chess.turn() === "w" ? "White" : "Black"} is in check!`;
        return `${chess.turn() === "w" ? "White" : "Black"} to move`;
    }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-4 items-start max-w-6xl mx-auto">
      {/* Left Panel - Board */}
      <div className="w-full lg:w-auto flex-shrink-0">
        <div className="flex items-center justify-between mb-3">
          <button onClick={onBack} className="flex items-center gap-1 text-gray-400 hover:text-white text-sm transition-colors">
            <ArrowLeft size={16} /> Back
          </button>
          <div className="flex items-center gap-2">
            {mode === "ai" && (
              <span className="text-xs bg-purple-500/20 text-purple-300 px-2 py-1 rounded-full border border-purple-500/30">
                AI ({difficulty})
              </span>
            )}
            {mode === "local" && (
              <span className="text-xs bg-green-500/20 text-green-300 px-2 py-1 rounded-full border border-green-500/30">
                Local 2P
              </span>
            )}
            <span className="text-xs bg-gray-700 text-gray-300 px-2 py-1 rounded-full">
              {timeControl}
            </span>
          </div>
        </div>

        {/* Top player info & clock */}
        <div className="flex items-center justify-between mb-2 bg-gray-800/50 rounded-lg px-3 py-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center text-lg">
              {flipped ? "♔" : "♚"}
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-200">
                {flipped ? (mode === "ai" ? "You" : "White") : (mode === "ai" ? "AI" : "Black")}
              </p>
              <div className="flex gap-0.5 text-xs">
                {(flipped ? capturedBlack : capturedWhite).map((p, i) => (
                  <span key={i} className="opacity-70">{CAPTURED_PIECES[p] || p}</span>
                ))}
              </div>
            </div>
          </div>
          <GameClock
            time={flipped ? whiteTime : blackTime}
            active={gameStatus === "playing" && (flipped ? chess.turn() === "w" : chess.turn() === "b")}
            color={flipped ? "white" : "black"}
          />
        </div>

        {/* Board */}
        <div className="w-full max-w-[min(85vw,480px)]">
          <ChessBoard
            chess={chess}
            onMove={handleMove}
            flipped={flipped}
            disabled={gameStatus !== "playing" || (mode === "ai" && chess.turn() !== playerColor)}
            lastMove={lastMove}
            inCheck={chess.isCheck()}
          />
        </div>

        {/* Bottom player info & clock */}
        <div className="flex items-center justify-between mt-2 bg-gray-800/50 rounded-lg px-3 py-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center text-lg">
              {flipped ? "♚" : "♔"}
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-200">
                {flipped ? (mode === "ai" ? "AI" : "Black") : (mode === "ai" ? "You" : "White")}
              </p>
              <div className="flex gap-0.5 text-xs">
                {(flipped ? capturedWhite : capturedBlack).map((p, i) => (
                  <span key={i} className="opacity-70">{CAPTURED_PIECES[p] || p}</span>
                ))}
              </div>
            </div>
          </div>
          <GameClock
            time={flipped ? blackTime : whiteTime}
            active={gameStatus === "playing" && (flipped ? chess.turn() === "b" : chess.turn() === "w")}
            color={flipped ? "black" : "white"}
          />
        </div>
      </div>

      {/* Right Panel - Info */}
      <div className="w-full lg:w-80 space-y-3 flex-shrink-0">
        {/* Status */}
        <div className={`p-3 rounded-lg text-center font-semibold text-sm ${
          gameStatus !== "playing" ? "bg-amber-500/20 text-amber-300 border border-amber-500/30" :
          chess.isCheck() ? "bg-red-500/20 text-red-300 border border-red-500/30" :
          "bg-gray-800/80 text-gray-300 border border-gray-700"
        }`}>
          {thinking && <span className="inline-block mr-2 animate-spin">⚙</span>}
          {statusText()}
        </div>

        {/* Opening */}
        {moves.length > 0 && moves.length <= 20 && (
          <div className="bg-gray-800/60 rounded-lg px-3 py-2 text-xs text-gray-400">
            📖 {opening}
          </div>
        )}

        {/* Move history */}
        <MoveHistory moves={moves} currentMoveIndex={moveIndex} onMoveClick={() => {}} />

        {/* Controls */}
        <div className="flex flex-wrap gap-2">
          {gameStatus === "playing" ? (
            <>
              {mode !== "local" && (
                <button onClick={handleUndo} className="flex items-center gap-1 bg-gray-800 hover:bg-gray-700 text-gray-300 px-3 py-2 rounded-lg text-xs transition-colors border border-gray-700">
                  <Undo2 size={14} /> Undo
                </button>
              )}
              <button onClick={() => setShowResignConfirm(true)} className="flex items-center gap-1 bg-red-900/30 hover:bg-red-800/50 text-red-400 px-3 py-2 rounded-lg text-xs transition-colors border border-red-800/30">
                <Flag size={14} /> Resign
              </button>
              {mode === "local" && (
                <button onClick={() => setShowDrawOffer(true)} className="flex items-center gap-1 bg-gray-800 hover:bg-gray-700 text-gray-300 px-3 py-2 rounded-lg text-xs transition-colors border border-gray-700">
                  <Handshake size={14} /> Draw
                </button>
              )}
            </>
          ) : (
            <button onClick={handleNewGame} className="flex items-center gap-1 bg-green-600 hover:bg-green-500 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors">
              <RotateCcw size={14} /> New Game
            </button>
          )}
          <button onClick={toggleSound} className="bg-gray-800 hover:bg-gray-700 text-gray-300 px-3 py-2 rounded-lg transition-colors border border-gray-700">
            {soundEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
          </button>
        </div>

        {/* Navigation */}
        <div className="flex gap-2">
          <button className="flex-1 bg-gray-800 hover:bg-gray-700 text-gray-400 py-2 rounded-lg transition-colors border border-gray-700">
            <SkipBack size={14} className="mx-auto" />
          </button>
          <button className="flex-1 bg-gray-800 hover:bg-gray-700 text-gray-400 py-2 rounded-lg transition-colors border border-gray-700">
            <ChevronLeft size={14} className="mx-auto" />
          </button>
          <button className="flex-1 bg-gray-800 hover:bg-gray-700 text-gray-400 py-2 rounded-lg transition-colors border border-gray-700">
            <ChevronRight size={14} className="mx-auto" />
          </button>
          <button className="flex-1 bg-gray-800 hover:bg-gray-700 text-gray-400 py-2 rounded-lg transition-colors border border-gray-700">
            <SkipForward size={14} className="mx-auto" />
          </button>
        </div>

        {/* Game result card */}
        {gameStatus !== "playing" && (
          <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-4 border border-gray-700">
            <h3 className="text-lg font-bold text-white mb-2">Game Over</h3>
            <div className="text-3xl font-bold text-center text-amber-400 my-3">{result}</div>
            <p className="text-sm text-gray-400 text-center">{statusText()}</p>
            <div className="mt-3 text-xs text-gray-500 text-center">
              {moves.length} moves • {timeControl}
            </div>
          </div>
        )}
      </div>

      {/* Resign confirmation */}
      {showResignConfirm && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-gray-900 rounded-xl p-6 border border-gray-700 max-w-sm mx-4">
            <h3 className="text-lg font-bold text-white mb-2">Resign Game?</h3>
            <p className="text-sm text-gray-400 mb-4">Are you sure you want to resign?</p>
            <div className="flex gap-3">
              <button onClick={() => setShowResignConfirm(false)} className="flex-1 bg-gray-700 hover:bg-gray-600 text-white py-2 rounded-lg transition-colors">
                Cancel
              </button>
              <button onClick={handleResign} className="flex-1 bg-red-600 hover:bg-red-500 text-white py-2 rounded-lg transition-colors font-semibold">
                Resign
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Draw offer */}
      {showDrawOffer && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-gray-900 rounded-xl p-6 border border-gray-700 max-w-sm mx-4">
            <h3 className="text-lg font-bold text-white mb-2">Draw Offer</h3>
            <p className="text-sm text-gray-400 mb-4">Accept the draw offer?</p>
            <div className="flex gap-3">
              <button onClick={() => setShowDrawOffer(false)} className="flex-1 bg-gray-700 hover:bg-gray-600 text-white py-2 rounded-lg transition-colors">
                Decline
              </button>
              <button onClick={handleDrawAccept} className="flex-1 bg-amber-600 hover:bg-amber-500 text-white py-2 rounded-lg transition-colors font-semibold">
                Accept Draw
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
