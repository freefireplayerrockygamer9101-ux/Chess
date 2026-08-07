"use client";
import React, { useState } from "react";
import { ArrowLeft, BookOpen, ChevronRight, Star, Target, Shield, Crown, Swords, Zap } from "lucide-react";

interface LearnChessProps {
  onBack: () => void;
}

const LESSONS = [
  {
    category: "Basics",
    icon: <Star size={18} />,
    color: "from-green-500 to-emerald-600",
    lessons: [
      { title: "How Pieces Move", desc: "Learn how each chess piece moves on the board", content: "♔ King: One square in any direction\n♕ Queen: Any number of squares horizontally, vertically, or diagonally\n♖ Rook: Any number of squares horizontally or vertically\n♗ Bishop: Any number of squares diagonally\n♘ Knight: 'L' shape - 2 squares in one direction, 1 square perpendicular. Can jump over pieces!\n♙ Pawn: Forward one square (two from starting position). Captures diagonally." },
      { title: "Check & Checkmate", desc: "Understanding the goal of chess", content: "Check: When a piece attacks the enemy king. The king must escape check.\n\nThree ways to escape check:\n1. Move the king\n2. Block the check with another piece\n3. Capture the checking piece\n\nCheckmate: When the king is in check and cannot escape. This ends the game!" },
      { title: "Special Moves", desc: "Castling, en passant, and promotion", content: "Castling: Move the king 2 squares toward a rook, and the rook jumps over. Conditions: Neither piece has moved, no pieces between them, king not in check.\n\nEn Passant: If a pawn moves 2 squares forward and lands beside an enemy pawn, that pawn can capture as if it moved only 1 square.\n\nPromotion: When a pawn reaches the opposite end of the board, it becomes a queen, rook, bishop, or knight." },
    ],
  },
  {
    category: "Openings",
    icon: <BookOpen size={18} />,
    color: "from-blue-500 to-indigo-600",
    lessons: [
      { title: "Italian Game", desc: "1.e4 e5 2.Nf3 Nc6 3.Bc4", content: "One of the oldest and most popular openings. White develops the bishop to c4, targeting the f7 pawn (the weakest point in Black's position).\n\nKey ideas:\n• Control the center with e4 and d4\n• Develop pieces quickly\n• Castle kingside for safety\n• Target f7 weakness" },
      { title: "Sicilian Defense", desc: "1.e4 c5", content: "The most popular response to 1.e4 at the top level. Black fights for the center asymmetrically.\n\nKey ideas:\n• Black gets a pawn majority on the queenside\n• White often attacks on the kingside\n• Sharp, tactical positions\n• Many variations (Najdorf, Dragon, Classical)" },
      { title: "Queen's Gambit", desc: "1.d4 d5 2.c4", content: "White offers a pawn sacrifice to gain central control. It's not a true gambit as Black can't hold the pawn easily.\n\nKey ideas:\n• Queen's Gambit Accepted: 2...dxc4\n• Queen's Gambit Declined: 2...e6\n• White aims for central control\n• Solid, positional chess" },
      { title: "Ruy Lopez", desc: "1.e4 e5 2.Nf3 Nc6 3.Bb5", content: "The 'Spanish Game' - one of the most deeply analyzed openings in chess.\n\nKey ideas:\n• White puts pressure on the knight defending e5\n• Long-term positional pressure\n• Many plans and sub-variations\n• Favored by world champions" },
    ],
  },
  {
    category: "Tactics",
    icon: <Zap size={18} />,
    color: "from-amber-500 to-orange-600",
    lessons: [
      { title: "Forks", desc: "Attack two pieces at once", content: "A fork is when one piece attacks two or more enemy pieces simultaneously.\n\nKnight forks are especially dangerous because knights jump over pieces!\n\nExample: A knight on c7 can fork the king on e8 and the rook on a8.\n\nTip: Always look for opportunities to attack multiple pieces with a single move." },
      { title: "Pins", desc: "Immobilize a piece to win material", content: "A pin is when a piece cannot move because doing so would expose a more valuable piece behind it.\n\nAbsolute pin: The piece behind is the king (piece can't move at all)\nRelative pin: The piece behind is a valuable piece (piece shouldn't move)\n\nBishops and rooks are the best pinning pieces." },
      { title: "Skewers", desc: "Like a reverse pin", content: "A skewer is the reverse of a pin. The more valuable piece is attacked and must move, exposing a less valuable piece behind it.\n\nExample: A bishop attacks the king, and when the king moves, a rook behind it is captured.\n\nSkewers are most effective on diagonals and files." },
      { title: "Discovered Attacks", desc: "Unleash hidden threats", content: "A discovered attack happens when you move one piece, revealing an attack by another piece behind it.\n\nDiscovered check: The revealed attack is a check, giving you a free move with the piece you moved.\n\nDouble check: Both the moved piece and the revealed piece give check - the king must move!" },
    ],
  },
  {
    category: "Strategy",
    icon: <Shield size={18} />,
    color: "from-purple-500 to-violet-600",
    lessons: [
      { title: "Pawn Structure", desc: "The backbone of your position", content: "Pawn structure determines the character of the position.\n\nKey concepts:\n• Doubled pawns: Two pawns on the same file (usually weak)\n• Isolated pawns: Pawns with no pawns on adjacent files\n• Passed pawns: Pawns with no enemy pawns blocking their advance\n• Pawn chains: Connected diagonal pawns that support each other\n\nRemember: You can never move pawns backward!" },
      { title: "Piece Activity", desc: "Make your pieces work", content: "Active pieces are more valuable than passive ones.\n\nPrinciples:\n• Develop all pieces before attacking\n• Place pieces on their optimal squares\n• Avoid moving the same piece multiple times in the opening\n• Coordinate pieces to work together\n• Trade bad pieces for good ones" },
      { title: "King Safety", desc: "Protect your most important piece", content: "King safety is crucial throughout the game.\n\nOpening: Castle early to protect your king\nMiddlegame: Keep pawns in front of your king\nEndgame: The king becomes an active piece!\n\nDanger signs:\n• Open files toward your king\n• Missing pawns near your king\n• Enemy pieces aimed at your king" },
    ],
  },
  {
    category: "Endgames",
    icon: <Crown size={18} />,
    color: "from-red-500 to-rose-600",
    lessons: [
      { title: "King & Pawn Endgames", desc: "The most fundamental endings", content: "Key concepts:\n\n1. Opposition: Kings face each other with one square between them. The player NOT to move has the opposition (advantage).\n\n2. Square of the Pawn: If the enemy king can reach the 'square' of a passed pawn, it can catch it.\n\n3. Key Squares: Squares in front of a pawn that, if controlled by the king, guarantee promotion.\n\nRemember: In K+P vs K, the stronger side needs the opposition to win!" },
      { title: "Rook Endgames", desc: "The most common endgame type", content: "Rook endgames occur in about 50% of all games that reach the endgame.\n\nKey principles:\n• Rooks belong behind passed pawns\n• The Lucena Position (winning)\n• The Philidor Position (drawing)\n• Keep your rook active\n• Cut off the enemy king with your rook" },
    ],
  },
];

