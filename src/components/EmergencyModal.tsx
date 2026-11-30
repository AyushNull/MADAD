"use client";

import React, { useEffect } from "react";
import { X, ShieldAlert, PhoneCall, Copy, Check, Siren, HeartPulse, ShieldCheck, MapPin } from "lucide-react";
import { ContactsData, UserEmergencySettings } from "@/types/emergency";

interface EmergencyModalProps {
  isOpen: boolean;
  onClose: () => void;
  contacts: ContactsData;
  settings: UserEmergencySettings;
}

export default function EmergencyModal({
  isOpen,
  onClose,
  contacts,
  settings,
}: EmergencyModalProps) {
  const [copiedLoc, setCopiedLoc] = React.useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const topNumbers = [
    {
      key: "police",
      title: "Police Emergency",
      number: contacts.police?.phone || "100",
      desc: "Crime, immediate protection, violent threat",
      color: "from-blue-600 to-indigo-700",
      icon: Siren,
      tag: "100 (ERSS)",
    },
    {
      key: "ambulance",
      title: "Ambulance Medical",
      number: contacts.ambulance?.phone || "108",
      desc: "Accident trauma, critical ambulance dispatch",
      color: "from-red-600 to-rose-700",
      icon: HeartPulse,
      tag: "108 (EMS)",
    },
    {
      key: "womenSafety",
      title: "Women Safety Helpline",
      number: contacts.womenSafety?.phone || "1091",
      desc: "Harassment, eve-teasing, night distress",
      color: "from-purple-600 to-violet-700",
      icon: ShieldCheck,
      tag: "1091 (24/7)",
    },
    {
      key: "campusSecurity",
      title: "LPU Campus Security Control",
      number: contacts.campusSecurity?.phone || "+911824517000",
      desc: "Campus 24/7 Rapid Action Force & main gates",
      color: "from-amber-600 to-orange-700",
      icon: ShieldAlert,
      tag: "Campus Dispatch",
    },
  ];

  const fullLocation = [
    settings.hostelBlock,
    settings.roomNumber ? `Room ${settings.roomNumber}` : "",
    "Lovely Professional University, Phagwara, Punjab 144411",
  ]
    .filter(Boolean)
    .join(", ");

  const handleCopyLocation = async () => {
    try {
      await navigator.clipboard.writeText(fullLocation);
      setCopiedLoc(true);
      setTimeout(() => setCopiedLoc(false), 2000);
    } catch (e) {
      console.warn(e);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/85 backdrop-blur-md p-3 sm:p-4 animate-in fade-in duration-200">
      <div
        className="w-full max-w-lg bg-graphite-900 border border-red-500/30 rounded-3xl p-5 sm:p-6 shadow-2xl space-y-4 max-h-[92vh] overflow-y-auto"
        role="dialog"
        aria-modal="true"
        aria-labelledby="sos-title"
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-graphite-700">
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-3.5 w-3.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emergency opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emergency"></span>
            </span>
            <div>
              <h2 id="sos-title" className="text-lg font-black tracking-wide text-soft-white uppercase flex items-center gap-2">
                Rapid SOS Hotline
              </h2>
              <p className="text-xs text-soft-muted">Instant 1-tap connection to emergency dispatch</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-soft-muted hover:text-white rounded-full bg-graphite-800 border border-graphite-700 active:scale-95 transition-all"
            aria-label="Close SOS"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Current Student Location Quick Copy */}
        <div className="bg-graphite-800/80 rounded-2xl p-3 border border-graphite-700 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <MapPin className="w-4 h-4 text-calm shrink-0" />
            <div className="min-w-0">
              <span className="text-[11px] font-semibold text-soft-muted uppercase block">
                Your Registered Hostel Location
              </span>
              <p className="text-xs text-soft-white font-medium truncate">
                {fullLocation}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleCopyLocation}
            className="shrink-0 px-2.5 py-1.5 rounded-xl bg-graphite-700 hover:bg-graphite-650 text-[11px] font-semibold text-calm border border-graphite-600 flex items-center gap-1 active:scale-95 transition-all"
          >
            {copiedLoc ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>

        {/* Top 4 Rapid Action Call Buttons */}
        <div className="space-y-3">
          {topNumbers.map((item) => {
            const Icon = item.icon;
            const cleanPhone = item.number.replace(/[^\d+]/g, "");
            return (
              <a
                key={item.key}
                href={`tel:${cleanPhone}`}
                className={`w-full min-h-[64px] rounded-2xl p-4 flex items-center justify-between text-white bg-gradient-to-r ${item.color} shadow-lg shadow-black/40 hover:brightness-110 active:scale-[0.98] transition-all group border border-white/10`}
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center shrink-0 shadow-inner">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-left">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm tracking-wide">
                        {item.title}
                      </span>
                      <span className="text-[10px] uppercase font-mono font-bold px-1.5 py-0.5 rounded-md bg-black/30 text-white/90">
                        {item.tag}
                      </span>
                    </div>
                    <span className="text-xs text-white/80 block line-clamp-1 mt-0.5">
                      {item.desc}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0 bg-white/20 px-3.5 py-2 rounded-xl group-hover:bg-white/30 transition-colors">
                  <PhoneCall className="w-4 h-4 animate-bounce" />
                  <span className="font-extrabold text-sm font-mono">CALL</span>
                </div>
              </a>
            );
          })}
        </div>

        {/* 24/7 Guarantee Footer */}
        <p className="text-center text-[11px] text-soft-muted pt-1">
          Calls are direct cellular links. No internet connection is needed once numbers are loaded.
        </p>
      </div>
    </div>
  );
}

