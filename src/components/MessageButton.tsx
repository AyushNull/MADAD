"use client";

import React, { useState } from "react";
import { MessageSquare, Send, MessageCircle, Copy, Check, X } from "lucide-react";

interface MessageButtonProps {
  phone: string;
  name: string;
  defaultText: string;
  className?: string;
  size?: "lg" | "md" | "sm";
}

export default function MessageButton({
  phone,
  name,
  defaultText,
  className = "",
  size = "lg",
}: MessageButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  // Clean phone numbers: remove spaces, dashes, ensure valid format
  const digitsOnly = phone.replace(/[^\d]/g, "");
  // For WhatsApp, international code without +: if starts with 91, ok. If 10 digits (India), prepend 91.
  const waNumber =
    digitsOnly.length === 10
      ? `91${digitsOnly}`
      : digitsOnly.startsWith("91")
      ? digitsOnly
      : digitsOnly;

  const encodedMessage = encodeURIComponent(defaultText);

  // iOS uses &body=, Android/others use ?body=
  const isIOS =
    typeof navigator !== "undefined" &&
    /iPad|iPhone|iPod/.test(navigator.userAgent);
  const smsUrl = `sms:${phone}${isIOS ? "&" : "?"}body=${encodedMessage}`;
  const waUrl = `https://wa.me/${waNumber}?text=${encodedMessage}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(defaultText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      console.warn(e);
    }
  };

  const sizeStyles = {
    lg: "h-14 px-5 text-sm font-semibold min-h-[56px]",
    md: "h-12 px-4 text-xs font-semibold min-h-[48px]",
    sm: "h-10 px-3 text-xs font-medium min-h-[40px]",
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label={`Send SOS message to ${name}`}
        className={`inline-flex items-center justify-center gap-2 rounded-2xl bg-graphite-750 hover:bg-graphite-700 active:bg-graphite-650 text-soft-white border border-graphite-600 transition-all duration-150 select-none ${sizeStyles[size]} ${className}`}
      >
        <MessageSquare className={size === "sm" ? "w-4 h-4" : "w-5 h-5 text-calm"} />
        <span>Message</span>
      </button>

      {/* Message Modal Sheet */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div
            className="w-full max-w-md bg-graphite-800 border border-graphite-600 rounded-3xl p-5 shadow-2xl space-y-4"
            role="dialog"
            aria-modal="true"
          >
            {/* Header */}
            <div className="flex items-center justify-between pb-2 border-b border-graphite-700">
              <div>
                <h3 className="text-base font-bold text-soft-white">
                  Send SOS Message
                </h3>
                <p className="text-xs text-soft-muted">To: {name} ({phone})</p>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-2 text-soft-muted hover:text-white rounded-full bg-graphite-700/60"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Message preview */}
            <div className="bg-graphite-900/90 rounded-2xl p-3.5 border border-graphite-700">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-calm block mb-1">
                Pre-Filled Emergency Text
              </span>
              <p className="text-xs text-soft-white/90 leading-relaxed font-mono">
                &ldquo;{defaultText}&rdquo;
              </p>
            </div>

            {/* Dispatch Options */}
            <div className="space-y-2.5 pt-1">
              {/* SMS Dispatch */}
              <a
                href={smsUrl}
                className="w-full min-h-[52px] flex items-center justify-between px-4 py-3 rounded-2xl bg-blue-600/90 hover:bg-blue-600 text-white font-medium shadow-md transition-all active:scale-[0.98]"
              >
                <div className="flex items-center gap-3">
                  <Send className="w-5 h-5" />
                  <div className="text-left">
                    <span className="block text-sm font-bold">Send Direct SMS</span>
                    <span className="block text-[11px] opacity-80">Works with zero internet</span>
                  </div>
                </div>
                <span className="text-xs font-semibold bg-white/20 px-2.5 py-1 rounded-full">
                  1 Tap
                </span>
              </a>

              {/* WhatsApp Dispatch */}
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[52px] flex items-center justify-between px-4 py-3 rounded-2xl bg-emerald-600/90 hover:bg-emerald-600 text-white font-medium shadow-md transition-all active:scale-[0.98]"
              >
                <div className="flex items-center gap-3">
                  <MessageCircle className="w-5 h-5" />
                  <div className="text-left">
                    <span className="block text-sm font-bold">Send via WhatsApp</span>
                    <span className="block text-[11px] opacity-80">Instantly connects on chat</span>
                  </div>
                </div>
                <span className="text-xs font-semibold bg-white/20 px-2.5 py-1 rounded-full">
                  wa.me
                </span>
              </a>

              {/* Copy Fallback */}
              <button
                type="button"
                onClick={handleCopy}
                className="w-full min-h-[46px] flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl bg-graphite-700 hover:bg-graphite-650 text-soft-white border border-graphite-600 transition-all text-xs font-semibold active:scale-[0.98]"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span className="text-emerald-400">Copied to Clipboard!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-calm" />
                    <span>Copy Text to Paste Anywhere</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

