"use client";

import { useState, useEffect } from "react";

export function useLateNight(forceOverride?: boolean) {
  const [isLateNight, setIsLateNight] = useState<boolean>(false);
  const [currentTimeStr, setCurrentTimeStr] = useState<string>("");

  useEffect(() => {
    const checkTime = () => {
      const now = new Date();
      const hours = now.getHours();
      // Late night defined as 10:00 PM (22) to 5:59 AM (5)
      const late = hours >= 22 || hours < 6;
      setIsLateNight(forceOverride ?? late);
      setCurrentTimeStr(
        now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      );
    };

    checkTime();
    const interval = setInterval(checkTime, 30000); // Check every 30s
    return () => clearInterval(interval);
  }, [forceOverride]);

  return {
    isLateNight: forceOverride ?? isLateNight,
    currentTimeStr,
  };
}

