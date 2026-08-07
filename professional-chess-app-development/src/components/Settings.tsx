"use client";
import React from "react";
import { useAppStore } from "@/lib/store";
import { ArrowLeft, Sun, Moon, Volume2, VolumeX, Palette } from "lucide-react";

interface SettingsProps {
  onBack: () => void;
}

const BOARD_THEMES = [
  { id: "green", name: "Green", light: "#EEEED2", dark: "#769656" },
  { id: "brown", name: "Brown", light: "#F0D9B5", dark: "#B58863" },
  { id: "blue", name: "Blue", light: "#DEE3E6", dark: "#8CA2AD" },
  { id: "purple", name: "Purple", light: "#E8DAF5", dark: "#9B72C4" },
  { id: "grey", name: "Grey", light: "#CCCCCC", dark: "#888888" },
  { id: "red", name: "Red", light: "#F5D5D5", dark: "#C46B6B" },
];

export default function Settings({ onBack }: SettingsProps) {
  const {
    theme, setTheme,
    boardTheme, setBoardTheme,
    soundEnabled, toggleSound,
    autoQueen, toggleAutoQueen,
    showCoordinates, toggleCoordinates,
    showLegalMoves, toggleLegalMoves,
    premoveEnabled, togglePremove,
    user, logout,
  } = useAppStore();

  return (
    <div className="max-w-2xl mx-auto">
      <button onClick={onBack} className="flex items-center gap-1 text-gray-400 hover:text-white text-sm transition-colors mb-6">
        <ArrowLeft size={16} /> Back
      </button>

      <h1 className="text-2xl font-bold text-white mb-6">⚙️ Settings</h1>

      <div className="space-y-6">
        {/* Appearance */}
        <div className="bg-gray-800/60 rounded-xl p-5 border border-gray-700">
          <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <Palette size={18} /> Appearance
          </h2>

          {/* Theme */}
          <div className="flex items-center justify-between mb-4">
            <span className="text-gray-300 text-sm">App Theme</span>
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="flex items-center gap-2 bg-gray-700 hover:bg-gray-600 px-3 py-1.5 rounded-lg transition-colors"
            >
              {theme === "dark" ? <Moon size={14} className="text-blue-400" /> : <Sun size={14} className="text-amber-400" />}
              <span className="text-sm text-gray-300 capitalize">{theme}</span>
            </button>
          </div>

          {/* Board Theme */}
          <div className="mb-4">
            <span className="text-gray-300 text-sm block mb-2">Board Theme</span>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {BOARD_THEMES.map((bt) => (
                <button
                  key={bt.id}
                  onClick={() => setBoardTheme(bt.id)}
                  className={`rounded-lg p-1 border-2 transition-all ${
                    boardTheme === bt.id ? "border-amber-400 scale-105" : "border-transparent hover:border-gray-600"
                  }`}
                >
                  <div className="grid grid-cols-2 rounded overflow-hidden aspect-square">
                    <div style={{ backgroundColor: bt.light }} />
                    <div style={{ backgroundColor: bt.dark }} />
                    <div style={{ backgroundColor: bt.dark }} />
                    <div style={{ backgroundColor: bt.light }} />
                  </div>
                  <p className="text-[10px] text-gray-400 mt-1 text-center">{bt.name}</p>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Gameplay */}
        <div className="bg-gray-800/60 rounded-xl p-5 border border-gray-700">
          <h2 className="text-lg font-semibold text-white mb-4">🎮 Gameplay</h2>

          <div className="space-y-3">
            <ToggleRow label="Sound Effects" icon={soundEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />} enabled={soundEnabled} onToggle={toggleSound} />
            <ToggleRow label="Auto Queen Promotion" enabled={autoQueen} onToggle={toggleAutoQueen} />
            <ToggleRow label="Show Coordinates" enabled={showCoordinates} onToggle={toggleCoordinates} />
            <ToggleRow label="Show Legal Moves" enabled={showLegalMoves} onToggle={toggleLegalMoves} />
            <ToggleRow label="Enable Pre-moves" enabled={premoveEnabled} onToggle={togglePremove} />
          </div>
        </div>

        {/* Account */}
        {user && (
          <div className="bg-gray-800/60 rounded-xl p-5 border border-gray-700">
            <h2 className="text-lg font-semibold text-white mb-4">👤 Account</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-400">Username</span>
                <span className="text-gray-200">{user.username}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Email</span>
                <span className="text-gray-200">{user.email}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Google</span>
                <span className={user.googleId ? "text-green-400" : "text-gray-500"}>
                  {user.googleId ? "Linked" : "Not linked"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Facebook</span>
                <span className={user.facebookId ? "text-green-400" : "text-gray-500"}>
                  {user.facebookId ? "Linked" : "Not linked"}
                </span>
              </div>
            </div>
            <button
              onClick={logout}
              className="mt-4 w-full bg-red-600/20 hover:bg-red-600/30 text-red-400 py-2 rounded-lg transition-colors border border-red-600/20 text-sm font-medium"
            >
              Sign Out
            </button>
          </div>
        )}

        {/* About */}
        <div className="bg-gray-800/60 rounded-xl p-5 border border-gray-700">
          <h2 className="text-lg font-semibold text-white mb-2">ℹ️ About</h2>
          <p className="text-sm text-gray-400">
            GrandMaster Chess v1.0 — A professional chess application with AI opponents,
            puzzles, leaderboards, game analysis, and more. Built with Next.js.
          </p>
        </div>
      </div>
    </div>
  );
}

function ToggleRow({
  label,
  icon,
  enabled,
  onToggle,
}: {
  label: string;
  icon?: React.ReactNode;
  enabled: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-gray-300 text-sm flex items-center gap-2">
        {icon} {label}
      </span>
      <button
        onClick={onToggle}
        className={`w-11 h-6 rounded-full transition-colors relative ${
          enabled ? "bg-amber-500" : "bg-gray-600"
        }`}
      >
        <div
          className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition-transform shadow-sm ${
            enabled ? "translate-x-5.5 left-0.5" : "left-0.5"
          }`}
          style={{ transform: enabled ? "translateX(20px)" : "translateX(0)" }}
        />
      </button>
    </div>
  );
}