export default function LearnChess({ onBack }: LearnChessProps) {
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [selectedLesson, setSelectedLesson] = useState<number | null>(null);

  if (selectedCategory !== null && selectedLesson !== null) {
    const cat = LESSONS[selectedCategory];
    const lesson = cat.lessons[selectedLesson];
    return (
      <div className="max-w-3xl mx-auto">
        <button
          onClick={() => setSelectedLesson(null)}
          className="flex items-center gap-1 text-gray-400 hover:text-white text-sm transition-colors mb-6"
        >
          <ArrowLeft size={16} /> Back to {cat.category}
        </button>

        <div className="bg-gray-800/60 rounded-2xl p-6 border border-gray-700">
          <div className={`inline-flex items-center gap-2 bg-gradient-to-r ${cat.color} text-white text-xs font-medium px-3 py-1 rounded-full mb-4`}>
            {cat.icon} {cat.category}
          </div>
          <h1 className="text-2xl font-bold text-white mb-2">{lesson.title}</h1>
          <p className="text-sm text-gray-400 mb-6">{lesson.desc}</p>
          <div className="prose prose-sm prose-invert max-w-none">
            {lesson.content.split("\n\n").map((paragraph, i) => (
              <div key={i} className="mb-4">
                {paragraph.split("\n").map((line, j) => (
                  <p key={j} className="text-sm text-gray-300 leading-relaxed mb-1">
                    {line}
                  </p>
                ))}
              </div>
            ))}
          </div>
          <div className="flex gap-3 mt-6 pt-4 border-t border-gray-700">
            {selectedLesson > 0 && (
              <button
                onClick={() => setSelectedLesson(selectedLesson - 1)}
                className="flex-1 bg-gray-700 hover:bg-gray-600 text-white py-2 rounded-lg transition-colors text-sm"
              >
                ← Previous
              </button>
            )}
            {selectedLesson < cat.lessons.length - 1 && (
              <button
                onClick={() => setSelectedLesson(selectedLesson + 1)}
                className="flex-1 bg-amber-500 hover:bg-amber-400 text-black py-2 rounded-lg transition-colors text-sm font-semibold"
              >
                Next →
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (selectedCategory !== null) {
    const cat = LESSONS[selectedCategory];
    return (
      <div className="max-w-3xl mx-auto">
        <button onClick={() => setSelectedCategory(null)} className="flex items-center gap-1 text-gray-400 hover:text-white text-sm transition-colors mb-6">
          <ArrowLeft size={16} /> Back
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${cat.color} flex items-center justify-center text-white`}>
            {cat.icon}
          </div>
          <h1 className="text-2xl font-bold text-white">{cat.category}</h1>
        </div>

        <div className="space-y-3">
          {cat.lessons.map((lesson, i) => (
            <button
              key={i}
              onClick={() => setSelectedLesson(i)}
              className="w-full text-left bg-gray-800/60 hover:bg-gray-800/80 rounded-xl p-4 border border-gray-700/50 hover:border-gray-600 transition-all flex items-center justify-between group"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-gray-700 flex items-center justify-center text-sm font-bold text-gray-400">
                  {i + 1}
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white">{lesson.title}</h3>
                  <p className="text-[11px] text-gray-500">{lesson.desc}</p>
                </div>
              </div>
              <ChevronRight size={16} className="text-gray-600 group-hover:text-amber-400 transition-colors" />
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      <button onClick={onBack} className="flex items-center gap-1 text-gray-400 hover:text-white text-sm transition-colors mb-6">
        <ArrowLeft size={16} /> Back
      </button>

      <div className="flex items-center gap-3 mb-6">
        <BookOpen size={24} className="text-green-400" />
        <h1 className="text-2xl font-bold text-white">Learn Chess</h1>
      </div>

      <div className="space-y-3">
        {LESSONS.map((cat, i) => (
          <button
            key={i}
            onClick={() => setSelectedCategory(i)}
            className="w-full text-left bg-gray-800/40 hover:bg-gray-800/60 rounded-2xl p-5 border border-gray-700/50 hover:border-gray-600 transition-all group"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${cat.color} flex items-center justify-center text-white group-hover:scale-110 transition-transform`}>
                  {cat.icon}
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">{cat.category}</h3>
                  <p className="text-xs text-gray-500">{cat.lessons.length} lessons</p>
                </div>
              </div>
              <ChevronRight size={20} className="text-gray-600 group-hover:text-amber-400 transition-colors" />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
