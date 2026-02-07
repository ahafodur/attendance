
export interface User {
  id: string;
  name: string;
  email: string;
  role: 'employee' | 'admin';
  photoUrl?: string;
  office: string;
}

export interface AttendanceRecord {
  id: string;
  userId: string;
  staffName: string;
  clockIn: string; // ISO string
  clockOut?: string; // ISO string
  location: string;
  latitude: number;
  longitude: number;
  remarks?: string;
  photoBase64?: string;
}

export interface GeoLocation {
  latitude: number;
  longitude: number;
  accuracy: number;
}

export enum AppScreen {
  SPLASH = 'SPLASH',
  LOGIN = 'LOGIN',
  DASHBOARD = 'DASHBOARD',
  CLOCK_IN = 'CLOCK_IN',
  SETTINGS = 'SETTINGS',
  REPORT = 'REPORT'
}
