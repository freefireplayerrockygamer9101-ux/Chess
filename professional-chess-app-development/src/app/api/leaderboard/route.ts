import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { users } from "@/db/schema";
import { desc } from "drizzle-orm";

export async function GET(req: NextRequest) {
  try {
    const url = new URL(req.url);
    const category = url.searchParams.get("category") || "rating";
    const limit = parseInt(url.searchParams.get("limit") || "50");

    let orderCol;
    switch (category) {
      case "bullet": orderCol = users.bulletRating; break;
      case "blitz": orderCol = users.blitzRating; break;
      case "rapid": orderCol = users.rapidRating; break;
      case "classical": orderCol = users.classicalRating; break;
      case "puzzle": orderCol = users.puzzleRating; break;
      default: orderCol = users.rating;
    }

    const topPlayers = await db
      .select({
        id: users.id,
        username: users.username,
        displayName: users.displayName,
        rating: orderCol,
        gamesPlayed: users.gamesPlayed,
        gamesWon: users.gamesWon,
        country: users.country,
        avatar: users.avatar,
      })
      .from(users)
      .orderBy(desc(orderCol))
      .limit(limit);

    return NextResponse.json({ leaderboard: topPlayers });
  } catch (error: unknown) {
    console.error("Leaderboard error:", error);
    return NextResponse.json({ leaderboard: [] });
  }
}
