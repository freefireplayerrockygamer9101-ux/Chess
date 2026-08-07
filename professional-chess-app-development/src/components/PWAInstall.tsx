"use client";
import { useEffect, useState } from "react";
import { Download, X } from "lucide-react";

interface BeforeInstallPromptEvent extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export default function PWAInstall() {
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    // Register service worker
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch((err) => {
        console.log("SW registration failed:", err);
      });
    }

    // Listen for install prompt
    const handler = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as BeforeInstallPromptEvent);
      // Show banner after 3 seconds
      setTimeout(() => setShowBanner(true), 3000);
    };

    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  const handleInstall = async () => {
    if (!installPrompt) return;
    await installPrompt.prompt();
    const result = await installPrompt.userChoice;
    if (result.outcome === "accepted") {
      setShowBanner(false);
      setInstallPrompt(null);
    }
  };

  if (!showBanner || !installPrompt) return null;

  return (
    <div className="fixed bottom-20 left-4 right-4 sm:left-auto sm:right-4 sm:w-80 bg-gradient-to-r from-amber-600 to-amber-700 rounded-xl p-4 shadow-2xl shadow-amber-500/20 z-50 animate-slide-in">
      <button
        onClick={() => setShowBanner(false)}
        className="absolute top-2 right-2 text-amber-100/70 hover:text-white"
      >
        <X size={16} />
      </button>
      <div className="flex items-start gap-3">
        <div className="w-12 h-12 rounded-xl bg-black/20 flex items-center justify-center text-2xl flex-shrink-0">
          ♔
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-bold text-white">Install GrandMaster Chess</h3>
          <p className="text-[11px] text-amber-100/80 mt-0.5">
            Add to home screen for the best experience!
          </p>
          <button
            onClick={handleInstall}
            className="mt-2 flex items-center gap-1.5 bg-black/20 hover:bg-black/30 text-white px-3 py-1.5 rounded-lg text-xs font-medium transition-colors"
          >
            <Download size={12} /> Install App
          </button>
        </div>
      </div>
    </div>
  );
}
