import React from 'react';
import { User, AttendanceRecord, AttendanceStatus, UserRole } from '../types';

interface ProfileProps {
  user: User;
  attendance: AttendanceRecord[];
}

const Profile: React.FC<ProfileProps> = ({ user, attendance }) => {
    // For student role, filter attendance for their ID. Mocking student 's001' for this example.
    const userAttendance = user.role === UserRole.Student 
        ? attendance.filter(a => a.studentId === 's001').sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
        : [];
  
    return (
    <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="bg-blue-600 h-32"></div>
            <div className="p-6">
                <div className="flex items-end -mt-20">
                    <img src={user.avatar} alt={user.name} className="w-32 h-32 rounded-full object-cover border-4 border-white" />
                    <div className="ml-4">
                        <h2 className="text-3xl font-bold text-gray-800">{user.name}</h2>
                        <p className="text-gray-600">{user.role}</p>
                    </div>
                </div>

                <div className="mt-8 border-t border-gray-200 pt-6">
                    <h3 className="text-xl font-semibold text-gray-800 mb-4">Profile Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700">
                        <div><span className="font-semibold">User ID:</span> {user.id}</div>
                        <div><span className="font-semibold">Email:</span> {user.email}</div>
                        {user.course && <div><span className="font-semibold">Course:</span> {user.course}</div>}
                    </div>
                </div>

                {user.role === UserRole.Student && (
                    <div className="mt-8 border-t border-gray-200 pt-6">
                        <h3 className="text-xl font-semibold text-gray-800 mb-4">Attendance History</h3>
                        <ul className="space-y-3">
                            {userAttendance.slice(0, 7).map((record, index) => (
                                <li key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-md">
                                    <span className="font-medium text-gray-700">{new Date(record.date).toLocaleDateString('en-CA')}</span>
                                    <span className={`px-3 py-1 text-sm font-semibold rounded-full ${record.status === AttendanceStatus.Present ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                        {record.status}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>
        </div>
    </div>
  );
};

export default Profile;
