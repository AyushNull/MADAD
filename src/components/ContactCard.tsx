"use client";

import React from "react";
import {
  UserCheck,
  Shield,
  HeartPulse,
  Siren,
  Flame,
  Building,
  CheckCircle2,
  Clock,
  Sparkles,
} from "lucide-react";
import { EmergencyContact } from "@/types/emergency";
import CallButton from "./CallButton";
import MessageButton from "./MessageButton";

interface ContactCardProps {
  contactKey: string;
  contact: EmergencyContact;
  emergencyMessageText: string;
  isDetailed?: boolean;
}

export default function ContactCard({
  contact,
  emergencyMessageText,
  isDetailed = false,
}: ContactCardProps) {
  const getCategoryIcon = () => {
    switch (contact.category) {
      case "medical":
        return <HeartPulse className="w-5 h-5 text-red-400" />;
      case "police":
        return <Siren className="w-5 h-5 text-blue-400" />;
      case "security":
        return <Shield className="w-5 h-5 text-amber-400" />;
      case "emergency":
        return <Flame className="w-5 h-5 text-orange-400" />;
      case "safety":
        return <Sparkles className="w-5 h-5 text-pink-400" />;
      case "hostel":
      default:
        return <Building className="w-5 h-5 text-purple-400" />;
    }
  };

  return (
    <article className="rounded-3xl bg-graphite-800 border border-graphite-600/70 p-5 shadow-xl hover:border-graphite-500 transition-all flex flex-col justify-between">
      <div>
        {/* Top Header */}
        <div className="flex items-start justify-between gap-3 mb-2">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-graphite-900 border border-graphite-700 flex items-center justify-center shrink-0 shadow-inner">
              {getCategoryIcon()}
            </div>
            <div>
              <h3 className="text-base font-bold text-soft-white leading-snug">
                {contact.name}
              </h3>
              <p className="text-xs text-calm font-medium">
                {contact.position}
              </p>
            </div>
          </div>
          {contact.available && (
            <span className="shrink-0 text-[10px] font-mono font-bold text-emerald-400 bg-emerald-950/60 border border-emerald-800/60 px-2 py-0.5 rounded-full flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {contact.available}
            </span>
          )}
        </div>

        {/* Location / Block Badge if available */}
        {contact.block && (
          <div className="mb-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-graphite-900/80 border border-graphite-700 text-[11px] text-soft-muted">
            <Building className="w-3 h-3 text-calm" />
            <span>Coverage: <strong>{contact.block}</strong></span>
          </div>
        )}

        {/* Solves description */}
        <div className="bg-graphite-850/90 rounded-2xl p-3 border border-graphite-700/80 mb-4">
          <span className="text-[11px] font-bold uppercase tracking-wider text-soft-muted block mb-1 flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-calm" />
            What they can solve
          </span>
          <p className="text-xs text-soft-white/95 leading-relaxed font-sans">
            {contact.solves}
          </p>
        </div>

        {isDetailed && (
          <div className="text-[11px] text-soft-muted mb-3 flex items-center gap-2">
            <UserCheck className="w-3.5 h-3.5 text-calm" />
            <span>Direct Authority • Verified LPU Emergency Registry</span>
          </div>
        )}
      </div>

      {/* Buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
        <CallButton
          phone={contact.phone}
          name={contact.name}
          variant="emergency"
          size="lg"
          label={`Call ${contact.phone}`}
          className="w-full text-sm font-extrabold"
        />
        <MessageButton
          phone={contact.message || contact.phone}
          name={contact.name}
          defaultText={emergencyMessageText}
          size="lg"
          className="w-full"
        />
      </div>
    </article>
  );
}

