"use client";

import React from "react";
import Link from "next/link";
import { Siren, WifiOff, Moon, Sparkles } from "lucide-react";

interface NavbarProps {
  isOffline: boolean;
  isLateNight: boolean;
  onToggleLateNight?: () => void;
}

export default function Navbar({
  isOffline,
  isLateNight,
  onToggleLateNight,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-30 w-full bg-graphite-900/90 backdrop-blur-md border-b border-graphite-700/80 transition-colors">
      <div className="max-w-3xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo and Campus Brand */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-emergency/15 border border-emergency/40 flex items-center justify-center text-emergency group-hover:bg-emergency/25 transition-all">
            <Siren className="w-5 h-5 animate-subtlePulse" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-lg font-black tracking-tight text-white group-hover:text-emergency transition-colors">
                MADAD
              </span>
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emergency opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emergency"></span>
              </span>
            </div>
            <div className="text-[10px] font-semibold text-calm uppercase tracking-wider">
              LPU Hosteller Rapid Assistance
            </div>
          </div>
        </Link>

        {/* Right Status Actions */}
        <div className="flex items-center gap-2">
          {/* Offline Indicator */}
          {isOffline && (
            <span
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[11px] font-bold"
              title="Operating 100% offline from local cache"
            >
              <WifiOff className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Offline</span>
            </span>
          )}
        </div>
      </div>
    </header>
  );
}

