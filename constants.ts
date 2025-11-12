import { User, UserRole, Student, AttendanceRecord, AttendanceStatus } from './types';

export const MOCK_USERS: User[] = [
  { id: 'admin01', name: 'Dr. Evelyn Reed', email: 'admin@school.edu', role: UserRole.Admin, avatar: 'https://picsum.photos/seed/admin/100' },
  { id: 'teacher01', name: 'Mr. David Chen', email: 'teacher@school.edu', role: UserRole.Teacher, avatar: 'https://picsum.photos/seed/teacher/100' },
  { id: 'student01', name: 'Alice Johnson', email: 'student@school.edu', role: UserRole.Student, avatar: 'https://picsum.photos/seed/student1/100', course: 'Computer Science' },
];

export const MOCK_STUDENTS: Student[] = [
  { id: 's001', name: 'Alice Johnson', avatar: 'https://picsum.photos/seed/student1/100', course: 'Computer Science' },
  { id: 's002', name: 'Bob Williams', avatar: 'https://picsum.photos/seed/student2/100', course: 'Physics' },
  { id: 's003', name: 'Charlie Brown', avatar: 'https://picsum.photos/seed/student3/100', course: 'Mathematics' },
  { id: 's004', name: 'Diana Miller', avatar: 'https://picsum.photos/seed/student4/100', course: 'Computer Science' },
  { id: 's005', name: 'Ethan Garcia', avatar: 'https://picsum.photos/seed/student5/100', course: 'Chemistry' },
  { id: 's006', name: 'Fiona Davis', avatar: 'https://picsum.photos/seed/student6/100', course: 'Biology' },
  { id: 's007', name: 'George Clark', avatar: 'https://picsum.photos/seed/student7/100', course: 'Physics' },
  { id: 's008', name: 'Hannah Lewis', avatar: 'https://picsum.photos/seed/student8/100', course: 'Mathematics' },
];

const today = new Date();
const formatDate = (date: Date) => date.toISOString().split('T')[0];

export const MOCK_ATTENDANCE: AttendanceRecord[] = [
    // Today's Data
    { studentId: 's001', date: formatDate(today), status: AttendanceStatus.Present },
    { studentId: 's002', date: formatDate(today), status: AttendanceStatus.Present },
    { studentId: 's003', date: formatDate(today), status: AttendanceStatus.Absent },
    { studentId: 's004', date: formatDate(today), status: AttendanceStatus.Present },
    { studentId: 's005', date: formatDate(today), status: AttendanceStatus.Present },
    { studentId: 's006', date: formatDate(today), status: AttendanceStatus.Absent },
    { studentId: 's007', date: formatDate(today), status: AttendanceStatus.Present },
    { studentId: 's008', date: formatDate(today), status: AttendanceStatus.Present },

    // Yesterday's Data
    ...MOCK_STUDENTS.map((student, i) => ({
        studentId: student.id,
        date: formatDate(new Date(today.getTime() - 1 * 24 * 60 * 60 * 1000)),
        status: i % 4 === 0 ? AttendanceStatus.Absent : AttendanceStatus.Present
    })),
    // Data from 2 days ago
    ...MOCK_STUDENTS.map((student, i) => ({
        studentId: student.id,
        date: formatDate(new Date(today.getTime() - 2 * 24 * 60 * 60 * 1000)),
        status: i % 5 === 0 ? AttendanceStatus.Absent : AttendanceStatus.Present
    })),
     // Data from 3 days ago
    ...MOCK_STUDENTS.map((student, i) => ({
        studentId: student.id,
        date: formatDate(new Date(today.getTime() - 3 * 24 * 60 * 60 * 1000)),
        status: AttendanceStatus.Present
    })),
    // Student 's001' specific history
    { studentId: 's001', date: formatDate(new Date(today.getTime() - 3 * 24 * 60 * 60 * 1000)), status: AttendanceStatus.Present },
    { studentId: 's001', date: formatDate(new Date(today.getTime() - 4 * 24 * 60 * 60 * 1000)), status: AttendanceStatus.Absent },
    { studentId: 's001', date: formatDate(new Date(today.getTime() - 5 * 24 * 60 * 60 * 1000)), status: AttendanceStatus.Present },
];
