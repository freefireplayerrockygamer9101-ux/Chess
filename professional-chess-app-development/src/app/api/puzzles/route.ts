import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { puzzles } from "@/db/schema";
import { BUILT_IN_PUZZLES } from "@/lib/puzzles-data";
import { sql } from "drizzle-orm";

export async function GET(req: NextRequest) {
  try {
    const url = new URL(req.url);
    const rating = parseInt(url.searchParams.get("rating") || "1200");
    const limit = parseInt(url.searchParams.get("limit") || "10");

    // Try from DB first
    let result = await db
      .select()
      .from(puzzles)
      .where(sql`${puzzles.rating} BETWEEN ${Math.max(0, rating - 200)} AND ${rating + 200}`)
      .limit(limit);

    // If no DB puzzles, seed them
    if (result.length === 0) {
      for (const p of BUILT_IN_PUZZLES) {
        await db.insert(puzzles).values(p).onConflictDoNothing();
      }
      result = await db.select().from(puzzles).limit(limit);
    }

    return NextResponse.json({ puzzles: result });
  } catch (error: unknown) {
    // Return built-in puzzles as fallback
    console.error("Puzzles error:", error);
    return NextResponse.json({ puzzles: BUILT_IN_PUZZLES });
  }
}
