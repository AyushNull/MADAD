"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Siren,
  MapPin,
  PhoneCall,
  Navigation,
  CheckCircle2,
  AlertTriangle,
  Building,
  User,
  Volume2,
  VolumeX,
  ExternalLink,
  RotateCcw,
  Clock,
  Radio
} from "lucide-react";

interface SOSAlert {
  id: string;
  timestamp: string;
  studentName: string;
  studentPhone: string;
  hostelBlock: string;
  roomNumber: string;
  situation: string;
  department: "ambulance" | "security" | "warden" | "police";
  targetAuthority: string;
  status: "pending" | "en_route" | "resolved";
  coords?: {
    lat: number;
    lng: number;
    accuracy: number;
  };
}

const STORAGE_KEY = "get_help_active_sos_alerts";

export default function AdminPortalPage() {
  const [alerts, setAlerts] = useState<SOSAlert[]>([]);
  const [deptFilter, setDeptFilter] = useState<string>("all");
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [audioCtx, setAudioCtx] = useState<AudioContext | null>(null);

  // Play ambulance siren tone via Web Audio API
  const playSiren = () => {
    if (!soundEnabled) return;
    try {
      const AudioClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioClass) return;
      const ctx = audioCtx || new AudioClass();
      if (!audioCtx) setAudioCtx(ctx);
      if (ctx.state === "suspended") ctx.resume();

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sawtooth";

      const now = ctx.currentTime;
      // Dual-tone siren: 880Hz -> 660Hz
      osc.frequency.setValueAtTime(880, now);
      osc.frequency.setValueAtTime(660, now + 0.35);
      osc.frequency.setValueAtTime(880, now + 0.70);
      osc.frequency.setValueAtTime(660, now + 1.05);

      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 1.4);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 1.4);
    } catch (e) {
      console.warn("Audio siren note:", e);
    }
  };

  const loadAlerts = () => {
    if (typeof window !== "undefined") {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          setAlerts(JSON.parse(raw));
        } else {
          // Mock data
          const initialData: SOSAlert[] = [
            {
              id: "SOS-MOCK-1",
              timestamp: new Date(Date.now() - 2 * 60 * 1000).toISOString(),
              studentName: "Rahul Verma (12104523)",
              studentPhone: "+919876543210",
              hostelBlock: "BH-3 (Boys Hostel 3)",
              roomNumber: "412",
              situation: "Medical Emergency (Ambulance Requested)",
              department: "ambulance",
              targetAuthority: "Uni-Hospital Emergency Care (108)",
              status: "pending",
              coords: { lat: 31.25364, lng: 75.70371, accuracy: 5 }
            },
            {
              id: "SOS-MOCK-2",
              timestamp: new Date(Date.now() - 12 * 60 * 1000).toISOString(),
              studentName: "Simran Kaur (12019482)",
              studentPhone: "+919876543211",
              hostelBlock: "GH-2 (Girls Hostel 2)",
              roomNumber: "208",
              situation: "Women Safety & Night Transit Escort",
              department: "security",
              targetAuthority: "Women Safety Cell (1091)",
              status: "en_route",
              coords: { lat: 31.25510, lng: 75.70620, accuracy: 7 }
            }
          ];
          setAlerts(initialData);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(initialData));
        }
      } catch (e) {
        console.warn(e);
      }
    }
  };

  useEffect(() => {
    loadAlerts();

    // BroadcastChannel sync
    let channel: BroadcastChannel | null = null;
    if (typeof window !== "undefined" && "BroadcastChannel" in window) {
      channel = new BroadcastChannel("get_help_sos_channel");
      channel.onmessage = (event) => {
        if (event.data?.type === "NEW_SOS_ALERT") {
          setAlerts((prev) => [event.data.alert, ...prev]);
          playSiren();
        } else if (event.data?.type === "STATUS_UPDATE") {
          setAlerts((prev) =>
            prev.map((a) =>
              a.id === event.data.id ? { ...a, status: event.data.status } : a
            )
          );
        }
      };
    }

    const interval = setInterval(loadAlerts, 15000);
    return () => {
      clearInterval(interval);
      if (channel) channel.close();
    };
  }, [soundEnabled]);

  const updateStatus = (id: string, newStatus: "pending" | "en_route" | "resolved") => {
    const next = alerts.map((a) => (a.id === id ? { ...a, status: newStatus } : a));
    setAlerts(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      if ("BroadcastChannel" in window) {
        new BroadcastChannel("get_help_sos_channel").postMessage({
          type: "STATUS_UPDATE",
          id,
          status: newStatus
        });
      }
    } catch (e) {}
  };

  const simulateIncoming = () => {
    const newAlert: SOSAlert = {
      id: "SOS-" + Date.now(),
      timestamp: new Date().toISOString(),
      studentName: "Ayush Raj (12003456)",
      studentPhone: "+919876543210",
      hostelBlock: "BH-3 (Boys Hostel 3)",
      roomNumber: "412",
      situation: "🚨 CRITICAL: High Fever & Sudden Collapse (Ambulance Called)",
      department: "ambulance",
      targetAuthority: "Uni-Hospital Trauma Center (108)",
      status: "pending",
      coords: {
        lat: 31.25364 + (Math.random() - 0.5) * 0.0003,
        lng: 75.70371 + (Math.random() - 0.5) * 0.0003,
        accuracy: 4
      }
    };

    const next = [newAlert, ...alerts];
    setAlerts(next);
    playSiren();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      if ("BroadcastChannel" in window) {
        new BroadcastChannel("get_help_sos_channel").postMessage({
          type: "NEW_SOS_ALERT",
          alert: newAlert
        });
      }
    } catch (e) {}
  };

  const filteredAlerts = alerts.filter((a) => {
    if (deptFilter === "all") return true;
    return a.department === deptFilter;
  });

  const activeCount = alerts.filter((a) => a.status === "pending").length;
  const enRouteCount = alerts.filter((a) => a.status === "en_route").length;

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-3xl bg-graphite-800 border border-graphite-700 shadow-2xl">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-emergency/20 border border-emergency/40 flex items-center justify-center text-emergency shrink-0 animate-pulseGlow">
            <Radio className="w-6 h-6 animate-spin" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-black text-soft-white tracking-tight">
                LPU DISPATCH CONSOLE
              </h1>
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-emergency/20 text-emergency border border-emergency/30 animate-pulse">
                LIVE
              </span>
            </div>
            <p className="text-xs text-calm font-medium">
              Ambulance Drivers • Security RAF • Warden Control Room
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSoundEnabled(!soundEnabled)}
            className={`px-3 py-1.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition-all ${
              soundEnabled
                ? "bg-calm/20 text-calm border-calm/40"
                : "bg-graphite-700 text-soft-muted border-graphite-600"
            }`}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            <span>Siren: {soundEnabled ? "ON" : "MUTED"}</span>
          </button>

          <button
            type="button"
            onClick={simulateIncoming}
            className="px-3.5 py-1.5 rounded-xl bg-emergency hover:bg-emergency-hover text-white text-xs font-bold shadow-md shadow-emergency/30 flex items-center gap-1.5 transition-all active:scale-95"
          >
            <Siren className="w-4 h-4" />
            <span>Simulate Incoming Call</span>
          </button>

          <Link
            href="/"
            className="px-3 py-1.5 rounded-xl bg-graphite-700 hover:bg-graphite-650 text-soft-white border border-graphite-600 text-xs font-bold flex items-center gap-1.5"
          >
            <span>Student App</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* KPI Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-4 rounded-2xl bg-graphite-800 border border-graphite-700">
          <span className="text-[11px] font-bold uppercase tracking-wider text-soft-muted block">
            Pending Calls
          </span>
          <span className="text-2xl font-black text-emergency font-mono">{activeCount}</span>
        </div>
        <div className="p-4 rounded-2xl bg-graphite-800 border border-graphite-700">
          <span className="text-[11px] font-bold uppercase tracking-wider text-soft-muted block">
            Ambulance En Route
          </span>
          <span className="text-2xl font-black text-amber-400 font-mono">{enRouteCount}</span>
        </div>
        <div className="p-4 rounded-2xl bg-graphite-800 border border-graphite-700">
          <span className="text-[11px] font-bold uppercase tracking-wider text-soft-muted block">
            Target Sector
          </span>
          <span className="text-sm font-bold text-soft-white truncate block mt-1">
            BH-3 &amp; Uni-Hospital
          </span>
        </div>
        <div className="p-4 rounded-2xl bg-graphite-800 border border-graphite-700">
          <span className="text-[11px] font-bold uppercase tracking-wider text-soft-muted block">
            Avg Dispatch Time
          </span>
          <span className="text-2xl font-black text-emerald-400 font-mono">2.5 min</span>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        <button
          type="button"
          onClick={() => setDeptFilter("all")}
          className={`shrink-0 px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-all ${
            deptFilter === "all"
              ? "bg-calm text-graphite-950 border-calm"
              : "bg-graphite-800 text-soft-muted border-graphite-700"
          }`}
        >
          All Calls ({alerts.length})
        </button>
        <button
          type="button"
          onClick={() => setDeptFilter("ambulance")}
          className={`shrink-0 px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-all ${
            deptFilter === "ambulance"
              ? "bg-emergency text-white border-emergency"
              : "bg-graphite-800 text-soft-muted border-graphite-700"
          }`}
        >
          🚑 Ambulance &amp; Uni-Hospital
        </button>
        <button
          type="button"
          onClick={() => setDeptFilter("security")}
          className={`shrink-0 px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-all ${
            deptFilter === "security"
              ? "bg-amber-500 text-graphite-950 border-amber-500"
              : "bg-graphite-800 text-soft-muted border-graphite-700"
          }`}
        >
          🛡️ Campus Security RAF
        </button>
      </div>

      {/* Stream List */}
      <div className="space-y-4">
        {filteredAlerts.length === 0 ? (
          <div className="p-10 rounded-3xl bg-graphite-800 border border-graphite-700 text-center space-y-3">
            <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
            <h3 className="text-base font-bold text-soft-white">All Clear</h3>
            <p className="text-xs text-soft-muted">
              No pending emergency alerts right now.
            </p>
          </div>
        ) : (
          filteredAlerts.map((alert) => {
            const lat = alert.coords?.lat || 31.25364;
            const lng = alert.coords?.lng || 75.70371;
            const mapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;

            return (
              <article
                key={alert.id}
                className={`p-5 rounded-3xl bg-graphite-800 border transition-all shadow-xl space-y-4 ${
                  alert.status === "pending"
                    ? "border-red-500/60 bg-red-950/20"
                    : alert.status === "en_route"
                    ? "border-amber-500/60 bg-amber-950/20"
                    : "border-graphite-700 opacity-70"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="text-base font-extrabold text-soft-white leading-snug">
                      {alert.situation}
                    </h2>
                    <div className="flex items-center gap-2 mt-1">
                      <span
                        className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-md ${
                          alert.status === "pending"
                            ? "bg-red-500/20 text-red-400 border border-red-500/40 animate-pulse"
                            : alert.status === "en_route"
                            ? "bg-amber-500/20 text-amber-400 border border-amber-500/40"
                            : "bg-emerald-500/20 text-emerald-400 border border-emerald-500/40"
                        }`}
                      >
                        {alert.status.toUpperCase()}
                      </span>
                      <span className="text-xs text-calm font-medium">
                        Target: {alert.targetAuthority}
                      </span>
                    </div>
                  </div>
                  <span className="text-[11px] font-mono text-soft-muted bg-graphite-900 px-2.5 py-1 rounded-lg border border-graphite-700 shrink-0">
                    {new Date(alert.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </span>
                </div>

                {/* Details Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 p-3 rounded-2xl bg-graphite-900/90 border border-graphite-700/80 text-xs">
                  <div>
                    <span className="text-[10px] font-bold text-calm uppercase block">Caller</span>
                    <span className="font-semibold text-soft-white">{alert.studentName}</span>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-calm uppercase block">Exact Location</span>
                    <span className="font-semibold text-soft-white">
                      {alert.hostelBlock} • Room {alert.roomNumber}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-calm uppercase block">GPS Coordinates</span>
                    <span className="font-mono text-sky-400 font-semibold">
                      {lat.toFixed(5)}°N, {lng.toFixed(5)}°E
                    </span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[46px] rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-emerald-950/40 transition-all active:scale-95"
                  >
                    <Navigation className="w-4 h-4" />
                    <span>Open in Google Maps Navigation</span>
                  </a>

                  <a
                    href={`tel:${alert.studentPhone.replace(/[^\d+]/g, "")}`}
                    className="min-h-[46px] rounded-xl bg-graphite-700 hover:bg-graphite-650 text-soft-white border border-graphite-600 font-bold text-xs flex items-center justify-center gap-2 transition-all active:scale-95"
                  >
                    <PhoneCall className="w-4 h-4" />
                    <span>Call Student ({alert.studentPhone})</span>
                  </a>

                  {alert.status === "pending" && (
                    <button
                      type="button"
                      onClick={() => updateStatus(alert.id, "en_route")}
                      className="min-h-[46px] rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-all active:scale-95"
                    >
                      <span>🚑 Mark En Route</span>
                    </button>
                  )}

                  {alert.status === "en_route" && (
                    <button
                      type="button"
                      onClick={() => updateStatus(alert.id, "resolved")}
                      className="min-h-[46px] rounded-xl bg-calm hover:bg-calm-dark text-graphite-950 font-bold text-xs flex items-center justify-center gap-1.5 transition-all active:scale-95"
                    >
                      <span>✅ Mark Resolved</span>
                    </button>
                  )}

                  {alert.status === "resolved" && (
                    <div className="min-h-[46px] rounded-xl bg-graphite-750 border border-graphite-700 text-soft-muted text-xs font-semibold flex items-center justify-center">
                      Case Completed
                    </div>
                  )}
                </div>
              </article>
            );
          })
        )}
      </div>
    </div>
  );
}

