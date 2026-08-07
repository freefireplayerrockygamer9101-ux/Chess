"use client";
import React, { useState, useEffect } from "react";
import { ArrowLeft, Trophy, Medal, Crown, TrendingUp } from "lucide-react";

interface LeaderboardProps {
  onBack: () => void;
}

interface PlayerEntry {
  id: string;
  username: string;
  displayName: string | null;
  rating: number;
  gamesPlayed: number;
  gamesWon: number;
  country: string | null;
  avatar: string | null;
}

const CATEGORIES = [
  { id: "rating", label: "Overall" },
  { id: "bullet", label: "Bullet" },
  { id: "blitz", label: "Blitz" },
  { id: "rapid", label: "Rapid" },
  { id: "classical", label: "Classical" },
  { id: "puzzle", label: "Puzzle" },
];

export default function Leaderboard({ onBack }: LeaderboardProps) {
  const [category, setCategory] = useState("rating");
  const [players, setPlayers] = useState<PlayerEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(`/api/leaderboard?category=${category}`)
      .then((r) => r.json())
      .then((data) => {
        setPlayers(data.leaderboard || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [category]);

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Crown size={16} className="text-amber-400" />;
    if (rank === 2) return <Medal size={16} className="text-gray-300" />;
    if (rank === 3) return <Medal size={16} className="text-amber-600" />;
    return <span className="text-xs text-gray-500 w-4 text-center">{rank}</span>;
  };

  return (
    <div className="max-w-3xl mx-auto">
      <button onClick={onBack} className="flex items-center gap-1 text-gray-400 hover:text-white text-sm transition-colors mb-6">
        <ArrowLeft size={16} /> Back
      </button>

      <div className="flex items-center gap-3 mb-6">
        <Trophy size={24} className="text-amber-400" />
        <h1 className="text-2xl font-bold text-white">Leaderboard</h1>
      </div>

      {/* Category tabs */}
      <div className="flex gap-1 mb-6 bg-gray-800/60 p-1 rounded-xl overflow-x-auto">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setCategory(cat.id)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
              category === cat.id
                ? "bg-amber-500 text-black"
                : "text-gray-400 hover:text-white hover:bg-gray-700"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="bg-gray-800/60 rounded-xl border border-gray-700 overflow-hidden">
        <div className="grid grid-cols-[40px_1fr_80px_80px_60px] gap-2 px-4 py-3 text-xs text-gray-500 uppercase tracking-wider border-b border-gray-700">
          <span>#</span>
          <span>Player</span>
          <span className="text-right">Rating</span>
          <span className="text-right">W/L</span>
          <span className="text-right">Games</span>
        </div>

        {loading ? (
          <div className="p-8 text-center text-gray-500">
            <div className="animate-spin text-2xl mb-2">♔</div>
            Loading...
          </div>
        ) : players.length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            <Trophy size={32} className="mx-auto mb-2 opacity-30" />
            <p>No players yet. Be the first!</p>
          </div>
        ) : (
          players.map((player, idx) => (
            <div
              key={player.id}
              className={`grid grid-cols-[40px_1fr_80px_80px_60px] gap-2 px-4 py-3 items-center transition-colors hover:bg-gray-700/30 ${
                idx < 3 ? "bg-amber-500/5" : ""
              } ${idx < players.length - 1 ? "border-b border-gray-700/50" : ""}`}
            >
              <div className="flex items-center justify-center">
                {getRankIcon(idx + 1)}
              </div>
              <div className="flex items-center gap-2 min-w-0">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gray-600 to-gray-700 flex items-center justify-center text-xs font-bold text-gray-300 flex-shrink-0">
                  {(player.displayName || player.username).charAt(0).toUpperCase()}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-gray-200 truncate">{player.displayName || player.username}</p>
                  <p className="text-[10px] text-gray-500">@{player.username}</p>
                </div>
              </div>
              <div className="text-right">
                <span className="text-sm font-bold text-amber-400">{player.rating}</span>
              </div>
              <div className="text-right text-xs text-gray-400">
                <span className="text-green-400">{player.gamesWon}</span>
                {" / "}
                <span className="text-red-400">{player.gamesPlayed - player.gamesWon}</span>
              </div>
              <div className="text-right text-xs text-gray-500">
                {player.gamesPlayed}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
