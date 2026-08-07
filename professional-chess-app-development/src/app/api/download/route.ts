import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  const format = url.searchParams.get("format");

  // If format=info, return deployment information
  if (format === "info") {
    return NextResponse.json({
      message: "GrandMaster Chess - Deployment Information",
      deploymentOptions: {
        pwa: {
          status: "Ready",
          description: "Users can install directly from browser",
          instructions: "Open in Chrome/Safari → Add to Home Screen",
        },
        playStore: {
          method: "TWA via PWABuilder or Bubblewrap",
          url: "https://www.pwabuilder.com",
          cost: "$25 one-time developer fee",
        },
        appStore: {
          method: "Capacitor wrapper",
          requires: "macOS + Xcode + Apple Developer ($99/year)",
        },
        desktop: {
          method: "Electron",
          platforms: ["Windows", "macOS", "Linux"],
        },
      },
      sourceCode: "Export full source by downloading the project files",
    });
  }

  // Default: Generate a JSON export of app configuration/data
  const appData = {
    appName: "GrandMaster Chess",
    version: "1.0.0",
    description: "Professional Chess Application",
    exportDate: new Date().toISOString(),
    features: [
      "Play vs AI (4 difficulty levels)",
      "Local 2-player mode",
      "Online multiplayer (with account)",
      "Tactical puzzles",
      "Game analysis board",
      "FEN/PGN import & export",
      "ELO rating system",
      "Leaderboard",
      "Google & Facebook login",
      "Multiple board themes",
      "Sound effects",
      "Game clock with Fischer increment",
      "Move history",
      "Opening recognition",
      "Captured pieces display",
      "Resign & draw options",
      "Profile & statistics",
    ],
    timeControls: [
      "1+0 (Bullet)",
      "2+1 (Bullet)",
      "3+0 (Blitz)",
      "3+2 (Blitz)",
      "5+0 (Blitz)",
      "5+3 (Blitz)",
      "10+0 (Rapid)",
      "10+5 (Rapid)",
      "15+10 (Rapid)",
      "30+0 (Classical)",
      "30+20 (Classical)",
    ],
    aiDifficulties: [
      { level: "Beginner", elo: "~800" },
      { level: "Intermediate", elo: "~1200" },
      { level: "Advanced", elo: "~1600" },
      { level: "Master", elo: "~2000" },
    ],
    boardThemes: ["Green", "Brown", "Blue", "Purple", "Grey", "Red"],
    deployment: {
      framework: "Next.js 16 (App Router)",
      database: "PostgreSQL with Drizzle ORM",
      styling: "Tailwind CSS 4",
      chessEngine: "chess.js with custom AI (minimax + alpha-beta pruning)",
      stateManagement: "Zustand with persistence",
      authentication: "JWT with bcrypt",
    },
  };

  const json = JSON.stringify(appData, null, 2);

  return new NextResponse(json, {
    headers: {
      "Content-Type": "application/json",
      "Content-Disposition": 'attachment; filename="grandmaster-chess-export.json"',
    },
  });
}
