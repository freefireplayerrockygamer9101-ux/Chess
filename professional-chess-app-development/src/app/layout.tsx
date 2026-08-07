import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import PWAInstall from "@/components/PWAInstall";

export const metadata: Metadata = {
  title: "GrandMaster Chess - Play, Learn & Master Chess",
  description:
    "Professional chess app with AI opponents, tactical puzzles, game analysis, online play, ELO ratings, and more. Play chess like a grandmaster.",
  keywords: ["chess", "chess game", "play chess", "chess puzzles", "chess AI", "chess online"],
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "GrandMaster Chess",
  },
  icons: {
    icon: "/icons/icon-512x512.png",
    apple: "/icons/icon-512x512.png",
  },
  other: {
    "mobile-web-app-capable": "yes",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#0a0a0a",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-950 text-gray-100 antialiased selection:bg-amber-500/30 selection:text-amber-100">
        {children}
        <PWAInstall />
      </body>
    </html>
  );
}
