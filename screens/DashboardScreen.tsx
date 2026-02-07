
import React from 'react';
import { User, AttendanceRecord } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { Calendar, Clock, User as UserIcon } from 'lucide-react';
import { COLORS } from '../constants';

interface DashboardScreenProps {
  user: User;
  records: AttendanceRecord[];
}

const DashboardScreen: React.FC<DashboardScreenProps> = ({ user, records }) => {
  const userRecords = records.filter(r => r.userId === user.id);
  const totalDays = 22; // Assumption for monthly view
  const daysPresent = userRecords.length;
  
  // Calculate Punctuality (e.g., before 9:00 AM)
  const punctualDays = userRecords.filter(r => {
    const time = new Date(r.clockIn);
    return time.getHours() < 9 || (time.getHours() === 9 && time.getMinutes() === 0);
  }).length;

  // Calculate Early Closure (e.g., before 4:00 PM)
  const earlyClosures = userRecords.filter(r => {
    if (!r.clockOut) return false;
    const time = new Date(r.clockOut);
    return time.getHours() < 16;
  }).length;

  const dataAttendance = [
    { name: 'Present', value: daysPresent },
    { name: 'Absent', value: totalDays - daysPresent },
  ];

  const dataPunctuality = [
    { name: 'Punctual', value: punctualDays },
    { name: 'Late', value: daysPresent - punctualDays },
  ];

  const dataClosing = [
    { name: 'Closed Early', value: earlyClosures },
    { name: 'Full Shift', value: daysPresent - earlyClosures },
  ];

  const CHART_COLORS = [COLORS.ACCENT, '#e5e7eb'];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-blue-900">Personal Dashboard</h2>
          <p className="text-[9pt] text-gray-500">Overview of your attendance performance</p>
        </div>
        <div className="bg-blue-50 px-3 py-1 rounded-full text-blue-600 text-[8pt] font-bold">
          {new Date().toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Present Days Chart */}
        <div className="bg-gray-50 p-4 border border-gray-200 rounded-lg">
          <div className="flex items-center gap-2 mb-4">
            <Calendar className="w-4 h-4 text-blue-600" />
            <h3 className="font-bold text-[9pt]">Attendance Consistency</h3>
          </div>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={dataAttendance}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={70}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {dataAttendance.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="text-center mt-2">
            <span className="text-2xl font-bold">{daysPresent}</span>
            <span className="text-gray-400 text-[9pt]"> / {totalDays} Days</span>
          </div>
        </div>

        {/* Punctuality Chart */}
        <div className="bg-gray-50 p-4 border border-gray-200 rounded-lg">
          <div className="flex items-center gap-2 mb-4">
            <Clock className="w-4 h-4 text-teal-600" />
            <h3 className="font-bold text-[9pt]">Punctuality Rate</h3>
          </div>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={dataPunctuality}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={70}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {dataPunctuality.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="text-center mt-2">
            <span className="text-2xl font-bold">{punctualDays}</span>
            <span className="text-gray-400 text-[9pt]"> / {daysPresent} Punctual</span>
          </div>
        </div>

        {/* Early Closure Chart */}
        <div className="bg-gray-50 p-4 border border-gray-200 rounded-lg">
          <div className="flex items-center gap-2 mb-4">
            <UserIcon className="w-4 h-4 text-blue-900" />
            <h3 className="font-bold text-[9pt]">Closed Early</h3>
          </div>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={dataClosing}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={70}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {dataClosing.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === 0 ? '#f87171' : '#e5e7eb'} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="text-center mt-2">
            <span className="text-2xl font-bold">{earlyClosures}</span>
            <span className="text-gray-400 text-[9pt]"> / {daysPresent} Days</span>
          </div>
        </div>
      </div>

      <div className="mt-8">
        <h3 className="font-bold text-blue-900 mb-4">Recent Activity</h3>
        <div className="overflow-x-auto border border-gray-200">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-[9pt]">
              <tr>
                <th className="p-3 border-b">Date</th>
                <th className="p-3 border-b">Clock In</th>
                <th className="p-3 border-b">Clock Out</th>
                <th className="p-3 border-b">Location</th>
              </tr>
            </thead>
            <tbody className="text-[9pt]">
              {userRecords.slice(0, 5).map(r => (
                <tr key={r.id} className="hover:bg-gray-50">
                  <td className="p-3 border-b">{new Date(r.clockIn).toLocaleDateString()}</td>
                  <td className="p-3 border-b font-mono text-blue-600">{new Date(r.clockIn).toLocaleTimeString()}</td>
                  <td className="p-3 border-b font-mono text-teal-600">
                    {r.clockOut ? new Date(r.clockOut).toLocaleTimeString() : '--:--'}
                  </td>
                  <td className="p-3 border-b">
                    <span className={`px-2 py-0.5 rounded-full text-[8pt] ${r.location === 'Office' ? 'bg-teal-100 text-teal-700' : 'bg-gray-100 text-gray-700'}`}>
                      {r.location}
                    </span>
                  </td>
                </tr>
              ))}
              {userRecords.length === 0 && (
                <tr>
                  <td colSpan={4} className="p-8 text-center text-gray-400 italic">No attendance records found yet.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DashboardScreen;
