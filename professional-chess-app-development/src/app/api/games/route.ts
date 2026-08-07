import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { games, users } from "@/db/schema";
import { verifyToken, getTokenFromHeader } from "@/lib/auth";
import { eq, desc, or } from "drizzle-orm";

export async function POST(req: NextRequest) {
  try {
    const token = getTokenFromHeader(req.headers.get("authorization"));
    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const payload = verifyToken(token);
    if (!payload) {
      return NextResponse.json({ error: "Invalid token" }, { status: 401 });
    }

    const { timeControl, gameType, isRated } = await req.json();

    const timeMap: Record<string, { time: number; inc: number }> = {
      "1+0": { time: 60, inc: 0 },
      "2+1": { time: 120, inc: 1 },
      "3+0": { time: 180, inc: 0 },
      "3+2": { time: 180, inc: 2 },
      "5+0": { time: 300, inc: 0 },
      "5+3": { time: 300, inc: 3 },
      "10+0": { time: 600, inc: 0 },
      "10+5": { time: 600, inc: 5 },
      "15+10": { time: 900, inc: 10 },
      "30+0": { time: 1800, inc: 0 },
      "30+20": { time: 1800, inc: 20 },
    };

    const tc = timeMap[timeControl] || { time: 600, inc: 0 };

    const [game] = await db
      .insert(games)
      .values({
        whiteId: payload.userId,
        timeControl: timeControl || "10+0",
        gameType: gameType || "rapid",
        isRated: isRated !== false,
        whiteTime: tc.time,
        blackTime: tc.time,
        increment: tc.inc,
      })
      .returning();

    return NextResponse.json({ game });
  } catch (error: unknown) {
    console.error("Create game error:", error);
    return NextResponse.json({ error: "Failed to create game" }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  try {
    const token = getTokenFromHeader(req.headers.get("authorization"));
    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const payload = verifyToken(token);
    if (!payload) {
      return NextResponse.json({ error: "Invalid token" }, { status: 401 });
    }

    const userGames = await db
      .select()
      .from(games)
      .where(or(eq(games.whiteId, payload.userId), eq(games.blackId, payload.userId)))
      .orderBy(desc(games.createdAt))
      .limit(50);

    return NextResponse.json({ games: userGames });
  } catch (error: unknown) {
    console.error("Get games error:", error);
    return NextResponse.json({ error: "Failed to get games" }, { status: 500 });
  }
}
