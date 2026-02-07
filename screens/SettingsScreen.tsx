
import React, { useState } from 'react';
import { User, AppScreen } from '../types';
import { UserPlus, Trash2, Key, LogOut, Save } from 'lucide-react';

interface SettingsScreenProps {
  user: User;
  staffList: User[];
  onUpdateStaff: (list: User[]) => void;
  onLogout: () => void;
}

const SettingsScreen: React.FC<SettingsScreenProps> = ({ user, staffList, onUpdateStaff, onLogout }) => {
  const [newStaffName, setNewStaffName] = useState('');
  const [newStaffEmail, setNewStaffEmail] = useState('');
  const [newStaffOffice, setNewStaffOffice] = useState('Ahafo Region');
  const [newPassword, setNewPassword] = useState('');
  const [showPwdForm, setShowPwdForm] = useState(false);

  const isAdmin = user.role === 'admin';

  const addStaff = () => {
    if (!newStaffName || !newStaffEmail) return;
    const newUser: User = {
      id: `staff-${Date.now()}`,
      name: newStaffName,
      email: newStaffEmail,
      office: newStaffOffice,
      role: 'employee'
    };
    onUpdateStaff([...staffList, newUser]);
    setNewStaffName('');
    setNewStaffEmail('');
  };

  const removeStaff = (id: string) => {
    onUpdateStaff(staffList.filter(s => s.id !== id));
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h2 className="text-lg font-bold text-blue-900">Profile & Settings</h2>
        <p className="text-[9pt] text-gray-500">Manage account and system configurations</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-gray-50 p-6 border border-gray-200">
          <h3 className="font-bold text-blue-600 mb-4 flex items-center gap-2">
            <UserPlus className="w-4 h-4" /> Personal Profile
          </h3>
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center overflow-hidden border-2 border-white shadow">
              {user.photoUrl ? (
                <img src={user.photoUrl} alt="Me" className="w-full h-full object-cover" />
              ) : (
                <span className="text-blue-600 font-bold text-xl">{user.name.charAt(0)}</span>
              )}
            </div>
            <div>
              <p className="font-bold">{user.name}</p>
              <p className="text-[8pt] text-gray-500">{user.email}</p>
              <button className="text-blue-600 text-[8pt] hover:underline mt-1">Update Photo</button>
            </div>
          </div>
          
          <div className="space-y-4">
            <button 
              onClick={() => setShowPwdForm(!showPwdForm)}
              className="flex items-center gap-2 text-[9pt] text-gray-600 hover:text-blue-600"
            >
              <Key className="w-4 h-4" /> Change Admin Password
            </button>
            {showPwdForm && (
              <div className="space-y-2 p-3 bg-white border border-gray-200">
                <input 
                  type="password" 
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="New Password"
                  className="w-full border border-gray-300 p-2 text-[10pt]"
                />
                <button className="bg-blue-600 text-white px-3 py-1 rounded text-[9pt]">Save Password</button>
              </div>
            )}
            <button 
              onClick={onLogout}
              className="flex items-center gap-2 text-[9pt] text-red-600 hover:text-red-700 font-bold"
            >
              <LogOut className="w-4 h-4" /> Sign Out from Device
            </button>
          </div>
        </div>

        {isAdmin && (
          <div className="bg-gray-50 p-6 border border-gray-200">
            <h3 className="font-bold text-blue-600 mb-4 flex items-center gap-2">
              <UserPlus className="w-4 h-4" /> Add Staff Member
            </h3>
            <div className="space-y-3">
              <input 
                value={newStaffName}
                onChange={(e) => setNewStaffName(e.target.value)}
                placeholder="Full Name"
                className="w-full border border-gray-300 p-2 text-[10pt] bg-white"
              />
              <input 
                value={newStaffEmail}
                onChange={(e) => setNewStaffEmail(e.target.value)}
                placeholder="Email Address"
                className="w-full border border-gray-300 p-2 text-[10pt] bg-white"
              />
              <select 
                value={newStaffOffice}
                onChange={(e) => setNewStaffOffice(e.target.value)}
                className="w-full border border-gray-300 p-2 text-[10pt] bg-white"
              >
                <option>Ahafo Region</option>
                <option>Western North</option>
                <option>Bono Region</option>
              </select>
              <button 
                onClick={addStaff}
                className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-2 rounded transition-all"
              >
                Register Staff
              </button>
            </div>
          </div>
        )}
      </div>

      {isAdmin && (
        <div className="mt-8">
          <h3 className="font-bold text-blue-900 mb-4">Staff Directory ({staffList.length})</h3>
          <div className="border border-gray-200 overflow-hidden">
            <table className="w-full text-left text-[9pt]">
              <thead className="bg-gray-100 font-bold">
                <tr>
                  <th className="p-3">Staff Name</th>
                  <th className="p-3">Office Location</th>
                  <th className="p-3">Email</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {staffList.map(s => (
                  <tr key={s.id} className="border-b hover:bg-gray-50">
                    <td className="p-3">{s.name}</td>
                    <td className="p-3 text-gray-500">{s.office}</td>
                    <td className="p-3 font-mono text-gray-400">{s.email}</td>
                    <td className="p-3 text-right">
                      <button 
                        onClick={() => removeStaff(s.id)}
                        className="text-red-400 hover:text-red-600 p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default SettingsScreen;
