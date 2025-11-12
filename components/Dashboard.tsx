import React from 'react';
import { User, Student, AttendanceRecord, UserRole, AttendanceStatus } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface DashboardProps {
    user: User;
    students: Student[];
    attendance: AttendanceRecord[];
}

interface StatCardProps {
    title: string;
    value: string | number;
    icon: React.ReactNode;
    color: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon, color }) => (
    <div className="bg-white p-6 rounded-lg shadow-md flex items-center space-x-4">
        <div className={`p-3 rounded-full ${color}`}>
            {icon}
        </div>
        <div>
            <p className="text-sm font-medium text-gray-500">{title}</p>
            <p className="text-2xl font-bold text-gray-800">{value}</p>
        </div>
    </div>
);

const UsersIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-800" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.653-.124-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.653.124-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>;
const CheckCircleIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-800" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
const XCircleIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-800" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;


const Dashboard: React.FC<DashboardProps> = ({ user, students, attendance }) => {
    const todayStr = new Date().toISOString().split('T')[0];
    
    const todaysAttendance = attendance.filter(a => a.date === todayStr);
    const presentToday = todaysAttendance.filter(a => a.status === AttendanceStatus.Present).length;
    const absentToday = todaysAttendance.filter(a => a.status === AttendanceStatus.Absent).length;

    const studentAttendance = attendance.filter(a => a.studentId === 's001'); // Assuming logged in student is s001
    const studentPresentCount = studentAttendance.filter(a => a.status === AttendanceStatus.Present).length;
    const studentAbsentCount = studentAttendance.filter(a => a.status === AttendanceStatus.Absent).length;

    const getWeeklyData = () => {
        const data = [];
        for (let i = 6; i >= 0; i--) {
            const d = new Date();
            d.setDate(d.getDate() - i);
            const dateStr = d.toISOString().split('T')[0];
            const dayName = d.toLocaleDateString('en-US', { weekday: 'short' });

            const dailyRecords = attendance.filter(a => a.date === dateStr);
            data.push({
                name: dayName,
                Present: dailyRecords.filter(a => a.status === AttendanceStatus.Present).length,
                Absent: dailyRecords.filter(a => a.status === AttendanceStatus.Absent).length,
            });
        }
        return data;
    };
    const chartData = getWeeklyData();

    return (
        <div className="space-y-8">
            <h2 className="text-3xl font-bold text-gray-800">Welcome, {user.name}!</h2>
            
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {user.role !== UserRole.Student && (
                    <>
                        <StatCard title="Total Students" value={students.length} icon={<UsersIcon />} color="bg-blue-200" />
                        <StatCard title="Present Today" value={presentToday} icon={<CheckCircleIcon />} color="bg-green-200" />
                        <StatCard title="Absent Today" value={absentToday} icon={<XCircleIcon />} color="bg-red-200" />
                    </>
                )}
                {user.role === UserRole.Student && (
                     <>
                        <StatCard title="Overall Attendance" value={`${((studentPresentCount / (studentPresentCount + studentAbsentCount)) * 100).toFixed(0)}%`} icon={<CheckCircleIcon />} color="bg-green-200" />
                        <StatCard title="Days Attended" value={studentPresentCount} icon={<CheckCircleIcon />} color="bg-green-200" />
                        <StatCard title="Days Missed" value={studentAbsentCount} icon={<XCircleIcon />} color="bg-red-200" />
                    </>
                )}
            </div>

            {/* Attendance Chart */}
            <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">
                    {user.role === UserRole.Student ? "Your Weekly Attendance" : "Class Weekly Attendance"}
                </h3>
                <div style={{ width: '100%', height: 300 }}>
                    <ResponsiveContainer>
                        <BarChart data={chartData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Bar dataKey="Present" fill="#34D399" />
                            <Bar dataKey="Absent" fill="#F87171" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
