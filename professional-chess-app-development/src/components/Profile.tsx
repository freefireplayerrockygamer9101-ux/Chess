"use client";
import React, { useEffect, useState } from "react";
import { useAppStore } from "@/lib/store";
import { ArrowLeft, Trophy, Target, Swords, TrendingUp, Award, Puzzle, Zap, Timer, Clock } from "lucide-react";

interface ProfileProps {
  onBack: () => void;
}

export default function Profile({ onBack }: ProfileProps) {
  const { user, token, updateUser } = useAppStore();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!token) return;
    setLoading(true);
    fetch("/api/auth/profile", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((r) => r.json())
      .then((data) => {
        if (data.user) {
          updateUser(data.user);
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [token, updateUser]);

  if (!user) {
    return (
      <div className="max-w-2xl mx-auto text-center">
        <button onClick={onBack} className="flex items-center gap-1 text-gray-400 hover:text-white text-sm transition-colors mb-6">
          <ArrowLeft size={16} /> Back
        </button>
        <p className="text-gray-500">Please sign in to view your profile.</p>
      </div>
    );
  }

  const winRate = user.gamesPlayed && user.gamesPlayed > 0
    ? Math.round(((user.gamesWon || 0) / user.gamesPlayed) * 100)
    : 0;

  const stats = [
    { label: "Rating", value: user.rating, icon: <TrendingUp size={16} />, color: "text-amber-400" },
    { label: "Games", value: user.gamesPlayed || 0, icon: <Swords size={16} />, color: "text-blue-400" },
    { label: "Wins", value: user.gamesWon || 0, icon: <Trophy size={16} />, color: "text-green-400" },
    { label: "Win Rate", value: `${winRate}%`, icon: <Target size={16} />, color: "text-purple-400" },
    { label: "Puzzles", value: user.puzzlesSolved || 0, icon: <Puzzle size={16} />, color: "text-pink-400" },
  ];

  const ratingCategories = [
    { label: "Bullet", value: user.bulletRating || 1200, icon: <Zap size={14} />, color: "from-red-500 to-orange-500" },
    { label: "Blitz", value: user.blitzRating || 1200, icon: <Timer size={14} />, color: "from-amber-500 to-yellow-500" },
    { label: "Rapid", value: user.rapidRating || 1200, icon: <Clock size={14} />, color: "from-green-500 to-emerald-500" },
    { label: "Classical", value: user.classicalRating || 1200, icon: <Award size={14} />, color: "from-blue-500 to-indigo-500" },
    { label: "Puzzle", value: user.puzzleRating || 1200, icon: <Puzzle size={14} />, color: "from-purple-500 to-pink-500" },
  ];

  return (
    <div className="max-w-3xl mx-auto">
      <button onClick={onBack} className="flex items-center gap-1 text-gray-400 hover:text-white text-sm transition-colors mb-6">
        <ArrowLeft size={16} /> Back
      </button>

      {loading ? (
        <div className="text-center py-12">
          <div className="animate-spin text-3xl mb-2">♔</div>
          <p className="text-gray-500">Loading profile...</p>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Profile Header */}
          <div className="bg-gradient-to-r from-amber-900/30 to-amber-700/10 rounded-2xl p-6 border border-amber-500/20">
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center text-3xl font-bold text-white shadow-lg">
                {(user.displayName || user.username).charAt(0).toUpperCase()}
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">{user.displayName || user.username}</h1>
                <p className="text-sm text-gray-400">@{user.username}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs bg-amber-500/20 text-amber-400 px-2 py-0.5 rounded-full">
                    ⭐ {user.rating} Rating
                  </span>
                  {user.country && (
                    <span className="text-xs bg-gray-700 text-gray-300 px-2 py-0.5 rounded-full">
                      🌍 {user.country}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-gray-800/60 rounded-xl p-4 border border-gray-700 text-center">
                <div className={`${stat.color} mb-1 flex justify-center`}>{stat.icon}</div>
                <div className="text-xl font-bold text-white">{stat.value}</div>
                <div className="text-[10px] text-gray-500 uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Rating Categories */}
          <div className="bg-gray-800/60 rounded-xl p-5 border border-gray-700">
            <h2 className="text-lg font-semibold text-white mb-4">Rating Breakdown</h2>
            <div className="space-y-3">
              {ratingCategories.map((cat) => (
                <div key={cat.label} className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${cat.color} flex items-center justify-center text-white`}>
                    {cat.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm text-gray-300">{cat.label}</span>
                      <span className="text-sm font-bold text-white">{cat.value}</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-1.5">
                      <div
                        className={`bg-gradient-to-r ${cat.color} h-1.5 rounded-full transition-all`}
                        style={{ width: `${Math.min(100, (cat.value / 3000) * 100)}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Game History Overview */}
          <div className="bg-gray-800/60 rounded-xl p-5 border border-gray-700">
            <h2 className="text-lg font-semibold text-white mb-4">Performance</h2>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-400">{user.gamesWon || 0}</div>
                <div className="text-xs text-gray-500">Wins</div>
                <div className="w-full bg-gray-700 rounded-full h-2 mt-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{ width: `${winRate}%` }} />
                </div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-400">{user.gamesDraw || 0}</div>
                <div className="text-xs text-gray-500">Draws</div>
                <div className="w-full bg-gray-700 rounded-full h-2 mt-2">
                  <div className="bg-gray-400 h-2 rounded-full" style={{ width: `${user.gamesPlayed ? ((user.gamesDraw || 0) / user.gamesPlayed) * 100 : 0}%` }} />
                </div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-red-400">{user.gamesLost || 0}</div>
                <div className="text-xs text-gray-500">Losses</div>
                <div className="w-full bg-gray-700 rounded-full h-2 mt-2">
                  <div className="bg-red-500 h-2 rounded-full" style={{ width: `${user.gamesPlayed ? ((user.gamesLost || 0) / user.gamesPlayed) * 100 : 0}%` }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
