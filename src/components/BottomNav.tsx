"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LifeBuoy, Users, HelpCircle, Settings } from "lucide-react";

export default function BottomNav() {
  const pathname = usePathname();

  const navItems = [
    {
      name: "Home",
      path: "/",
      icon: LifeBuoy,
      label: "Situations",
    },
    {
      name: "Contacts",
      path: "/contacts",
      icon: Users,
      label: "All Numbers",
    },
    {
      name: "Info",
      path: "/info",
      icon: HelpCircle,
      label: "Who Solves",
    },
    {
      name: "Settings",
      path: "/settings",
      icon: Settings,
      label: "Settings",
    },
  ];

  return (
    <nav 
      aria-label="Main Navigation"
      className="fixed bottom-0 left-0 right-0 z-30 bg-graphite-900/95 backdrop-blur-lg border-t border-graphite-700/80 safe-area-pb"
    >
      <div className="max-w-md mx-auto grid grid-cols-4 h-16 px-1">
        {navItems.map((item) => {
          const isActive = pathname === item.path;
          const Icon = item.icon;

          return (
            <Link
              key={item.path}
              href={item.path}
              className={`flex flex-col items-center justify-center gap-1 select-none transition-all duration-150 relative ${
                isActive
                  ? "text-emergency font-bold"
                  : "text-soft-muted hover:text-soft-white font-medium"
              }`}
            >
              <div
                className={`w-9 h-7 rounded-xl flex items-center justify-center transition-all ${
                  isActive ? "bg-emergency/15 text-emergency scale-110" : ""
                }`}
              >
                <Icon className="w-5 h-5" />
              </div>
              <span className="text-[11px] tracking-tight">{item.name}</span>
              {isActive && (
                <span className="absolute bottom-1 w-5 h-0.5 bg-emergency rounded-full" />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

