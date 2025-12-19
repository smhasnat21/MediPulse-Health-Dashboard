
export interface VitalRecord {
  timestamp: string;
  heartRate: number;
  systolic: number;
  diastolic: number;
  oxygen: number;
}

export interface MedicalDocument {
  id: string;
  name: string;
  date: string;
  type: 'Lab Result' | 'Prescription' | 'Radiology' | 'General';
  provider: string;
  summary: string;
}

export interface Medication {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  startDate: string;
  endDate?: string;
  status: 'active' | 'completed' | 'on-hold';
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
  timestamp: Date;
}

export enum AppSection {
  Dashboard = 'dashboard',
  Records = 'records',
  Medications = 'medications',
  Assistant = 'assistant',
  Profile = 'profile'
}
