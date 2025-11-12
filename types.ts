export enum UserRole {
  Student = 'Student',
  Teacher = 'Teacher',
  Admin = 'Admin',
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  course?: string; // For students
}

export enum AttendanceStatus {
  Present = 'Present',
  Absent = 'Absent',
}

export interface AttendanceRecord {
  studentId: string;
  date: string; // YYYY-MM-DD
  status: AttendanceStatus;
}

export interface Student {
  id: string;
  name: string;
  avatar: string;
  course: string;
}

export enum Page {
    Dashboard = 'dashboard',
    Attendance = 'attendance',
    QRScanner = 'qr-scanner',
    Reports = 'reports',
    Profile = 'profile',
}
