"use client";
import React, { useState } from "react";
import { useAppStore } from "@/lib/store";
import PlayGame from "@/components/PlayGame";
import PuzzleMode from "@/components/PuzzleMode";
import AuthModal from "@/components/AuthModal";
import Settings from "@/components/Settings";
import Leaderboard from "@/components/Leaderboard";
import Profile from "@/components/Profile";
import AnalysisBoard from "@/components/AnalysisBoard";
import LearnChess from "@/components/LearnChess";
import {
  Swords,
  Bot,
  Users,
  Puzzle,
  Trophy,
  Settings as SettingsIcon,
  User,
  LogIn,
  Zap,
  Timer,
  Clock,
  Hourglass,
  Search,
  BookOpen,
  TrendingUp,
  Star,
  Shield,
  Crown,
  Target,
  Sparkles,
  ChevronRight,
  Globe,
  Award,
  BarChart3,
  Download,
} from "lucide-react";

type Screen =
  | "home"
  | "play-setup"
  | "playing"
  | "puzzles"
  | "leaderboard"
  | "settings"
  | "profile"
  | "analysis"
  | "learn";

type GameMode = "ai" | "local" | "online";
type Difficulty = "beginner" | "intermediate" | "advanced" | "master";

const TIME_CONTROLS = [
  { id: "1+0", label: "1 min", type: "Bullet", icon: <Zap size={14} />, color: "from-red-500 to-orange-500" },
  { id: "2+1", label: "2+1", type: "Bullet", icon: <Zap size={14} />, color: "from-red-500 to-orange-500" },
  { id: "3+0", label: "3 min", type: "Blitz", icon: <Timer size={14} />, color: "from-amber-500 to-yellow-500" },
  { id: "3+2", label: "3+2", type: "Blitz", icon: <Timer size={14} />, color: "from-amber-500 to-yellow-500" },
  { id: "5+0", label: "5 min", type: "Blitz", icon: <Timer size={14} />, color: "from-amber-500 to-yellow-500" },
  { id: "5+3", label: "5+3", type: "Blitz", icon: <Timer size={14} />, color: "from-amber-500 to-yellow-500" },
  { id: "10+0", label: "10 min", type: "Rapid", icon: <Clock size={14} />, color: "from-green-500 to-emerald-500" },
  { id: "10+5", label: "10+5", type: "Rapid", icon: <Clock size={14} />, color: "from-green-500 to-emerald-500" },
  { id: "15+10", label: "15+10", type: "Rapid", icon: <Clock size={14} />, color: "from-green-500 to-emerald-500" },
  { id: "30+0", label: "30 min", type: "Classical", icon: <Hourglass size={14} />, color: "from-blue-500 to-indigo-500" },
  { id: "30+20", label: "30+20", type: "Classical", icon: <Hourglass size={14} />, color: "from-blue-500 to-indigo-500" },
];

const DIFFICULTIES: { id: Difficulty; label: string; elo: string; desc: string; color: string }[] = [
  { id: "beginner", label: "Beginner", elo: "~800", desc: "Perfect for new players", color: "from-green-500 to-green-600" },
  { id: "intermediate", label: "Intermediate", elo: "~1200", desc: "A fair challenge", color: "from-amber-500 to-amber-600" },
  { id: "advanced", label: "Advanced", elo: "~1600", desc: "Strong opponent", color: "from-orange-500 to-red-500" },
  { id: "master", label: "Master", elo: "~2000", desc: "Extremely tough", color: "from-red-500 to-purple-600" },
];

