"use client";

import React, { useState, useMemo } from "react";
import Navbar from "@/components/Navbar";
import { useEmergencyState } from "@/hooks/useEmergencyState";
import { useLateNight } from "@/hooks/useLateNight";
import { Search, HelpCircle, CheckCircle2, PhoneCall, ChevronRight } from "lucide-react";

export default function InfoPage() {
  const { contacts, settings, isOffline, updateSettings } = useEmergencyState();
  const [searchQuery, setSearchQuery] = useState("");
  const [userToggledNight, setUserToggledNight] = useState<boolean | null>(null);

  const effectiveNightOverride =
    userToggledNight !== null ? userToggledNight : settings.force2AMMode;

  const { isLateNight } = useLateNight(
    userToggledNight !== null ? effectiveNightOverride : undefined
  );

  const toggleNight = () => {
    const nextState = !isLateNight;
    setUserToggledNight(nextState);
    updateSettings({ force2AMMode: nextState });
  };

  const contactList = useMemo(() => {
    return Object.entries(contacts).map(([key, val]) => ({
      key,
      ...val,
    }));
  }, [contacts]);

  // Search filter across problem descriptions and holder names
  const filteredList = useMemo(() => {
    if (!searchQuery.trim()) return contactList;
    const q = searchQuery.toLowerCase();
    return contactList.filter(
      (c) =>
        c.solves.toLowerCase().includes(q) ||
        c.name.toLowerCase().includes(q) ||
        c.position.toLowerCase().includes(q)
    );
  }, [contactList, searchQuery]);

  return (
    <div className="space-y-5">
      <Navbar
        isOffline={isOffline}
        isLateNight={isLateNight}
        onToggleLateNight={toggleNight}
      />

      {/* Page Header */}
      <div>
        <h1 className="text-xl font-black text-soft-white tracking-tight flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-calm" />
          Who Solves What? Quick Guide
        </h1>
        <p className="text-xs text-soft-muted mt-0.5">
          Find the exact authority responsible for your specific issue with zero confusion
        </p>
      </div>

      {/* Search problem / solve */}
      <div className="relative">
        <label htmlFor="search-problems" className="sr-only">
          Search by issue or problem
        </label>
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-soft-muted pointer-events-none" />
        <input
          id="search-problems"
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search issue: 'lockout', 'ambulance', 'fever', 'theft', 'escort'..."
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

      {/* Matrix Cards */}
      <div className="space-y-4">
        {filteredList.map((item) => (
          <article
            key={item.key}
            className="rounded-3xl bg-graphite-800 border border-graphite-700/80 p-5 shadow-lg space-y-4 hover:border-graphite-500 transition-colors"
          >
            {/* Header: Authority Name & Position */}
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-[11px] font-mono font-bold text-calm uppercase tracking-wider block">
                  {item.category.toUpperCase()} AUTHORITY
                </span>
                <h2 className="text-base font-extrabold text-soft-white leading-snug">
                  {item.name}
                </h2>
                <p className="text-xs text-soft-muted">{item.position}</p>
                {item.block && (
                  <p className="text-[11px] text-soft-muted/80 mt-0.5">
                    Location: {item.block}
                  </p>
                )}
              </div>

              {/* Direct Tap-To-Call */}
              <a
                href={`tel:${item.phone.replace(/[^\d+]/g, "")}`}
                aria-label={`Call ${item.name} at ${item.phone}`}
                className="shrink-0 flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emergency/90 hover:bg-emergency text-white text-xs font-extrabold shadow-md active:scale-95 transition-all"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>Call {item.phone}</span>
              </a>
            </div>

            {/* What They Solve - Expanded List */}
            <div className="bg-graphite-900/90 rounded-2xl p-4 border border-graphite-700/80">
              <span className="text-xs font-bold text-soft-white flex items-center gap-1.5 mb-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                Situations Handled:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {item.solves.split(",").map((issue, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-lg bg-graphite-800 text-soft-white/90 border border-graphite-700"
                  >
                    <ChevronRight className="w-3 h-3 text-calm shrink-0" />
                    {issue.trim()}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

