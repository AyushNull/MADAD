"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import { useEmergencyState } from "@/hooks/useEmergencyState";
import { useLateNight } from "@/hooks/useLateNight";
import {
  Settings as SettingsIcon,
  Moon,
  HardDrive,
  RotateCcw,
  ShieldCheck,
  Building,
  User,
  Phone,
  Save,
  Check,
  Download,
  Info,
} from "lucide-react";

export default function SettingsPage() {
  const {
    contacts,
    settings,
    cacheTime,
    isOffline,
    updateSettings,
    updateContact,
    resetToFactoryDefaults,
  } = useEmergencyState();

  const [savedSuccess, setSavedSuccess] = useState(false);
  const [hostelBlock, setHostelBlock] = useState(settings.hostelBlock || "BH-3 (Boys Hostel)");
  const [roomNumber, setRoomNumber] = useState(settings.roomNumber || "");
  const [studentName, setStudentName] = useState(settings.studentName || "");
  const [customWardenPhone, setCustomWardenPhone] = useState(
    contacts.warden?.phone || "+919876543210"
  );
  const [customGuardPhone, setCustomGuardPhone] = useState(
    contacts.guard?.phone || "+919876543211"
  );

  const { isLateNight, currentTimeStr } = useLateNight(settings.force2AMMode);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings({
      hostelBlock,
      roomNumber,
      studentName,
    });

    if (customWardenPhone) {
      updateContact("warden", { phone: customWardenPhone, message: customWardenPhone });
    }
    if (customGuardPhone) {
      updateContact("guard", { phone: customGuardPhone, message: customGuardPhone });
    }

    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  const lpuHostelOptions = [
    "BH-1 (Boys Hostel 1)",
    "BH-2 (Boys Hostel 2)",
    "BH-3 (Boys Hostel 3)",
    "BH-4 (Boys Hostel 4)",
    "BH-5 (Boys Hostel 5)",
    "BH-6 (Boys Hostel 6)",
    "BH-7 (Boys Hostel 7)",
    "BH-8 (Boys Hostel 8)",
    "GH-1 (Girls Hostel 1)",
    "GH-2 (Girls Hostel 2)",
    "GH-3 (Girls Hostel 3)",
    "GH-4 (Girls Hostel 4)",
    "GH-5 (Girls Hostel 5)",
    "GH-6 (Girls Hostel 6)",
    "Uni-Apartments (Block 32)",
    "Day Scholar / Off-Campus",
  ];

  return (
    <div className="space-y-5">
      <Navbar
        isOffline={isOffline}
        isLateNight={isLateNight}
        onToggleLateNight={() =>
          updateSettings({ force2AMMode: !settings.force2AMMode })
        }
      />

      {/* Header */}
      <div>
        <h1 className="text-xl font-black text-soft-white tracking-tight flex items-center gap-2">
          <SettingsIcon className="w-5 h-5 text-calm" />
          App Settings &amp; Personalization
        </h1>
        <p className="text-xs text-soft-muted mt-0.5">
          Configure your hostel details, offline cache, and emergency preferences
        </p>
      </div>

      {/* Form: Student Hostel Details */}
      <form
        onSubmit={handleSave}
        className="rounded-3xl bg-graphite-800 border border-graphite-700/80 p-5 shadow-xl space-y-4"
      >
        <div className="flex items-center justify-between border-b border-graphite-700 pb-3">
          <h2 className="text-sm font-extrabold uppercase tracking-wide text-soft-white flex items-center gap-2">
            <Building className="w-4 h-4 text-calm" />
            Hostel &amp; Room Details
          </h2>
          <span className="text-[11px] text-calm bg-calm/10 px-2 py-0.5 rounded-md font-mono">
            Auto-fills SMS
          </span>
        </div>

        <div className="space-y-3">
          {/* Hostel Block Selection */}
          <div>
            <label htmlFor="hostel-block-select" className="block text-xs font-semibold text-soft-muted mb-1.5">
              Select Your Hostel Block
            </label>
            <select
              id="hostel-block-select"
              value={hostelBlock}
              onChange={(e) => setHostelBlock(e.target.value)}
              className="w-full h-12 px-3 rounded-xl bg-graphite-900 border border-graphite-700 text-soft-white text-sm focus:border-calm focus:outline-none"
            >
              {lpuHostelOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Room Number */}
            <div>
              <label htmlFor="room-number-input" className="block text-xs font-semibold text-soft-muted mb-1.5">
                Room Number
              </label>
              <input
                id="room-number-input"
                type="text"
                value={roomNumber}
                onChange={(e) => setRoomNumber(e.target.value)}
                placeholder="e.g. 412, BH-3"
                className="w-full h-12 px-3 rounded-xl bg-graphite-900 border border-graphite-700 text-soft-white text-sm focus:border-calm focus:outline-none"
              />
            </div>

            {/* Student Name */}
            <div>
              <label htmlFor="student-name-input" className="block text-xs font-semibold text-soft-muted mb-1.5">
                Your Name / Reg No. (Optional)
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-soft-muted" />
                <input
                  id="student-name-input"
                  type="text"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder="e.g. Ayush (12003456)"
                  className="w-full h-12 pl-9 pr-3 rounded-xl bg-graphite-900 border border-graphite-700 text-soft-white text-sm focus:border-calm focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Custom Warden & Guard Numbers */}
          <div className="pt-2 border-t border-graphite-750 space-y-3">
            <p className="text-xs font-bold text-soft-white">
              Hostel Specific Direct Phone Numbers:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="warden-phone-input" className="block text-[11px] font-semibold text-soft-muted mb-1">
                  Block Warden Direct Phone
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-soft-muted" />
                  <input
                    id="warden-phone-input"
                    type="tel"
                    value={customWardenPhone}
                    onChange={(e) => setCustomWardenPhone(e.target.value)}
                    placeholder="+919876543210"
                    className="w-full h-11 pl-9 pr-3 rounded-xl bg-graphite-900 border border-graphite-700 text-soft-white text-xs font-mono focus:border-calm focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="guard-phone-input" className="block text-[11px] font-semibold text-soft-muted mb-1">
                  Ground Guard / Desk Phone
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-soft-muted" />
                  <input
                    id="guard-phone-input"
                    type="tel"
                    value={customGuardPhone}
                    onChange={(e) => setCustomGuardPhone(e.target.value)}
                    placeholder="+919876543211"
                    className="w-full h-11 pl-9 pr-3 rounded-xl bg-graphite-900 border border-graphite-700 text-soft-white text-xs font-mono focus:border-calm focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="w-full h-12 rounded-2xl bg-calm hover:bg-calm-dark text-graphite-950 font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-calm/20 transition-all active:scale-[0.98]"
          >
            {savedSuccess ? (
              <>
                <Check className="w-4 h-4 text-emerald-950 font-black" />
                <span>Settings Saved to Local Storage!</span>
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                <span>Save Emergency Profile</span>
              </>
            )}
          </button>
        </div>
      </form>

      {/* 2 AM Mode Toggle Section */}
      <section 
        aria-label="2 AM calming night mode settings"
        className="rounded-3xl bg-graphite-800 border border-graphite-700/80 p-5 shadow-xl space-y-3"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-purple-950/80 border border-calm/30 flex items-center justify-center text-calm shrink-0">
              <Moon className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-soft-white">
                2 AM Mode (Always Active Override)
              </h2>
              <p className="text-xs text-soft-muted">
                Current clock: {currentTimeStr || "Night cycle"}. Auto-activates 10 PM – 6 AM.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() =>
              updateSettings({ force2AMMode: !settings.force2AMMode })
            }
            aria-pressed={settings.force2AMMode}
            className={`w-14 h-8 rounded-full transition-colors p-1 relative ${
              settings.force2AMMode ? "bg-calm" : "bg-graphite-700"
            }`}
          >
            <div
              className={`w-6 h-6 rounded-full bg-graphite-950 transition-transform ${
                settings.force2AMMode ? "translate-x-6" : "translate-x-0"
              }`}
            />
          </button>
        </div>
      </section>

      {/* Offline Storage Status */}
      <section 
        aria-label="Offline cache status"
        className="rounded-3xl bg-graphite-800 border border-graphite-700/80 p-5 shadow-xl space-y-4"
      >
        <div className="flex items-center justify-between border-b border-graphite-700 pb-3">
          <div className="flex items-center gap-2">
            <HardDrive className="w-4 h-4 text-emerald-400" />
            <h2 className="text-sm font-bold text-soft-white">Offline Cache &amp; Storage</h2>
          </div>
          <span className="text-[11px] font-mono text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded-full border border-emerald-800">
            Active &amp; Ready
          </span>
        </div>

        <div className="text-xs text-soft-muted space-y-2 leading-relaxed">
          <p>
            All 9 core emergency numbers and hostel contacts are cached in your phone browser.
          </p>
          <div className="flex items-center justify-between py-1 border-t border-graphite-750">
            <span>Last Cache Timestamp:</span>
            <span className="font-mono text-soft-white">{cacheTime || "Just now"}</span>
          </div>
          <div className="flex items-center justify-between py-1 border-t border-graphite-750">
            <span>Offline Dialing:</span>
            <span className="text-emerald-400 font-semibold">100% Cellular Ready</span>
          </div>
        </div>

        <button
          type="button"
          onClick={resetToFactoryDefaults}
          className="w-full py-2.5 px-4 rounded-xl bg-graphite-750 hover:bg-graphite-700 border border-graphite-600 text-xs font-bold text-soft-white flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
        >
          <RotateCcw className="w-3.5 h-3.5 text-calm" />
          <span>Reset All Numbers to Official LPU Defaults</span>
        </button>
      </section>

      {/* Privacy Guarantee */}
      <section 
        aria-label="Privacy guarantee"
        className="rounded-3xl bg-graphite-850 border border-graphite-750 p-5 space-y-2 text-xs text-soft-muted"
      >
        <div className="flex items-center gap-2 text-soft-white font-bold">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>Privacy-First Architecture</span>
        </div>
        <p className="leading-relaxed">
          GET HELP requires no user account, no password, no tracking, and no external analytics. Your hostel block and room numbers are stored purely on your personal device (in localStorage).
        </p>
      </section>
    </div>
  );
}

