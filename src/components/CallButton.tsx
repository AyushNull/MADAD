"use client";

import React from "react";
import { PhoneCall } from "lucide-react";

interface CallButtonProps {
  phone: string;
  name?: string;
  size?: "lg" | "md" | "sm";
  variant?: "emergency" | "primary" | "secondary";
  className?: string;
  label?: string;
}

export default function CallButton({
  phone,
  name,
  size = "lg",
  variant = "emergency",
  className = "",
  label,
}: CallButtonProps) {
  const handleVibrate = () => {
    if (typeof window !== "undefined" && "vibrate" in navigator) {
      try {
        navigator.vibrate([60, 40, 60]);
      } catch (e) {
        // ignore if not supported
      }
    }
  };

  const cleanPhone = phone.replace(/[^\d+]/g, "");

  const sizeStyles = {
    lg: "h-14 px-6 text-base font-bold min-h-[56px]",
    md: "h-12 px-5 text-sm font-semibold min-h-[48px]",
    sm: "h-10 px-4 text-xs font-semibold min-h-[40px]",
  };

  const variantStyles = {
    emergency:
      "bg-gradient-to-r from-red-600 via-emergency to-red-600 text-white shadow-lg shadow-emergency/40 hover:brightness-110 active:scale-[0.98] border border-red-400/40 animate-pulseGlow",
    primary:
      "bg-calm hover:bg-calm-dark text-graphite-950 font-bold shadow-lg shadow-calm/25 active:scale-[0.98]",
    secondary:
      "bg-graphite-700 hover:bg-graphite-600 text-soft-white border border-graphite-600 active:scale-[0.98]",
  };

  return (
    <a
      href={`tel:${cleanPhone}`}
      onClick={handleVibrate}
      aria-label={`Call ${name || cleanPhone}`}
      className={`inline-flex items-center justify-center gap-2.5 rounded-2xl select-none transition-all duration-150 cursor-pointer ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
    >
      <PhoneCall className={size === "sm" ? "w-4 h-4" : "w-5 h-5"} />
      <span>{label || `CALL ${cleanPhone}`}</span>
    </a>
  );
}

