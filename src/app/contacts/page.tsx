"use client";

import React, { useState, useMemo } from "react";
import Navbar from "@/components/Navbar";
import ContactCard from "@/components/ContactCard";
import { useEmergencyState } from "@/hooks/useEmergencyState";
import { useLateNight } from "@/hooks/useLateNight";
import { Search, Phone, Filter } from "lucide-react";

export default function ContactsPage() {
  const { contacts, settings, isOffline, updateSettings, generateEmergencyMessage } =
    useEmergencyState();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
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

  const categories = [
    { id: "all", label: "All Contacts" },
    { id: "hostel", label: "Hostel & Warden" },
    { id: "security", label: "Campus Security" },
    { id: "medical", label: "Medical & Ambulance" },
    { id: "police", label: "Police & Helplines" },
  ];

  const filteredContacts = useMemo(() => {
    let list = contactList;
    if (selectedCategory !== "all") {
      list = list.filter((c) => {
        if (selectedCategory === "police") return c.category === "police" || c.category === "safety";
        return c.category === selectedCategory;
      });
    }

    if (!searchQuery.trim()) return list;
    const q = searchQuery.toLowerCase();
    return list.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.position.toLowerCase().includes(q) ||
        c.solves.toLowerCase().includes(q) ||
        c.phone.includes(q) ||
        (c.block && c.block.toLowerCase().includes(q))
    );
  }, [contactList, selectedCategory, searchQuery]);

  return (
    <div className="space-y-5">
      <Navbar
        isOffline={isOffline}
        isLateNight={isLateNight}
        onToggleLateNight={toggleNight}
      />

      {/* Page Title */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-black text-soft-white tracking-tight flex items-center gap-2">
            <Phone className="w-5 h-5 text-emergency" />
            Emergency Contacts Directory
          </h1>
          <p className="text-xs text-soft-muted">
            All primary LPU campus and emergency numbers with 1-tap call &amp; SMS
          </p>
        </div>
        <span className="text-xs font-mono font-bold bg-graphite-800 border border-graphite-700 px-3 py-1 rounded-xl text-calm">
          {filteredContacts.length} numbers
        </span>
      </div>

      {/* Search Input */}
      <div className="relative">
        <label htmlFor="search-contacts" className="sr-only">
          Search contacts
        </label>
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-soft-muted pointer-events-none" />
        <input
          id="search-contacts"
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search by name, role, problem, or number..."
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

      {/* Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        <Filter className="w-4 h-4 text-soft-muted shrink-0 ml-1" />
        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setSelectedCategory(cat.id)}
            className={`shrink-0 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all border ${
              selectedCategory === cat.id
                ? "bg-calm text-graphite-950 border-calm font-bold shadow-md shadow-calm/20"
                : "bg-graphite-800 text-soft-muted hover:text-soft-white border-graphite-700"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Contacts List */}
      <div className="space-y-4">
        {filteredContacts.length === 0 ? (
          <div className="rounded-3xl bg-graphite-800/80 border border-graphite-700 p-8 text-center space-y-2">
            <p className="text-sm text-soft-white font-semibold">
              No contacts match &ldquo;{searchQuery}&rdquo;
            </p>
            <p className="text-xs text-soft-muted">
              Try searching by a broader keyword such as &ldquo;warden&rdquo;, &ldquo;police&rdquo;, or &ldquo;hospital&rdquo;.
            </p>
          </div>
        ) : (
          filteredContacts.map((c) => (
            <ContactCard
              key={c.key}
              contactKey={c.key}
              contact={c}
              emergencyMessageText={generateEmergencyMessage(c.name)}
            />
          ))
        )}
      </div>
    </div>
  );
}

