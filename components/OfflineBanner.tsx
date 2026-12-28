"use client";

import { useEffect, useState } from "react";
import { WifiOff } from "lucide-react";

export default function OfflineBanner() {
  const [isOffline, setIsOffline] = useState(false);

  useEffect(() => {
    setIsOffline(!navigator.onLine);

    const handleOffline = () => setIsOffline(true);
    const handleOnline = () => setIsOffline(false);

    window.addEventListener("offline", handleOffline);
    window.addEventListener("online", handleOnline);

    if (
      process.env.NODE_ENV === "production" &&
      "serviceWorker" in navigator
    ) {
      navigator.serviceWorker.register("/sw.js").catch(() => {
        // Silent fail if browser blocks Service Worker registration
      });
    }

    return () => {
      window.removeEventListener("offline", handleOffline);
      window.removeEventListener("online", handleOnline);
    };
  }, []);

  if (!isOffline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[100] w-[calc(100%-2rem)] max-w-md rounded-xl border border-gold-400/35 bg-[#141E35] px-4 py-3 text-xs sm:text-sm text-mist-100 shadow-[0_12px_32px_rgba(0,0,0,0.55)] flex items-center gap-2.5"
    >
      <WifiOff size={16} className="text-gold-400 shrink-0" />
      <span>
        Kamu sedang offline — beberapa fitur seperti form email tidak akan
        terkirim.
      </span>
    </div>
  );
}
