import React, { useState, useMemo } from 'react';
import { Student, AttendanceRecord, AttendanceStatus } from '../types';

interface AttendanceProps {
  students: Student[];
  attendance: AttendanceRecord[];
}

const Attendance: React.FC<AttendanceProps> = ({ students, attendance }) => {
  const todayStr = new Date().toISOString().split('T')[0];
  const [searchQuery, setSearchQuery] = useState('');
  
  const [attendanceStatus, setAttendanceStatus] = useState<Record<string, AttendanceStatus>>(() => {
    const initialStatus: Record<string, AttendanceStatus> = {};
    const todaysRecords = attendance.filter(a => a.date === todayStr);
    students.forEach(student => {
      const record = todaysRecords.find(r => r.studentId === student.id);
      initialStatus[student.id] = record ? record.status : AttendanceStatus.Absent;
    });
    return initialStatus;
  });

  const handleStatusChange = (studentId: string, status: AttendanceStatus) => {
    setAttendanceStatus(prev => ({...prev, [studentId]: status }));
  };
  
  const filteredStudents = useMemo(() => {
    return students.filter(student =>
      student.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [students, searchQuery]);

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <div className="flex flex-col md:flex-row justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4 md:mb-0">Mark Attendance for {todayStr}</h2>
        <div className="w-full md:w-auto flex space-x-2">
            <input
                type="text"
                placeholder="Search students..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full md:w-64 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button className="px-4 py-2 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 transition-colors">
                Save
            </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Student</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Course</th>
              <th scope="col" className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredStudents.map(student => (
              <tr key={student.id}>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-10 w-10">
                      <img className="h-10 w-10 rounded-full object-cover" src={student.avatar} alt={student.name} />
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-gray-900">{student.name}</div>
                      <div className="text-sm text-gray-500">{student.id}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{student.course}</td>
                <td className="px-6 py-4 whitespace-nowrap text-center">
                   <div className="flex items-center justify-center space-x-2">
                        <button 
                            onClick={() => handleStatusChange(student.id, AttendanceStatus.Present)}
                            className={`px-3 py-1 text-sm font-semibold rounded-full transition-colors ${attendanceStatus[student.id] === AttendanceStatus.Present ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-700 hover:bg-green-200'}`}
                        >
                            Present
                        </button>
                         <button 
                            onClick={() => handleStatusChange(student.id, AttendanceStatus.Absent)}
                            className={`px-3 py-1 text-sm font-semibold rounded-full transition-colors ${attendanceStatus[student.id] === AttendanceStatus.Absent ? 'bg-red-500 text-white' : 'bg-gray-200 text-gray-700 hover:bg-red-200'}`}
                        >
                            Absent
                        </button>
                   </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Attendance;
