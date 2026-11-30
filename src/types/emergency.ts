export type ContactCategory = 'hostel' | 'security' | 'medical' | 'police' | 'safety' | 'emergency';

export interface EmergencyContact {
  id: string;
  name: string;
  position: string;
  block?: string;
  solves: string;
  phone: string;
  message?: string;
  category: ContactCategory;
  priority?: number;
  available?: string;
}

export type ContactsData = Record<string, EmergencyContact>;

export interface EmergencySituation {
  id: string;
  title: string;
  subtitle: string;
  category: 'medical' | 'threat' | 'fire' | 'hostel' | 'police' | 'women';
  icon: string;
  primaryContactKey: string;
  secondaryContactKey?: string;
  colorScheme: 'red' | 'purple' | 'amber' | 'blue' | 'rose';
  urgentTips: string[];
}

export interface UserEmergencySettings {
  hostelBlock: string;
  roomNumber: string;
  studentName: string;
  emergencyContactPersonal: string;
  force2AMMode: boolean;
  hapticFeedback: boolean;
}

