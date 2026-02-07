
import React, { useState, useEffect } from 'react';
import { User, GeoLocation } from '../types';
import { GEOFENCE_CONFIG, ADMIN_PASSWORD } from '../constants';
import { getDistance } from '../services/utils';
import { User as UserIcon, Lock, Mail, Camera, MapPin, ShieldCheck, AlertCircle } from 'lucide-react';
import CameraView from '../components/CameraView';

interface LoginScreenProps {
  onLogin: (user: User) => void;
  location: GeoLocation | null;
  locationError: string | null;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin, location, locationError }) => {
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [faceCaptured, setFaceCaptured] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const getGeofenceStatus = () => {
    if (!location) return 'pending';
    const dist = getDistance(location.latitude, location.longitude, GEOFENCE_CONFIG.CENTER_LAT, GEOFENCE_CONFIG.CENTER_LNG);
    return dist <= GEOFENCE_CONFIG.RADIUS_METERS ? 'inside' : 'outside';
  };

  const status = getGeofenceStatus();

  const handleLogin = () => {
    setError(null);

    if (isAdminMode) {
      if (password === ADMIN_PASSWORD) {
        onLogin({
          id: 'admin-0',
          name: 'Administrator',
          email,
          role: 'admin',
          office: 'Regional Headquarters'
        });
      } else {
        setError("Invalid administrator credentials.");
      }
      return;
    }

    // Employee Login Logic
    if (!name || !email) {
      setError("Please provide your name and email.");
      return;
    }
    if (!faceCaptured) {
      setError("Face ID capture is mandatory for verification.");
      return;
    }
    if (status !== 'inside') {
      setError("You are outside the attendance area. Move Office Location to clock in.");
      return;
    }

    onLogin({
      id: `user-${Date.now()}`,
      name,
      email,
      role: 'employee',
      office: 'Ahafo Region',
      photoUrl: faceCaptured
    });
  };

  return (
    <div className="min-h-screen bg-[#f3f4f6] flex items-center justify-center p-4 tahoma-10">
      <div className="bg-white w-full max-w-md shadow-2xl border border-gray-200 overflow-hidden">
        <div className="bg-blue-600 p-6 text-white flex justify-between items-center">
          <div>
            <h2 className="text-lg font-bold">DUR AHAFO LOGIN</h2>
            <p className="text-[9pt] opacity-80">Access your attendance portal</p>
          </div>
          <ShieldCheck className="w-8 h-8 opacity-50" />
        </div>

        <div className="p-6 space-y-4">
          <div className="flex border-b border-gray-200 mb-4">
            <button 
              className={`flex-1 py-2 text-center transition-all ${!isAdminMode ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-400'}`}
              onClick={() => { setIsAdminMode(false); setError(null); }}
            >
              Employee
            </button>
            <button 
              className={`flex-1 py-2 text-center transition-all ${isAdminMode ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-400'}`}
              onClick={() => { setIsAdminMode(true); setError(null); }}
            >
              Administrator
            </button>
          </div>

          {!isAdminMode ? (
            <>
              <div className="space-y-1">
                <label className="text-[9pt] text-gray-500 flex items-center gap-1"><UserIcon className="w-3 h-3"/> Name of Staff</label>
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full border border-gray-300 p-2 focus:ring-1 focus:ring-blue-500 outline-none text-[10pt]"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[9pt] text-gray-500 flex items-center gap-1"><Mail className="w-3 h-3"/> Email Address</label>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@ahafo.gov"
                  className="w-full border border-gray-300 p-2 focus:ring-1 focus:ring-blue-500 outline-none text-[10pt]"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[9pt] text-gray-500 flex items-center gap-1"><Camera className="w-3 h-3"/> Face ID Capture</label>
                <CameraView onCapture={setFaceCaptured} className="h-48" />
              </div>

              <div className="p-3 bg-gray-50 border border-gray-200 flex items-center gap-3">
                <MapPin className={`w-5 h-5 ${status === 'inside' ? 'text-teal-500' : 'text-red-500'}`} />
                <div className="flex-1">
                  <div className="text-[9pt] font-bold">GPS Geofence Status</div>
                  <div className={`text-[8pt] ${status === 'inside' ? 'text-teal-600' : 'text-red-600'}`}>
                    {status === 'inside' ? 'Inside Authorized Zone' : 'Outside Authorized Zone'}
                  </div>
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="space-y-1">
                <label className="text-[9pt] text-gray-500 flex items-center gap-1"><Mail className="w-3 h-3"/> Admin Email</label>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@ahafo.gov"
                  className="w-full border border-gray-300 p-2 focus:ring-1 focus:ring-blue-500 outline-none text-[10pt]"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[9pt] text-gray-500 flex items-center gap-1"><Lock className="w-3 h-3"/> Password</label>
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full border border-gray-300 p-2 focus:ring-1 focus:ring-blue-500 outline-none text-[10pt]"
                />
              </div>
              <div className="p-3 bg-blue-50 border border-blue-100 flex items-center gap-3">
                 <ShieldCheck className="w-5 h-5 text-blue-600" />
                 <span className="text-[8pt] text-blue-800">Administrator bypass enabled. Geofencing not required.</span>
              </div>
            </>
          )}

          {error && (
            <div className="p-3 bg-red-50 border border-red-200 text-red-600 text-[8pt] flex items-center gap-2">
              <AlertCircle className="w-4 h-4" />
              {error}
            </div>
          )}

          <button 
            onClick={handleLogin}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition-all transform active:scale-[0.98] shadow-lg flex items-center justify-center gap-2"
          >
            {isAdminMode ? 'Enter Admin Dashboard' : 'Sign In & Verify'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;
