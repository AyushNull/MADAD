"use client";

import { useState, useEffect } from "react";
import defaultContactsData from "@/data/contacts.json";
import { ContactsData, EmergencyContact, UserEmergencySettings } from "@/types/emergency";

const STORAGE_KEY_CONTACTS = "get_help_lpu_contacts_v1";
const STORAGE_KEY_SETTINGS = "get_help_lpu_settings_v1";
const STORAGE_KEY_CACHE_TIME = "get_help_lpu_cache_timestamp";

const DEFAULT_SETTINGS: UserEmergencySettings = {
  hostelBlock: "BH-3 (Boys Hostel)",
  roomNumber: "",
  studentName: "",
  emergencyContactPersonal: "",
  force2AMMode: false,
  hapticFeedback: true,
};

export function useEmergencyState() {
  const [contacts, setContacts] = useState<ContactsData>(defaultContactsData as unknown as ContactsData);
  const [settings, setSettings] = useState<UserEmergencySettings>(DEFAULT_SETTINGS);
  const [cacheTime, setCacheTime] = useState<string>("");
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [isOffline, setIsOffline] = useState<boolean>(false);

  useEffect(() => {
    // 1. Detect online / offline
    if (typeof window !== "undefined") {
      setIsOffline(!navigator.onLine);
      const handleOnline = () => setIsOffline(false);
      const handleOffline = () => setIsOffline(true);
      window.addEventListener("online", handleOnline);
      window.addEventListener("offline", handleOffline);

      // 2. Load contacts from localStorage or initialize with bundled json
      try {
        const savedContacts = localStorage.getItem(STORAGE_KEY_CONTACTS);
        if (savedContacts) {
          const parsed = JSON.parse(savedContacts);
          // Merge with default data in case new keys exist
          setContacts({ ...(defaultContactsData as unknown as ContactsData), ...parsed });
        } else {
          // Initialize cache with default data
          localStorage.setItem(STORAGE_KEY_CONTACTS, JSON.stringify(defaultContactsData));
          localStorage.setItem(STORAGE_KEY_CACHE_TIME, new Date().toISOString());
        }

        const savedTime = localStorage.getItem(STORAGE_KEY_CACHE_TIME);
        if (savedTime) {
          setCacheTime(new Date(savedTime).toLocaleString());
        } else {
          setCacheTime(new Date().toLocaleString());
        }

        const savedSettings = localStorage.getItem(STORAGE_KEY_SETTINGS);
        if (savedSettings) {
          setSettings({ ...DEFAULT_SETTINGS, ...JSON.parse(savedSettings) });
        }
      } catch (err) {
        console.warn("Storage access failed, using default bundled contacts", err);
      } finally {
        setIsLoaded(true);
      }

      return () => {
        window.removeEventListener("online", handleOnline);
        window.removeEventListener("offline", handleOffline);
      };
    }
  }, []);

  const updateContact = (key: string, updated: Partial<EmergencyContact>) => {
    setContacts((prev) => {
      const next = {
        ...prev,
        [key]: {
          ...prev[key],
          ...updated,
        },
      };
      if (typeof window !== "undefined") {
        try {
          localStorage.setItem(STORAGE_KEY_CONTACTS, JSON.stringify(next));
          const time = new Date().toISOString();
          localStorage.setItem(STORAGE_KEY_CACHE_TIME, time);
          setCacheTime(new Date(time).toLocaleString());
        } catch (e) {
          console.error(e);
        }
      }
      return next;
    });
  };

  const updateSettings = (partial: Partial<UserEmergencySettings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...partial };
      if (typeof window !== "undefined") {
        try {
          localStorage.setItem(STORAGE_KEY_SETTINGS, JSON.stringify(next));
        } catch (e) {
          console.error(e);
        }
      }
      return next;
    });
  };

  const resetToFactoryDefaults = () => {
    if (typeof window !== "undefined") {
      try {
        localStorage.removeItem(STORAGE_KEY_CONTACTS);
        localStorage.removeItem(STORAGE_KEY_SETTINGS);
        localStorage.setItem(STORAGE_KEY_CONTACTS, JSON.stringify(defaultContactsData));
        const time = new Date().toISOString();
        localStorage.setItem(STORAGE_KEY_CACHE_TIME, time);
        setCacheTime(new Date(time).toLocaleString());
        setContacts(defaultContactsData as unknown as ContactsData);
        setSettings(DEFAULT_SETTINGS);
      } catch (e) {
        console.error(e);
      }
    }
  };

  // Helper to construct one-tap pre-filled emergency SMS / WhatsApp text
  const generateEmergencyMessage = (situationTitle: string) => {
    const loc = [settings.hostelBlock, settings.roomNumber ? `Room ${settings.roomNumber}` : ""]
      .filter(Boolean)
      .join(", ") || "LPU Campus Hostel";
    const nameStr = settings.studentName ? ` - ${settings.studentName}` : "";

    return `I need help. Situation: ${situationTitle}. Location: ${loc}${nameStr}. Please respond immediately.`;
  };

  return {
    contacts,
    settings,
    cacheTime,
    isLoaded,
    isOffline,
    updateContact,
    updateSettings,
    resetToFactoryDefaults,
    generateEmergencyMessage,
  };
}

