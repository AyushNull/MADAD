"use client";

import React, { useState } from "react";
import {
  HeartPulse,
  ShieldAlert,
  Flame,
  KeyRound,
  ShieldCheck,
  BadgeAlert,
  Info,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { EmergencySituation, ContactsData } from "@/types/emergency";
import CallButton from "./CallButton";
import MessageButton from "./MessageButton";

interface SituationCardProps {
  situation: EmergencySituation;
  contacts: ContactsData;
  emergencyMessageText: string;
}

export default function SituationCard({
  situation,
  contacts,
  emergencyMessageText,
}: SituationCardProps) {
  const [showTips, setShowTips] = useState(false);

  const primaryContact = contacts[situation.primaryContactKey] || {
    name: "Campus Emergency Support",
    position: "Duty Officer",
    phone: "100",
    solves: "Immediate response",
  };

  const secondaryContact = situation.secondaryContactKey
    ? contacts[situation.secondaryContactKey]
    : null;

  // Icon mapping
  const renderIcon = () => {
    const props = { className: "w-7 h-7" };
    switch (situation.icon) {
      case "HeartPulse":
        return <HeartPulse {...props} className="w-7 h-7 text-red-400" />;
      case "ShieldAlert":
        return <ShieldAlert {...props} className="w-7 h-7 text-purple-400" />;
      case "Flame":
        return <Flame {...props} className="w-7 h-7 text-orange-400" />;
      case "KeyRound":
        return <KeyRound {...props} className="w-7 h-7 text-amber-400" />;
      case "ShieldCheck":
        return <ShieldCheck {...props} className="w-7 h-7 text-pink-400" />;
      case "BadgeAlert":
      default:
        return <BadgeAlert {...props} className="w-7 h-7 text-blue-400" />;
    }
  };

  const schemeBorders = {
    red: "border-red-900/60 hover:border-red-600/80 focus-within:border-red-500",
    purple: "border-purple-900/60 hover:border-purple-500/80 focus-within:border-purple-500",
    amber: "border-amber-900/60 hover:border-amber-500/80 focus-within:border-amber-500",
    rose: "border-pink-900/60 hover:border-pink-500/80 focus-within:border-pink-500",
    blue: "border-blue-900/60 hover:border-blue-500/80 focus-within:border-blue-500",
  };

  return (
    <article
      className={`relative rounded-3xl bg-graphite-800 border ${schemeBorders[situation.colorScheme]} p-5 shadow-xl transition-all duration-200 flex flex-col justify-between`}
    >
      <div>
        {/* Header with Icon and Situation Info */}
        <div className="flex items-start gap-3.5 mb-3">
          <div className="w-14 h-14 rounded-2xl bg-graphite-900/90 border border-graphite-700 flex items-center justify-center shrink-0 shadow-inner">
            {renderIcon()}
          </div>
          <div className="min-w-0 flex-1">
            <h2 className="text-lg font-black text-soft-white tracking-tight leading-tight">
              {situation.title}
            </h2>
            <p className="text-xs text-soft-muted mt-0.5 line-clamp-2">
              {situation.subtitle}
            </p>
          </div>
        </div>

        {/* Primary Contact Resolution Info */}
        <div className="bg-graphite-850/80 rounded-2xl p-3 border border-graphite-700/80 mb-4">
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="text-[11px] font-bold text-calm uppercase tracking-wider">
              Primary Responder
            </span>
            <span className="text-[10px] font-mono font-medium px-2 py-0.5 rounded-full bg-graphite-700/80 text-soft-muted">
              {primaryContact.available || "24/7 Active"}
            </span>
          </div>
          <div className="text-sm font-bold text-soft-white truncate">
            {primaryContact.name}
          </div>
          <div className="text-xs text-soft-muted truncate">
            {primaryContact.position}
          </div>
          <div className="text-[11px] text-soft-muted/90 mt-1 italic line-clamp-2">
            Solves: {primaryContact.solves}
          </div>
        </div>
      </div>

      {/* Action Buttons: 1-Tap CALL (Huge) + MESSAGE */}
      <div className="space-y-2.5">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <CallButton
            phone={primaryContact.phone}
            name={primaryContact.name}
            variant="emergency"
            size="lg"
            className="sm:col-span-2 w-full text-base font-extrabold"
            label={`CALL ${primaryContact.phone}`}
          />
          <MessageButton
            phone={primaryContact.message || primaryContact.phone}
            name={primaryContact.name}
            defaultText={emergencyMessageText}
            size="lg"
            className="w-full"
          />
        </div>

        {/* Secondary Contact Fast Link if available */}
        {secondaryContact && (
          <div className="flex items-center justify-between px-3 py-2 bg-graphite-900/60 rounded-xl border border-graphite-750 text-xs">
            <span className="text-soft-muted truncate">
              Backup: <strong className="text-soft-white">{secondaryContact.name}</strong>
            </span>
            <a
              href={`tel:${secondaryContact.phone.replace(/[^\d+]/g, "")}`}
              className="text-calm hover:text-white font-bold ml-2 underline underline-offset-2 shrink-0 font-mono"
            >
              Call {secondaryContact.phone}
            </a>
          </div>
        )}

        {/* Urgent Tips Accordion */}
        {situation.urgentTips?.length > 0 && (
          <div className="pt-1">
            <button
              type="button"
              onClick={() => setShowTips(!showTips)}
              className="w-full flex items-center justify-between text-[11px] text-soft-muted hover:text-soft-white py-1 font-medium transition-colors"
            >
              <span className="flex items-center gap-1">
                <Info className="w-3.5 h-3.5 text-calm" />
                Emergency guidance &amp; protocol
              </span>
              {showTips ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>
            {showTips && (
              <ul className="mt-2 space-y-1.5 p-3 rounded-xl bg-graphite-900/90 border border-graphite-700/80 text-xs text-soft-white/90">
                {situation.urgentTips.map((tip, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emergency shrink-0 mt-1.5" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