export default function HomePage() {
  const [screen, setScreen] = useState<Screen>("home");
  const [showAuth, setShowAuth] = useState(false);
  const [gameMode, setGameMode] = useState<GameMode>("ai");
  const [selectedTime, setSelectedTime] = useState("10+0");
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty>("intermediate");
  const [playerColor, setPlayerColor] = useState<"w" | "b" | "random">("w");

  const { user, token, logout } = useAppStore();

  const startGame = () => {
    const color = playerColor === "random" ? (Math.random() > 0.5 ? "w" : "b") : playerColor;
    setPlayerColor(color);
    setScreen("playing");
  };

  if (screen === "playing") {
    return (
      <div className="min-h-screen bg-gray-950 p-4">
        <PlayGame
          mode={gameMode}
          timeControl={selectedTime}
          difficulty={selectedDifficulty}
          playerColor={playerColor as "w" | "b"}
          onBack={() => setScreen("home")}
        />
      </div>
    );
  }

  if (screen === "puzzles") {
    return (
      <div className="min-h-screen bg-gray-950 p-4">
        <PuzzleMode onBack={() => setScreen("home")} />
      </div>
    );
  }

  if (screen === "leaderboard") {
    return (
      <div className="min-h-screen bg-gray-950 p-4">
        <Leaderboard onBack={() => setScreen("home")} />
      </div>
    );
  }

  if (screen === "settings") {
    return (
      <div className="min-h-screen bg-gray-950 p-4">
        <Settings onBack={() => setScreen("home")} />
      </div>
    );
  }

  if (screen === "profile") {
    return (
      <div className="min-h-screen bg-gray-950 p-4">
        <Profile onBack={() => setScreen("home")} />
      </div>
    );
  }

  if (screen === "analysis") {
    return (
      <div className="min-h-screen bg-gray-950 p-4">
        <AnalysisBoard onBack={() => setScreen("home")} />
      </div>
    );
  }

  if (screen === "learn") {
    return (
      <div className="min-h-screen bg-gray-950 p-4">
        <LearnChess onBack={() => setScreen("home")} />
      </div>
    );
  }

  if (screen === "play-setup") {
    return (
      <div className="min-h-screen bg-gray-950 p-4">
        <div className="max-w-3xl mx-auto">
          <button onClick={() => setScreen("home")} className="flex items-center gap-1 text-gray-400 hover:text-white text-sm transition-colors mb-6">
            ← Back
          </button>

          <h1 className="text-2xl font-bold text-white mb-6">
            {gameMode === "ai" ? "🤖 Play vs Computer" : gameMode === "local" ? "👥 Local Multiplayer" : "🌐 Play Online"}
          </h1>

          {/* Time Control */}
          <div className="mb-6">
            <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">Time Control</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {TIME_CONTROLS.map((tc) => (
                <button
                  key={tc.id}
                  onClick={() => setSelectedTime(tc.id)}
                  className={`relative overflow-hidden rounded-xl p-3 border transition-all ${
                    selectedTime === tc.id
                      ? "border-amber-400 bg-amber-500/10 shadow-lg shadow-amber-500/10"
                      : "border-gray-700 bg-gray-800/60 hover:border-gray-600"
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <div className={`w-6 h-6 rounded-md bg-gradient-to-br ${tc.color} flex items-center justify-center text-white`}>
                      {tc.icon}
                    </div>
                    <span className="text-sm font-bold text-white">{tc.label}</span>
                  </div>
                  <span className="text-[10px] text-gray-500">{tc.type}</span>
                  {selectedTime === tc.id && (
                    <div className="absolute top-1 right-1 w-2 h-2 bg-amber-400 rounded-full" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* AI Difficulty */}
          {gameMode === "ai" && (
            <div className="mb-6">
              <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">Difficulty</h2>
              <div className="grid grid-cols-2 gap-2">
                {DIFFICULTIES.map((d) => (
                  <button
                    key={d.id}
                    onClick={() => setSelectedDifficulty(d.id)}
                    className={`rounded-xl p-4 border transition-all text-left ${
                      selectedDifficulty === d.id
                        ? "border-amber-400 bg-amber-500/10"
                        : "border-gray-700 bg-gray-800/60 hover:border-gray-600"
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${d.color} flex items-center justify-center text-white text-xs font-bold`}>
                        {d.elo}
                      </div>
                      <span className="text-sm font-bold text-white">{d.label}</span>
                    </div>
                    <p className="text-[11px] text-gray-500">{d.desc}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Color Choice */}
          <div className="mb-6">
            <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">Play As</h2>
            <div className="flex gap-2">
              {[
                { id: "w" as const, label: "White", icon: "♔" },
                { id: "random" as const, label: "Random", icon: "🎲" },
                { id: "b" as const, label: "Black", icon: "♚" },
              ].map((c) => (
                <button
                  key={c.id}
                  onClick={() => setPlayerColor(c.id)}
                  className={`flex-1 py-3 rounded-xl border text-center transition-all ${
                    playerColor === c.id
                      ? "border-amber-400 bg-amber-500/10"
                      : "border-gray-700 bg-gray-800/60 hover:border-gray-600"
                  }`}
                >
                  <div className="text-2xl mb-1">{c.icon}</div>
                  <div className="text-xs text-gray-300">{c.label}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Start Button */}
          <button
            onClick={startGame}
            className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-bold py-4 rounded-xl text-lg transition-all animate-pulse-glow"
          >
            ⚔️ Start Game
          </button>
        </div>
      </div>
    );
  }

  // HOME SCREEN
  return (
    <div className="min-h-screen bg-gray-950 overflow-hidden">
      {showAuth && <AuthModal onClose={() => setShowAuth(false)} />}

      {/* Header */}
      <header className="relative z-10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-amber-600 rounded-xl flex items-center justify-center text-xl shadow-lg shadow-amber-500/20">
              ♔
            </div>
            <div>
              <h1 className="text-lg font-bold text-white tracking-tight">GrandMaster</h1>
              <p className="text-[10px] text-amber-400/70 -mt-0.5">CHESS</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {user ? (
              <button
                onClick={() => setScreen("profile")}
                className="flex items-center gap-2 bg-gray-800/80 hover:bg-gray-700 px-3 py-2 rounded-xl transition-colors border border-gray-700"
              >
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center text-xs font-bold text-white">
                  {(user.displayName || user.username).charAt(0).toUpperCase()}
                </div>
                <div className="text-left hidden sm:block">
                  <p className="text-xs font-semibold text-white leading-tight">{user.displayName || user.username}</p>
                  <p className="text-[10px] text-amber-400">⭐ {user.rating}</p>
                </div>
              </button>
            ) : (
              <button
                onClick={() => setShowAuth(true)}
                className="flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-black px-4 py-2 rounded-xl font-semibold text-sm transition-colors"
              >
                <LogIn size={16} /> Sign In
              </button>
            )}
            <button
              onClick={() => setScreen("settings")}
              className="w-9 h-9 flex items-center justify-center bg-gray-800/80 hover:bg-gray-700 rounded-xl transition-colors border border-gray-700"
            >
              <SettingsIcon size={16} className="text-gray-400" />
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative px-4 pt-6 pb-12">
        {/* Background effects */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 text-6xl opacity-5 animate-float">♔</div>
          <div className="absolute top-40 right-20 text-5xl opacity-5 animate-float" style={{ animationDelay: "2s" }}>♛</div>
          <div className="absolute bottom-20 left-1/3 text-4xl opacity-5 animate-float" style={{ animationDelay: "4s" }}>♞</div>
          <div className="absolute top-10 right-1/3 text-3xl opacity-5 animate-float" style={{ animationDelay: "1s" }}>♜</div>
          <div className="absolute w-96 h-96 bg-amber-500/5 rounded-full blur-3xl -top-48 -right-48" />
          <div className="absolute w-96 h-96 bg-purple-500/5 rounded-full blur-3xl -bottom-48 -left-48" />
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          {/* Quick Play Buttons */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
            <button
              onClick={() => { setGameMode("ai"); setScreen("play-setup"); }}
              className="group relative overflow-hidden bg-gradient-to-br from-purple-900/40 to-purple-800/20 hover:from-purple-800/50 hover:to-purple-700/30 rounded-2xl p-5 border border-purple-500/20 hover:border-purple-400/40 transition-all"
            >
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  <Bot size={22} className="text-white" />
                </div>
                <h3 className="text-base font-bold text-white mb-0.5">Play AI</h3>
                <p className="text-[11px] text-gray-400">Challenge the computer</p>
              </div>
              <div className="absolute -bottom-4 -right-4 text-6xl opacity-10 text-purple-400">🤖</div>
            </button>

            <button
              onClick={() => { setGameMode("local"); setScreen("play-setup"); }}
              className="group relative overflow-hidden bg-gradient-to-br from-green-900/40 to-green-800/20 hover:from-green-800/50 hover:to-green-700/30 rounded-2xl p-5 border border-green-500/20 hover:border-green-400/40 transition-all"
            >
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-green-700 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  <Users size={22} className="text-white" />
                </div>
                <h3 className="text-base font-bold text-white mb-0.5">Local Play</h3>
                <p className="text-[11px] text-gray-400">Play on same device</p>
              </div>
              <div className="absolute -bottom-4 -right-4 text-6xl opacity-10 text-green-400">👥</div>
            </button>

            <button
              onClick={() => { if (!user) { setShowAuth(true); } else { setGameMode("online"); setScreen("play-setup"); }}}
              className="group relative overflow-hidden bg-gradient-to-br from-blue-900/40 to-blue-800/20 hover:from-blue-800/50 hover:to-blue-700/30 rounded-2xl p-5 border border-blue-500/20 hover:border-blue-400/40 transition-all"
            >
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  <Globe size={22} className="text-white" />
                </div>
                <h3 className="text-base font-bold text-white mb-0.5">Online</h3>
                <p className="text-[11px] text-gray-400">Play real opponents</p>
              </div>
              <div className="absolute -bottom-4 -right-4 text-6xl opacity-10 text-blue-400">🌐</div>
            </button>

            <button
              onClick={() => setScreen("puzzles")}
              className="group relative overflow-hidden bg-gradient-to-br from-amber-900/40 to-amber-800/20 hover:from-amber-800/50 hover:to-amber-700/30 rounded-2xl p-5 border border-amber-500/20 hover:border-amber-400/40 transition-all"
            >
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  <Puzzle size={22} className="text-white" />
                </div>
                <h3 className="text-base font-bold text-white mb-0.5">Puzzles</h3>
                <p className="text-[11px] text-gray-400">Solve & improve</p>
              </div>
              <div className="absolute -bottom-4 -right-4 text-6xl opacity-10 text-amber-400">🧩</div>
            </button>
          </div>

          {/* Quick Play Bar */}
          <div className="bg-gradient-to-r from-amber-600 to-amber-700 rounded-2xl p-4 mb-8 flex items-center justify-between shadow-xl shadow-amber-500/10">
            <div className="flex items-center gap-3">
              <Sparkles size={20} className="text-amber-100" />
              <div>
                <h3 className="text-sm font-bold text-white">Quick Play</h3>
                <p className="text-[11px] text-amber-100/70">Jump straight into a game</p>
              </div>
            </div>
            <button
              onClick={() => { setGameMode("ai"); setSelectedTime("5+0"); setSelectedDifficulty("intermediate"); startGame(); }}
              className="bg-black/20 hover:bg-black/30 text-white px-5 py-2.5 rounded-xl font-semibold text-sm transition-colors flex items-center gap-2"
            >
              Play Now <ChevronRight size={16} />
            </button>
          </div>

          {/* Feature Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8">
            <button
              onClick={() => setScreen("analysis")}
              className="bg-gray-800/40 hover:bg-gray-800/60 rounded-xl p-4 border border-gray-700/50 hover:border-gray-600 transition-all text-left group"
            >
              <Search size={18} className="text-blue-400 mb-2 group-hover:scale-110 transition-transform" />
              <h3 className="text-sm font-semibold text-white">Analysis Board</h3>
              <p className="text-[10px] text-gray-500 mt-0.5">Analyze positions & games</p>
            </button>

            <button
              onClick={() => setScreen("leaderboard")}
              className="bg-gray-800/40 hover:bg-gray-800/60 rounded-xl p-4 border border-gray-700/50 hover:border-gray-600 transition-all text-left group"
            >
              <Trophy size={18} className="text-amber-400 mb-2 group-hover:scale-110 transition-transform" />
              <h3 className="text-sm font-semibold text-white">Leaderboard</h3>
              <p className="text-[10px] text-gray-500 mt-0.5">Global rankings</p>
            </button>

            <button
              onClick={() => setScreen("learn")}
              className="bg-gray-800/40 hover:bg-gray-800/60 rounded-xl p-4 border border-gray-700/50 hover:border-gray-600 transition-all text-left group"
            >
              <BookOpen size={18} className="text-green-400 mb-2 group-hover:scale-110 transition-transform" />
              <h3 className="text-sm font-semibold text-white">Learn Chess</h3>
              <p className="text-[10px] text-gray-500 mt-0.5">Openings & strategies</p>
            </button>

            <button
              onClick={() => user ? setScreen("profile") : setShowAuth(true)}
              className="bg-gray-800/40 hover:bg-gray-800/60 rounded-xl p-4 border border-gray-700/50 hover:border-gray-600 transition-all text-left group"
            >
              <BarChart3 size={18} className="text-purple-400 mb-2 group-hover:scale-110 transition-transform" />
              <h3 className="text-sm font-semibold text-white">Statistics</h3>
              <p className="text-[10px] text-gray-500 mt-0.5">Track your progress</p>
            </button>

            <button
              onClick={() => setScreen("settings")}
              className="bg-gray-800/40 hover:bg-gray-800/60 rounded-xl p-4 border border-gray-700/50 hover:border-gray-600 transition-all text-left group"
            >
              <SettingsIcon size={18} className="text-gray-400 mb-2 group-hover:scale-110 transition-transform" />
              <h3 className="text-sm font-semibold text-white">Settings</h3>
              <p className="text-[10px] text-gray-500 mt-0.5">Customize your experience</p>
            </button>

            <a
              href="/api/download"
              className="bg-gray-800/40 hover:bg-gray-800/60 rounded-xl p-4 border border-gray-700/50 hover:border-gray-600 transition-all text-left group"
            >
              <Download size={18} className="text-cyan-400 mb-2 group-hover:scale-110 transition-transform" />
              <h3 className="text-sm font-semibold text-white">Export Data</h3>
              <p className="text-[10px] text-gray-500 mt-0.5">Download your data</p>
            </a>
          </div>

          {/* User Stats Card (if logged in) */}
          {user && (
            <div className="bg-gradient-to-br from-gray-800/60 to-gray-900/60 rounded-2xl p-5 border border-gray-700/50 mb-8">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Your Stats</h2>
                <button onClick={() => setScreen("profile")} className="text-xs text-amber-400 hover:text-amber-300 flex items-center gap-1">
                  View Profile <ChevronRight size={12} />
                </button>
              </div>
              <div className="grid grid-cols-4 gap-3">
                <div className="text-center">
                  <div className="text-xl font-bold text-amber-400">{user.rating}</div>
                  <div className="text-[10px] text-gray-500">Rating</div>
                </div>
                <div className="text-center">
                  <div className="text-xl font-bold text-green-400">{user.gamesWon || 0}</div>
                  <div className="text-[10px] text-gray-500">Wins</div>
                </div>
                <div className="text-center">
                  <div className="text-xl font-bold text-blue-400">{user.gamesPlayed || 0}</div>
                  <div className="text-[10px] text-gray-500">Games</div>
                </div>
                <div className="text-center">
                  <div className="text-xl font-bold text-purple-400">{user.puzzlesSolved || 0}</div>
                  <div className="text-[10px] text-gray-500">Puzzles</div>
                </div>
              </div>
            </div>
          )}

          {/* Daily Tip */}
          <div className="bg-gray-800/30 rounded-2xl p-5 border border-gray-700/30 mb-8">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500/20 to-amber-600/20 flex items-center justify-center flex-shrink-0">
                <Star size={18} className="text-amber-400" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white mb-1">💡 Chess Tip of the Day</h3>
                <p className="text-xs text-gray-400 leading-relaxed">
                  &ldquo;Control the center of the board. The squares e4, d4, e5, and d5 are the most important
                  squares on the board. Placing your pawns and pieces in the center gives them maximum
                  mobility and influence.&rdquo;
                </p>
              </div>
            </div>
          </div>

          {/* Features Showcase */}
          <div className="mb-8">
            <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">Features</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { icon: <Shield size={16} />, title: "Smart AI Engine", desc: "4 difficulty levels from 800 to 2000+ ELO with alpha-beta pruning", color: "text-purple-400" },
                { icon: <Target size={16} />, title: "Tactical Puzzles", desc: "Train with curated puzzles across all difficulty levels", color: "text-amber-400" },
                { icon: <Crown size={16} />, title: "Comprehensive Clocks", desc: "Bullet, Blitz, Rapid & Classical with Fischer increment", color: "text-green-400" },
                { icon: <Award size={16} />, title: "ELO Rating System", desc: "Track your improvement with professional rating calculations", color: "text-blue-400" },
                { icon: <TrendingUp size={16} />, title: "Game Analysis", desc: "Import FEN/PGN and analyze positions freely", color: "text-red-400" },
                { icon: <Globe size={16} />, title: "Full Account System", desc: "Register, login, link Google & Facebook accounts", color: "text-cyan-400" },
              ].map((f, i) => (
                <div key={i} className="flex items-start gap-3 bg-gray-800/20 rounded-xl p-3 border border-gray-800/50">
                  <div className={`mt-0.5 ${f.color}`}>{f.icon}</div>
                  <div>
                    <h3 className="text-xs font-semibold text-gray-200">{f.title}</h3>
                    <p className="text-[10px] text-gray-500 mt-0.5">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 bg-gray-900/95 glass border-t border-gray-800 z-50">
        <div className="max-w-lg mx-auto flex items-center justify-around py-2 px-2">
          {[
            { icon: <Swords size={20} />, label: "Play", action: () => { setGameMode("ai"); setScreen("play-setup"); } },
            { icon: <Puzzle size={20} />, label: "Puzzles", action: () => setScreen("puzzles") },
            { icon: <Search size={20} />, label: "Analysis", action: () => setScreen("analysis") },
            { icon: <Trophy size={20} />, label: "Rankings", action: () => setScreen("leaderboard") },
            { icon: <User size={20} />, label: "Profile", action: () => user ? setScreen("profile") : setShowAuth(true) },
          ].map((item) => (
            <button
              key={item.label}
              onClick={item.action}
              className="flex flex-col items-center gap-0.5 px-3 py-1 text-gray-400 hover:text-amber-400 transition-colors"
            >
              {item.icon}
              <span className="text-[9px] font-medium">{item.label}</span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}
