
import React from 'react';
import { VitalRecord, MedicalDocument, Medication } from './types';

export const MOCK_VITALS: VitalRecord[] = [
  { timestamp: '08:00', heartRate: 72, systolic: 120, diastolic: 80, oxygen: 98 },
  { timestamp: '10:00', heartRate: 75, systolic: 122, diastolic: 82, oxygen: 99 },
  { timestamp: '12:00', heartRate: 85, systolic: 125, diastolic: 85, oxygen: 98 },
  { timestamp: '14:00', heartRate: 80, systolic: 118, diastolic: 78, oxygen: 97 },
  { timestamp: '16:00', heartRate: 78, systolic: 121, diastolic: 81, oxygen: 99 },
  { timestamp: '18:00', heartRate: 74, systolic: 119, diastolic: 79, oxygen: 98 },
  { timestamp: '20:00', heartRate: 70, systolic: 120, diastolic: 80, oxygen: 98 },
];

export const MOCK_RECORDS: MedicalDocument[] = [
  {
    id: '1',
    name: 'Annual Wellness Checkup',
    date: '2024-05-15',
    type: 'General',
    provider: 'Dr. Sarah Smith',
    summary: 'Patient in good health. Vitamin D slightly low. Recommended supplement.'
  },
  {
    id: '2',
    name: 'Blood Lipid Panel',
    date: '2024-04-10',
    type: 'Lab Result',
    provider: 'City Lab Corp',
    summary: 'Cholesterol levels within normal range. HDL is excellent.'
  },
  {
    id: '3',
    name: 'Chest X-Ray',
    date: '2024-02-28',
    type: 'Radiology',
    provider: 'Northside Imaging',
    summary: 'Clear lungs. No abnormalities detected in thoracic cavity.'
  }
];

export const MOCK_MEDICATIONS: Medication[] = [
  {
    id: 'm1',
    name: 'Lisinopril',
    dosage: '10mg',
    frequency: 'Once daily',
    startDate: '2024-01-10',
    status: 'active'
  },
  {
    id: 'm2',
    name: 'Atorvastatin',
    dosage: '20mg',
    frequency: 'Once nightly',
    startDate: '2024-03-05',
    status: 'active'
  },
  {
    id: 'm3',
    name: 'Amoxicillin',
    dosage: '500mg',
    frequency: 'Three times daily',
    startDate: '2024-05-01',
    endDate: '2024-05-11',
    status: 'completed'
  },
  {
    id: 'm4',
    name: 'Vitamin D3',
    dosage: '2000 IU',
    frequency: 'Once daily',
    startDate: '2023-11-20',
    status: 'active'
  }
];
