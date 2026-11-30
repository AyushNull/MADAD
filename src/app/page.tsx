"use client";

import React, { useState, useMemo } from "react";
import Navbar from "@/components/Navbar";
import LateNightBanner from "@/components/LateNightBanner";
import SituationCard from "@/components/SituationCard";
import { SITUATIONS } from "@/data/situations";
import { useEmergencyState } from "@/hooks/useEmergencyState";
import { useLateNight } from "@/hooks/useLateNight";
import { Search, MapPin, AlertCircle, ShieldCheck } from "lucide-react";
import Link from "next/link";

export default function HomePage() {
  const { contacts, settings, isOffline, updateSettings, generateEmergencyMessage } =
    useEmergencyState();
  const [searchQuery, setSearchQuery] = useState("");
  const [userToggledNight, setUserToggledNight] = useState<boolean | null>(null);

  const effectiveNightOverride =
    userToggledNight !== null ? userToggledNight : settings.force2AMMode;

  const { isLateNight, currentTimeStr } = useLateNight(
    userToggledNight !== null ? effectiveNightOverride : undefined
  );

  const toggleNight = () => {
    const nextState = !isLateNight;
    setUserToggledNight(nextState);
    updateSettings({ force2AMMode: nextState });
  };

  // Filter situations based on search
  const filteredSituations = useMemo(() => {
    if (!searchQuery.trim()) return SITUATIONS;
    const q = searchQuery.toLowerCase();
    return SITUATIONS.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.subtitle.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        s.urgentTips?.some((t) => t.toLowerCase().includes(q))
    );
  }, [searchQuery]);

  return (
    <div className="space-y-5">
      {/* Navbar with 2 AM toggle and offline indicator */}
      <Navbar
        isOffline={isOffline}
        isLateNight={isLateNight}
        onToggleLateNight={toggleNight}
      />

      {/* 2 AM Reassuring Banner */}
      <LateNightBanner isLateNight={isLateNight} timeStr={currentTimeStr} />

      {/* Quick Location & Status Pill */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-2xl bg-graphite-800/80 border border-graphite-700/80 text-xs text-soft-muted">
        <div className="flex items-center gap-2 min-w-0">
          <MapPin className="w-4 h-4 text-calm shrink-0" />
          <span className="truncate">
            Hostel: <strong className="text-soft-white">{settings.hostelBlock || "LPU Campus"}</strong>
            {settings.roomNumber ? ` • Room ${settings.roomNumber}` : ""}
          </span>
        </div>
        <Link
          href="/settings"
          className="text-[11px] font-semibold text-calm hover:text-white underline underline-offset-2 shrink-0"
        >
          Change Room
        </Link>
      </div>

      {/* Search Bar for Rapid Problem Routing */}
      <div className="relative">
        <label htmlFor="search-situations" className="sr-only">
          Search emergency situation
        </label>
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-soft-muted pointer-events-none" />
        <input
          id="search-situations"
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="What is happening? (e.g. lockout, fainting, guard, fire)..."
          className="w-full h-14 pl-12 pr-4 rounded-2xl bg-graphite-800 border border-graphite-600/80 text-soft-white placeholder:text-soft-muted text-sm font-medium focus:outline-none focus:border-calm focus:ring-1 focus:ring-calm transition-all"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery("")}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-soft-muted hover:text-white px-2 py-1 bg-graphite-700 rounded-lg"
          >
            Clear
          </button>
        )}
      </div>

      {/* Situations Grid */}
      <section aria-label="Emergency situations list" className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <h1 className="text-base font-extrabold tracking-wide uppercase text-soft-muted flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-emergency" />
            Pick Situation • Tap to Call
          </h1>
          <span className="text-xs text-soft-muted font-mono">
            {filteredSituations.length} {filteredSituations.length === 1 ? "Option" : "Options"}
          </span>
        </div>

        {filteredSituations.length === 0 ? (
          <div className="rounded-3xl bg-graphite-800/80 border border-graphite-700 p-8 text-center space-y-3">
            <p className="text-sm text-soft-white font-semibold">
              No matching situation found for &ldquo;{searchQuery}&rdquo;
            </p>
            <p className="text-xs text-soft-muted">
              In any immediate emergency, tap the big red SOS button below or call Campus Security.
            </p>
            <div className="pt-2">
              <a
                href={`tel:${contacts.campusSecurity?.phone || "+911824517000"}`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-emergency text-white font-bold text-sm"
              >
                Call Campus Security Directly
              </a>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredSituations.map((situation) => (
              <SituationCard
                key={situation.id}
                situation={situation}
                contacts={contacts}
                emergencyMessageText={generateEmergencyMessage(situation.title)}
              />
            ))}
          </div>
        )}
      </section>

      {/* Core Philosophy Banner */}
      <div className="rounded-2xl bg-graphite-850 border border-graphite-750 p-4 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-calm/10 border border-calm/20 flex items-center justify-center shrink-0">
          <ShieldCheck className="w-5 h-5 text-calm" />
        </div>
        <div className="text-xs text-soft-muted leading-relaxed">
          <strong className="text-soft-white block font-bold">One tap. Right person. No delay.</strong>
          This app runs 100% offline with zero login, zero tracking, and direct cellular dialing.
        </div>
      </div>
    </div>
  );
}

