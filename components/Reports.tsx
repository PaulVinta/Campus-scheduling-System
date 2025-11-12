import React, { useMemo, useState } from 'react';
import { AttendanceRecord, Student, AttendanceStatus } from '../types';
import { generateAttendanceSummary } from '../services/geminiService';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

interface ReportsProps {
  attendance: AttendanceRecord[];
  students: Student[];
}

const Reports: React.FC<ReportsProps> = ({ attendance, students }) => {
  const [aiSummary, setAiSummary] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const weeklyData = useMemo(() => {
    const data: { date: string, present: number, absent: number }[] = [];
    for (let i = 6; i >= 0; i--) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        const dateStr = d.toISOString().split('T')[0];
        const dailyRecords = attendance.filter(a => a.date === dateStr);
        data.push({
            date: dateStr,
            present: dailyRecords.filter(a => a.status === AttendanceStatus.Present).length,
            absent: dailyRecords.filter(a => a.status === AttendanceStatus.Absent).length,
        });
    }
    return data;
  }, [attendance]);

  const overallData = useMemo(() => {
    const present = attendance.filter(a => a.status === AttendanceStatus.Present).length;
    const absent = attendance.filter(a => a.status === AttendanceStatus.Absent).length;
    return [
        { name: 'Present', value: present },
        { name: 'Absent', value: absent },
    ];
  }, [attendance]);

  const COLORS = ['#10B981', '#EF4444'];

  const handleGenerateSummary = async () => {
    setIsLoading(true);
    setAiSummary('');
    const summary = await generateAttendanceSummary(weeklyData);
    setAiSummary(summary);
    setIsLoading(false);
  };
  
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-4 md:mb-0">Attendance Reports</h2>
        <div className="flex space-x-2">
            {/* Dummy filters */}
            <input type="date" className="px-3 py-2 border border-gray-300 rounded-md"/>
            <button className="px-4 py-2 bg-gray-200 text-gray-700 font-semibold rounded-md hover:bg-gray-300">Export CSV</button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Weekly Attendance Trend</h3>
            <div style={{ width: '100%', height: 300 }}>
                <ResponsiveContainer>
                    <BarChart data={weeklyData.map(d => ({...d, name: new Date(d.date).toLocaleDateString('en-US', {weekday: 'short'})}))}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="present" name="Present" fill="#34D399" />
                        <Bar dataKey="absent" name="Absent" fill="#F87171" />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Overall Status</h3>
             <div style={{ width: '100%', height: 300 }}>
                <ResponsiveContainer>
                    <PieChart>
                        <Pie data={overallData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label>
                            {overallData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                        </Pie>
                        <Tooltip />
                        <Legend />
                    </PieChart>
                </ResponsiveContainer>
            </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold text-gray-800">AI-Generated Summary</h3>
          <button 
            onClick={handleGenerateSummary}
            disabled={isLoading}
            className="px-4 py-2 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 disabled:bg-blue-300 transition-colors flex items-center"
          >
            {isLoading && <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>}
            {isLoading ? 'Generating...' : 'Generate Summary'}
          </button>
        </div>
        {aiSummary ? (
            <p className="text-gray-600 leading-relaxed">{aiSummary}</p>
        ) : (
            <p className="text-gray-500 italic">Click "Generate Summary" to get an AI-powered analysis of the recent attendance data.</p>
        )}
      </div>

    </div>
  );
};

export default Reports;
