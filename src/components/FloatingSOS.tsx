"use client";

import React, { useState } from "react";
import { Siren } from "lucide-react";
import EmergencyModal from "./EmergencyModal";
import { useEmergencyState } from "@/hooks/useEmergencyState";

export default function FloatingSOS() {
  const [isOpen, setIsOpen] = useState(false);
  const { contacts, settings } = useEmergencyState();

  return (
    <>
      {/* Floating SOS Trigger Button */}
      <aside
        aria-label="Rapid SOS hotline"
        className="fixed bottom-20 right-4 sm:right-6 z-40 flex items-center gap-2"
      >
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Open Emergency Rapid SOS Numbers"
          className="relative group flex items-center justify-center gap-2 h-14 px-5 rounded-full bg-emergency text-white font-black text-sm tracking-widest shadow-2xl shadow-emergency/60 border-2 border-red-300/40 active:scale-95 transition-transform duration-150 animate-pulseGlow"
        >
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-90"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
          </span>
          <Siren className="w-5 h-5 text-white" />
          <span className="font-extrabold uppercase text-base">SOS</span>
        </button>
      </aside>

      {/* Bottom Sheet Emergency Modal */}
      <EmergencyModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        contacts={contacts}
        settings={settings}
      />
    </>
  );
}

