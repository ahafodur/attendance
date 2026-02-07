
import React, { useState, useEffect } from 'react';
import { User, AttendanceRecord, GeoLocation } from '../types';
import { GEOFENCE_CONFIG } from '../constants';
import { getDistance, formatDateTime } from '../services/utils';
import { MapPin, Camera, Clock, CheckCircle, Info, AlertTriangle } from 'lucide-react';
import CameraView from '../components/CameraView';

interface ClockInScreenProps {
  user: User;
  staffList: User[];
  location: GeoLocation | null;
  locationError: string | null;
  onSuccess: (record: AttendanceRecord) => void;
  existingRecords: AttendanceRecord[];
}

const ClockInScreen: React.FC<ClockInScreenProps> = ({ user, staffList, location, locationError, onSuccess, existingRecords }) => {
  const [selectedStaffName, setSelectedStaffName] = useState(user.role === 'admin' ? '' : user.name);
  const [photo, setPhoto] = useState<string | null>(null);
  const [remarks, setRemarks] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Check if already clocked in today
  const today = new Date().toDateString();
  const todayRecord = existingRecords.find(r => 
    r.userId === (user.role === 'admin' ? 'self' : user.id) && 
    new Date(r.clockIn).toDateString() === today
  );

  const dist = location ? getDistance(location.latitude, location.longitude, GEOFENCE_CONFIG.CENTER_LAT, GEOFENCE_CONFIG.CENTER_LNG) : 999;
  const isInside = dist <= GEOFENCE_CONFIG.RADIUS_METERS;
  const canClock = (isInside || user.role === 'admin') && !!photo && (user.role === 'admin' ? !!selectedStaffName : true);

  const handleAction = async () => {
    if (!canClock) return;
    
    setIsProcessing(true);
    // Simulate slight processing delay
    setTimeout(() => {
      const now = new Date().toISOString();
      const newRecord: AttendanceRecord = {
        id: `rec-${Date.now()}`,
        userId: user.role === 'admin' ? 'admin-id' : user.id,
        staffName: user.role === 'admin' ? selectedStaffName : user.name,
        clockIn: now,
        location: isInside ? 'Office' : 'Remote/Field',
        latitude: location?.latitude || 0,
        longitude: location?.longitude || 0,
        remarks: remarks || undefined,
        photoBase64: photo || undefined
      };
      
      onSuccess(newRecord);
      setSuccessMsg("Attendance logged successfully");
      setIsProcessing(false);
      setPhoto(null);
      setRemarks('');
      
      setTimeout(() => setSuccessMsg(null), 3000);
    }, 1000);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-bold text-blue-900">Attendance Register</h2>
        <div className="flex items-center gap-2 text-[9pt]">
          <Clock className="w-4 h-4 text-blue-600" />
          <span className="font-mono">{new Date().toLocaleTimeString()}</span>
        </div>
      </div>

      {successMsg && (
        <div className="mb-4 p-4 bg-teal-50 border border-teal-200 text-teal-700 rounded flex items-center gap-2 animate-bounce">
          <CheckCircle className="w-5 h-5" />
          {successMsg}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div className="space-y-1">
            <label className="text-[9pt] text-gray-500">Name of Staff</label>
            {user.role === 'admin' ? (
              <select 
                value={selectedStaffName}
                onChange={(e) => setSelectedStaffName(e.target.value)}
                className="w-full border border-gray-300 p-2 text-[10pt] bg-white"
              >
                <option value="">-- Select Staff Member --</option>
                {staffList.map(s => <option key={s.id} value={s.name}>{s.name}</option>)}
              </select>
            ) : (
              <input 
                type="text" 
                readOnly 
                value={user.name}
                className="w-full border border-gray-200 bg-gray-50 p-2 text-[10pt] text-gray-600"
              />
            )}
          </div>

          <div className="space-y-1">
            <label className="text-[9pt] text-gray-500">Current Geolocation</label>
            <div className={`p-3 border ${locationError ? 'border-red-200 bg-red-50' : 'border-gray-200 bg-gray-50'} flex flex-col gap-1`}>
              <div className="flex items-center gap-2">
                <MapPin className={`w-4 h-4 ${isInside ? 'text-teal-500' : 'text-red-500'}`} />
                <span className="text-[9pt] font-bold">
                  {locationError ? 'GPS Error' : (isInside ? 'Office Location' : 'Outside Office Zone')}
                </span>
              </div>
              {location && (
                <span className="text-[8pt] text-gray-400 font-mono">
                  {location.latitude.toFixed(6)}, {location.longitude.toFixed(6)} (±{location.accuracy.toFixed(1)}m)
                </span>
              )}
              {locationError && (
                <span className="text-[8pt] text-red-600">{locationError}</span>
              )}
            </div>
          </div>

          {!isInside && user.role !== 'admin' && (
            <div className="p-3 bg-red-100 border border-red-200 text-red-800 text-[9pt] flex items-center gap-2">
              <Info className="w-4 h-4" />
              <span>You are outside the attendance area. Move Office Location to clock in.</span>
            </div>
          )}

          <div className="space-y-1">
            <label className="text-[9pt] text-gray-500">Remarks (Optional)</label>
            <textarea 
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
              placeholder="Any comments regarding today's shift?"
              className="w-full border border-gray-300 p-2 text-[10pt] h-20 outline-none focus:border-blue-500"
            />
          </div>
        </div>

        <div className="space-y-4">
          <label className="text-[9pt] text-gray-500 flex items-center gap-2">
            <Camera className="w-4 h-4" /> Face Verification (Required)
          </label>
          <CameraView onCapture={setPhoto} className="h-64 shadow-inner" />
          
          <button 
            disabled={!canClock || isProcessing}
            onClick={handleAction}
            className={`w-full py-4 font-bold rounded-lg transition-all shadow-lg flex items-center justify-center gap-2 ${
              canClock 
                ? 'bg-blue-600 hover:bg-blue-700 text-white transform active:scale-95' 
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            {isProcessing ? 'Processing...' : (todayRecord ? 'Clock-In Again' : 'Record Clock-In')}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ClockInScreen;
