
import React from 'react';
import { AttendanceRecord, User } from '../types';
import { FileText, Printer, Map as MapIcon, Download, Search } from 'lucide-react';
import { formatDateTime } from '../services/utils';

interface ReportScreenProps {
  records: AttendanceRecord[];
  user: User;
}

const ReportScreen: React.FC<ReportScreenProps> = ({ records, user }) => {
  if (user.role !== 'admin') {
    return (
      <div className="flex flex-col items-center justify-center p-20 text-red-500">
        <FileText className="w-16 h-16 mb-4 opacity-20" />
        <p className="font-bold">Access Denied</p>
        <p className="text-[9pt]">Only administrators can generate reports.</p>
      </div>
    );
  }

  const handlePrint = () => {
    window.print();
  };

  const openOnMap = (lat: number, lng: number) => {
    window.open(`https://www.google.com/maps?q=${lat},${lng}`, '_blank');
  };

  return (
    <div className="space-y-6 print:p-0">
      <div className="flex items-center justify-between mb-8 print:hidden">
        <div>
          <h2 className="text-lg font-bold text-blue-900">Attendance Report</h2>
          <p className="text-[9pt] text-gray-500">Comprehensive log of all staff activity</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={handlePrint}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-[9pt] transition-all"
          >
            <Printer className="w-4 h-4" /> Print Report
          </button>
          <button className="flex items-center gap-2 border border-gray-300 hover:bg-gray-50 px-4 py-2 rounded text-[9pt] transition-all">
            <Download className="w-4 h-4" /> Export CSV
          </button>
        </div>
      </div>

      <div className="hidden print:block text-center mb-8">
         <h1 className="text-xl font-bold">DUR AHAFO REGION - ATTENDANCE REPORT</h1>
         <p className="text-[10pt]">Generated on: {new Date().toLocaleString()}</p>
      </div>

      <div className="overflow-x-auto border border-gray-300 shadow-sm">
        <table className="w-full text-left border-collapse min-w-[800px]">
          <thead className="bg-gray-100 border-b border-gray-300 text-[9pt]">
            <tr>
              <th className="p-3 font-bold border-r border-gray-300">Date Stamp</th>
              <th className="p-3 font-bold border-r border-gray-300">Name of Staff</th>
              <th className="p-3 font-bold border-r border-gray-300">Login Time</th>
              <th className="p-3 font-bold border-r border-gray-300">Location</th>
              <th className="p-3 font-bold border-r border-gray-300">Closing Time</th>
              <th className="p-3 font-bold">Remarks</th>
              <th className="p-3 font-bold print:hidden">GPS</th>
            </tr>
          </thead>
          <tbody className="text-[9pt]">
            {records.length > 0 ? (
              records.map(r => (
                <tr key={r.id} className="border-b border-gray-200 hover:bg-gray-50 transition-colors">
                  <td className="p-3 border-r border-gray-200 whitespace-nowrap">
                    {new Date(r.clockIn).toLocaleDateString('en-GB')}
                  </td>
                  <td className="p-3 border-r border-gray-200 font-bold">{r.staffName}</td>
                  <td className="p-3 border-r border-gray-200 font-mono text-blue-600">
                    {new Date(r.clockIn).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}
                  </td>
                  <td className="p-3 border-r border-gray-200">
                    <span className={`px-2 py-0.5 rounded-sm text-[8pt] ${r.location === 'Office' ? 'bg-teal-100 text-teal-800' : 'bg-orange-100 text-orange-800'}`}>
                      {r.location}
                    </span>
                  </td>
                  <td className="p-3 border-r border-gray-200 font-mono text-teal-600">
                    {r.clockOut ? new Date(r.clockOut).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }) : '--:--'}
                  </td>
                  <td className="p-3 max-w-[200px] truncate italic text-gray-500">{r.remarks || 'None'}</td>
                  <td className="p-3 print:hidden">
                    {r.location !== 'Office' && (
                      <button 
                        onClick={() => openOnMap(r.latitude, r.longitude)}
                        className="text-blue-500 hover:text-blue-700 flex items-center gap-1 transition-all hover:scale-105"
                        title="Locate on Map"
                      >
                        <MapIcon className="w-4 h-4" />
                        <span className="text-[8pt]">Map</span>
                      </button>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={7} className="p-12 text-center text-gray-400 bg-gray-50 italic">
                  No attendance data recorded yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 print:hidden">
        <div className="p-4 bg-blue-50 border border-blue-200 rounded">
          <p className="text-[8pt] text-blue-600 uppercase font-bold">Total Staff Entries</p>
          <p className="text-2xl font-bold">{records.length}</p>
        </div>
        <div className="p-4 bg-teal-50 border border-teal-200 rounded">
          <p className="text-[8pt] text-teal-600 uppercase font-bold">Office Presence</p>
          <p className="text-2xl font-bold">{records.filter(r => r.location === 'Office').length}</p>
        </div>
        <div className="p-4 bg-gray-50 border border-gray-200 rounded">
          <p className="text-[8pt] text-gray-600 uppercase font-bold">Average Clock-In</p>
          <p className="text-2xl font-bold">08:42 AM</p>
        </div>
      </div>
    </div>
  );
};

export default ReportScreen;
