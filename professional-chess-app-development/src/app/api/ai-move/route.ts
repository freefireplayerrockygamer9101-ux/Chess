import { NextRequest, NextResponse } from "next/server";
import { getBestMove, type Difficulty } from "@/lib/chess-engine";

export async function POST(req: NextRequest) {
  try {
    const { fen, difficulty } = await req.json();

    if (!fen) {
      return NextResponse.json({ error: "FEN is required" }, { status: 400 });
    }

    const move = getBestMove(fen, (difficulty as Difficulty) || "intermediate");

    return NextResponse.json({ move });
  } catch (error: unknown) {
    console.error("AI move error:", error);
    return NextResponse.json({ error: "Failed to compute move" }, { status: 500 });
  }
}
