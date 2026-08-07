export interface PuzzleData {
  fen: string;
  solution: string;
  rating: number;
  themes: string;
  title: string;
  description: string;
}

export const BUILT_IN_PUZZLES: PuzzleData[] = [
  {
    fen: "r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4",
    solution: "Qxf7#",
    rating: 600,
    themes: "mate,scholar",
    title: "Scholar's Mate",
    description: "Deliver checkmate with the queen on f7.",
  },
  {
    fen: "r1b1k2r/ppppqppp/2n2n2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQK2R w KQkq - 4 5",
    solution: "Bg5",
    rating: 800,
    themes: "pin,tactic",
    title: "Pin the Knight",
    description: "Pin the knight to the queen with your bishop.",
  },
  {
    fen: "r2qkbnr/ppp2ppp/2np4/4p3/2B1P1b1/5N2/PPPP1PPP/RNBQ1RK1 w kq - 4 5",
    solution: "Bxf7+",
    rating: 1000,
    themes: "sacrifice,fork",
    title: "Bishop Sacrifice",
    description: "Sacrifice the bishop on f7 to win material.",
  },
  {
    fen: "rnb1kbnr/pppp1ppp/8/4p3/5PPq/8/PPPPP2P/RNBQKBNR w KQkq - 1 3",
    solution: "g5",
    rating: 700,
    themes: "defense,trap",
    title: "Defend Against Fool's Mate",
    description: "Find the move that stops the immediate checkmate threat.",
  },
  {
    fen: "r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4",
    solution: "d3",
    rating: 900,
    themes: "development,opening",
    title: "Italian Game Setup",
    description: "Continue development in the Italian Game.",
  },
  {
    fen: "6k1/5ppp/8/8/8/8/r4PPP/1R4K1 w - - 0 1",
    solution: "Rb8+",
    rating: 1100,
    themes: "backrank,mate",
    title: "Back Rank Mate",
    description: "Deliver checkmate on the back rank.",
  },
  {
    fen: "r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4",
    solution: "O-O",
    rating: 1000,
    themes: "opening,castling",
    title: "Castle to Safety",
    description: "Castle kingside to secure your king.",
  },
  {
    fen: "r3k2r/ppp2ppp/2nqbn2/3pp3/3PP3/2NQBN2/PPP2PPP/R3K2R w KQkq - 6 7",
    solution: "dxe5",
    rating: 1200,
    themes: "center,pawn",
    title: "Central Pawn Exchange",
    description: "Capture in the center to gain a spatial advantage.",
  },
  {
    fen: "2r3k1/pp3ppp/4p3/2Ppq3/1P6/P3P1P1/5PBP/R2Q2K1 w - - 0 1",
    solution: "Qa4",
    rating: 1400,
    themes: "tactic,attack",
    title: "Queen Activation",
    description: "Activate the queen to a powerful square.",
  },
  {
    fen: "r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQ1RK1 w - - 6 6",
    solution: "Bg5",
    rating: 1300,
    themes: "pin,pressure",
    title: "Pin and Pressure",
    description: "Create a pin on the f6 knight.",
  },
  {
    fen: "r4rk1/1b1q1ppp/p1n1pn2/1pp5/4P3/1BNP1N2/PPP1QPPP/R1B2RK1 w - - 0 12",
    solution: "Nd5",
    rating: 1500,
    themes: "outpost,knight",
    title: "Knight Outpost",
    description: "Place the knight on the powerful d5 outpost.",
  },
  {
    fen: "r2q1rk1/pppb1ppp/2np1n2/2b1p3/2B1P3/2NP1N2/PPPBQPPP/R3K2R w KQ - 6 8",
    solution: "O-O-O",
    rating: 1350,
    themes: "castling,attack",
    title: "Opposite Side Castling",
    description: "Castle queenside to launch a kingside attack.",
  },
];
