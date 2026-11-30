"use client";

import React from "react";
import { Moon, Sparkles, Clock } from "lucide-react";

interface LateNightBannerProps {
  isLateNight: boolean;
  timeStr: string;
}

export default function LateNightBanner({ isLateNight, timeStr }: LateNightBannerProps) {
  if (!isLateNight) return null;

  return (
    <section 
      aria-label="Night assistance message"
      className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-purple-950/70 via-graphite-800 to-indigo-950/70 border border-calm/30 p-4 shadow-lg backdrop-blur-sm transition-all duration-300"
    >
      <div className="absolute -right-4 -top-4 w-24 h-24 bg-calm/10 rounded-full blur-2xl pointer-events-none" />
      <div className="flex items-start gap-3.5 relative z-10">
        <div className="w-10 h-10 rounded-xl bg-calm/20 border border-calm/30 flex items-center justify-center shrink-0 text-calm shadow-inner">
          <Moon className="w-5 h-5 text-calm animate-subtlePulse" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 mb-0.5">
            <span className="text-xs font-bold text-calm uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-calm-light" />
              Late Night Assistance Active
            </span>
            {timeStr && (
              <span className="text-[10px] font-mono text-soft-muted bg-graphite-900/80 px-2 py-0.5 rounded-full flex items-center gap-1 border border-graphite-700">
                <Clock className="w-3 h-3" />
                {timeStr}
              </span>
            )}
          </div>
          <p className="text-sm font-medium text-soft-white leading-snug">
            &ldquo;It&apos;s late. You&apos;re not alone. Help is one tap away.&rdquo;
          </p>
          <p className="text-[11px] text-soft-muted mt-1">
            Hostel wardens, security gates, and Uni-Hospital emergency staff are on active night duty right now.
          </p>
        </div>
      </div>
    </section>
  );
}

