import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { users } from "@/db/schema";
import { signToken } from "@/lib/auth";
import { eq } from "drizzle-orm";

export async function POST(req: NextRequest) {
  try {
    const { provider, socialId, email, displayName, avatar } = await req.json();

    if (!provider || !socialId || !email) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    let [user] = await db.select().from(users).where(eq(users.email, email)).limit(1);

    if (user) {
      if (provider === "google" && !user.googleId) {
        await db.update(users).set({ googleId: socialId, isOnline: true, lastSeen: new Date() }).where(eq(users.id, user.id));
      } else if (provider === "facebook" && !user.facebookId) {
        await db.update(users).set({ facebookId: socialId, isOnline: true, lastSeen: new Date() }).where(eq(users.id, user.id));
      } else {
        await db.update(users).set({ isOnline: true, lastSeen: new Date() }).where(eq(users.id, user.id));
      }
    } else {
      const username = email.split("@")[0] + "_" + Math.floor(Math.random() * 9999);
      [user] = await db
        .insert(users)
        .values({
          username,
          email,
          displayName: displayName || username,
          avatar: avatar || "",
          isOnline: true,
          googleId: provider === "google" ? socialId : undefined,
          facebookId: provider === "facebook" ? socialId : undefined,
        })
        .returning();
    }

    const token = signToken({
      userId: user.id,
      username: user.username,
      email: user.email,
    });

    return NextResponse.json({
      token,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        displayName: user.displayName,
        rating: user.rating,
        avatar: user.avatar,
      },
    });
  } catch (error: unknown) {
    console.error("Social auth error:", error);
    return NextResponse.json({ error: "Social auth failed" }, { status: 500 });
  }
}
