import { EmergencySituation } from "@/types/emergency";

export const SITUATIONS: EmergencySituation[] = [
  {
    id: "medical",
    title: "Medical Emergency",
    subtitle: "Sudden illness, trauma, high fever, fainting, injury",
    category: "medical",
    icon: "HeartPulse",
    primaryContactKey: "health",
    secondaryContactKey: "ambulance",
    colorScheme: "red",
    urgentTips: [
      "Keep patient lying down on their side if dizzy or vomiting.",
      "Uni-Hospital ambulance can dispatch directly inside campus.",
      "For critical emergencies outside campus, call 108 immediately."
    ]
  },
  {
    id: "safety",
    title: "Safety Threat & Security",
    subtitle: "Unauthorized entry, physical altercation, theft, prowler",
    category: "threat",
    icon: "ShieldAlert",
    primaryContactKey: "campusSecurity",
    secondaryContactKey: "guard",
    colorScheme: "purple",
    urgentTips: [
      "Lock your room door and stay inside.",
      "Share your exact block and floor in message.",
      "Campus RAF security arrives within 3-5 minutes."
    ]
  },
  {
    id: "women",
    title: "Women Safety & Harassment",
    subtitle: "Eve-teasing, stalking, feeling unsafe, harassment at night",
    category: "women",
    icon: "ShieldCheck",
    primaryContactKey: "womenSafety",
    secondaryContactKey: "campusSecurity",
    colorScheme: "rose",
    urgentTips: [
      "Head to the nearest 24/7 guard booth or well-lit main avenue.",
      "Women Helpline 1091 has direct liaison with campus girls' security.",
      "You can request an immediate security escort back to your hostel."
    ]
  },
  {
    id: "lockout",
    title: "Lockout / Hostel Issue",
    subtitle: "Locked out late night, room issues, urgent mentor assistance",
    category: "hostel",
    icon: "KeyRound",
    primaryContactKey: "warden",
    secondaryContactKey: "guard",
    colorScheme: "amber",
    urgentTips: [
      "Keep student ID card or UMS credentials ready.",
      "Hostel wardens and assistant wardens have master key sets.",
      "For night gate issues, contact block ground guard first."
    ]
  },
  {
    id: "police",
    title: "Police Emergency",
    subtitle: "Severe crime, road accident, extortion, immediate police intervention",
    category: "police",
    icon: "BadgeAlert",
    primaryContactKey: "police",
    secondaryContactKey: "policeStation",
    colorScheme: "blue",
    urgentTips: [
      "National Police ERSS 100/112 auto-locates your mobile tower signal.",
      "For off-campus disputes near Chaheru/Phagwara, call local station directly."
    ]
  },
  {
    id: "fire",
    title: "Fire & Gas Hazard",
    subtitle: "Smoke detection, electrical fire, LPG leak, chemical hazard",
    category: "fire",
    icon: "Flame",
    primaryContactKey: "fire",
    secondaryContactKey: "campusSecurity",
    colorScheme: "red",
    urgentTips: [
      "Trigger manual fire alarm glass on the floor corridor.",
      "Do not use elevators; use marked fire escape stairwells.",
      "Crawl low under smoke towards the open assembly ground."
    ]
  }
];

