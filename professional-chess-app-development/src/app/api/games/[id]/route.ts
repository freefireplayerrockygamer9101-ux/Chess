import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { games, users } from "@/db/schema";
import { verifyToken, getTokenFromHeader } from "@/lib/auth";
import { eq } from "drizzle-orm";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const [game] = await db.select().from(games).where(eq(games.id, id)).limit(1);
    if (!game) {
      return NextResponse.json({ error: "Game not found" }, { status: 404 });
    }
    return NextResponse.json({ game });
  } catch (error: unknown) {
    console.error("Get game error:", error);
    return NextResponse.json({ error: "Failed to get game" }, { status: 500 });
  }
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const token = getTokenFromHeader(req.headers.get("authorization"));
    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const payload = verifyToken(token);
    if (!payload) {
      return NextResponse.json({ error: "Invalid token" }, { status: 401 });
    }

    const { id } = await params;
    const body = await req.json();

    const updateData: Record<string, unknown> = {};
    if (body.fen !== undefined) updateData.fen = body.fen;
    if (body.pgn !== undefined) updateData.pgn = body.pgn;
    if (body.moves !== undefined) updateData.moves = body.moves;
    if (body.status !== undefined) updateData.status = body.status;
    if (body.result !== undefined) updateData.result = body.result;
    if (body.whiteTime !== undefined) updateData.whiteTime = body.whiteTime;
    if (body.blackTime !== undefined) updateData.blackTime = body.blackTime;
    if (body.status === "completed") updateData.endedAt = new Date();

    const [game] = await db
      .update(games)
      .set(updateData)
      .where(eq(games.id, id))
      .returning();

    // Update player stats on game completion
    if (body.status === "completed" && body.result && game) {
      const whiteId = game.whiteId;
      const blackId = game.blackId;

      if (whiteId) {
        const delta = body.result === "1-0" ? 1 : body.result === "0-1" ? -1 : 0;
        const [whiteUser] = await db.select().from(users).where(eq(users.id, whiteId));
        if (whiteUser) {
          await db.update(users).set({
            gamesPlayed: whiteUser.gamesPlayed + 1,
            gamesWon: whiteUser.gamesWon + (delta === 1 ? 1 : 0),
            gamesLost: whiteUser.gamesLost + (delta === -1 ? 1 : 0),
            gamesDraw: whiteUser.gamesDraw + (delta === 0 ? 1 : 0),
            rating: Math.max(100, whiteUser.rating + delta * 15),
          }).where(eq(users.id, whiteId));
        }
      }

      if (blackId) {
        const delta = body.result === "0-1" ? 1 : body.result === "1-0" ? -1 : 0;
        const [blackUser] = await db.select().from(users).where(eq(users.id, blackId));
        if (blackUser) {
          await db.update(users).set({
            gamesPlayed: blackUser.gamesPlayed + 1,
            gamesWon: blackUser.gamesWon + (delta === 1 ? 1 : 0),
            gamesLost: blackUser.gamesLost + (delta === -1 ? 1 : 0),
            gamesDraw: blackUser.gamesDraw + (delta === 0 ? 1 : 0),
            rating: Math.max(100, blackUser.rating + delta * 15),
          }).where(eq(users.id, blackId));
        }
      }
    }

    return NextResponse.json({ game });
  } catch (error: unknown) {
    console.error("Update game error:", error);
    return NextResponse.json({ error: "Failed to update game" }, { status: 500 });
  }
}
