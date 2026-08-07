import {
  pgTable,
  text,
  timestamp,
  integer,
  boolean,
  uuid,
  jsonb,
  varchar,
  serial,
} from "drizzle-orm/pg-core";

// ─── Users ───
export const users = pgTable("users", {
  id: uuid("id").primaryKey().defaultRandom(),
  username: varchar("username", { length: 50 }).notNull().unique(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  passwordHash: text("password_hash"),
  displayName: varchar("display_name", { length: 100 }),
  avatar: text("avatar"),
  country: varchar("country", { length: 3 }),
  rating: integer("rating").notNull().default(1200),
  bulletRating: integer("bullet_rating").notNull().default(1200),
  blitzRating: integer("blitz_rating").notNull().default(1200),
  rapidRating: integer("rapid_rating").notNull().default(1200),
  classicalRating: integer("classical_rating").notNull().default(1200),
  puzzleRating: integer("puzzle_rating").notNull().default(1200),
  gamesPlayed: integer("games_played").notNull().default(0),
  gamesWon: integer("games_won").notNull().default(0),
  gamesLost: integer("games_lost").notNull().default(0),
  gamesDraw: integer("games_draw").notNull().default(0),
  puzzlesSolved: integer("puzzles_solved").notNull().default(0),
  googleId: text("google_id"),
  facebookId: text("facebook_id"),
  isOnline: boolean("is_online").notNull().default(false),
  lastSeen: timestamp("last_seen").defaultNow(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// ─── Games ───
export const games = pgTable("games", {
  id: uuid("id").primaryKey().defaultRandom(),
  whiteId: uuid("white_id").references(() => users.id),
  blackId: uuid("black_id").references(() => users.id),
  pgn: text("pgn").notNull().default(""),
  fen: text("fen").notNull().default("rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"),
  moves: text("moves").notNull().default(""),
  status: varchar("status", { length: 20 }).notNull().default("active"),
  result: varchar("result", { length: 10 }),
  timeControl: varchar("time_control", { length: 20 }).notNull().default("10+0"),
  whiteTime: integer("white_time").notNull().default(600),
  blackTime: integer("black_time").notNull().default(600),
  increment: integer("increment").notNull().default(0),
  gameType: varchar("game_type", { length: 20 }).notNull().default("rapid"),
  isRated: boolean("is_rated").notNull().default(true),
  startedAt: timestamp("started_at").defaultNow(),
  endedAt: timestamp("ended_at"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// ─── Puzzles ───
export const puzzles = pgTable("puzzles", {
  id: serial("id").primaryKey(),
  fen: text("fen").notNull(),
  solution: text("solution").notNull(),
  rating: integer("rating").notNull().default(1200),
  themes: text("themes").notNull().default(""),
  title: varchar("title", { length: 200 }),
  description: text("description"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// ─── User Puzzle Progress ───
export const userPuzzles = pgTable("user_puzzles", {
  id: serial("id").primaryKey(),
  userId: uuid("user_id").references(() => users.id).notNull(),
  puzzleId: integer("puzzle_id").references(() => puzzles.id).notNull(),
  solved: boolean("solved").notNull().default(false),
  attempts: integer("attempts").notNull().default(0),
  solvedAt: timestamp("solved_at"),
});

// ─── Friends ───
export const friends = pgTable("friends", {
  id: serial("id").primaryKey(),
  userId: uuid("user_id").references(() => users.id).notNull(),
  friendId: uuid("friend_id").references(() => users.id).notNull(),
  status: varchar("status", { length: 20 }).notNull().default("pending"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// ─── Game Chat ───
export const gameChats = pgTable("game_chats", {
  id: serial("id").primaryKey(),
  gameId: uuid("game_id").references(() => games.id).notNull(),
  userId: uuid("user_id").references(() => users.id).notNull(),
  message: text("message").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// ─── Tournaments ───
export const tournaments = pgTable("tournaments", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: varchar("name", { length: 200 }).notNull(),
  description: text("description"),
  timeControl: varchar("time_control", { length: 20 }).notNull(),
  maxPlayers: integer("max_players").notNull().default(64),
  currentPlayers: integer("current_players").notNull().default(0),
  status: varchar("status", { length: 20 }).notNull().default("upcoming"),
  startsAt: timestamp("starts_at").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// ─── Leaderboard cache ───
export const leaderboard = pgTable("leaderboard", {
  id: serial("id").primaryKey(),
  userId: uuid("user_id").references(() => users.id).notNull(),
  category: varchar("category", { length: 20 }).notNull(),
  rank: integer("rank").notNull(),
  rating: integer("rating").notNull(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// ─── Game Analysis ───
export const gameAnalysis = pgTable("game_analysis", {
  id: serial("id").primaryKey(),
  gameId: uuid("game_id").references(() => games.id).notNull(),
  moveNumber: integer("move_number").notNull(),
  evaluation: text("evaluation"),
  bestMove: text("best_move"),
  classification: varchar("classification", { length: 20 }),
});
