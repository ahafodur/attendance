
import React, { useState, useEffect, useCallback } from 'react';
import { User, AttendanceRecord, AppScreen, GeoLocation } from './types';
import { GEOFENCE_CONFIG, ADMIN_PASSWORD, INITIAL_STAFF } from './constants';
import { getDistance } from './services/utils';
import SplashScreen from './screens/SplashScreen';
import LoginScreen from './screens/LoginScreen';
import DashboardScreen from './screens/DashboardScreen';
import ClockInScreen from './screens/ClockInScreen';
import SettingsScreen from './screens/SettingsScreen';
import ReportScreen from './screens/ReportScreen';
import Layout from './components/Layout';

const App: React.FC = () => {
  const [screen, setScreen] = useState<AppScreen>(AppScreen.SPLASH);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [staffList, setStaffList] = useState<User[]>(() => {
    const saved = localStorage.getItem('dur_staff_list');
    return saved ? JSON.parse(saved) : INITIAL_STAFF;
  });
  const [records, setRecords] = useState<AttendanceRecord[]>(() => {
    const saved = localStorage.getItem('dur_attendance_records');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [location, setLocation] = useState<GeoLocation | null>(null);
  const [locationError, setLocationError] = useState<string | null>(null);

  // Persistent storage sync
  useEffect(() => {
    localStorage.setItem('dur_staff_list', JSON.stringify(staffList));
  }, [staffList]);

  useEffect(() => {
    localStorage.setItem('dur_attendance_records', JSON.stringify(records));
  }, [records]);

  // GPS Tracking
  useEffect(() => {
    if (!navigator.geolocation) {
      setLocationError("Geolocation not supported");
      return;
    }

    const watchId = navigator.geolocation.watchPosition(
      (pos) => {
        setLocation({
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
          accuracy: pos.coords.accuracy
        });
        setLocationError(null);
      },
      (err) => {
        setLocationError(err.message);
      },
      { enableHighAccuracy: true, timeout: 5000, maximumAge: 0 }
    );

    return () => navigator.geolocation.clearWatch(watchId);
  }, []);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    setScreen(AppScreen.DASHBOARD);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setScreen(AppScreen.LOGIN);
  };

  const addRecord = (record: AttendanceRecord) => {
    setRecords(prev => [record, ...prev]);
  };

  const updateStaff = (newList: User[]) => {
    setStaffList(newList);
  };

  // Screen Rendering
  const renderScreen = () => {
    if (screen === AppScreen.SPLASH) {
      return <SplashScreen onComplete={() => setScreen(AppScreen.LOGIN)} />;
    }

    if (screen === AppScreen.LOGIN) {
      return (
        <LoginScreen 
          onLogin={handleLogin} 
          location={location} 
          locationError={locationError} 
        />
      );
    }

    const content = (() => {
      switch (screen) {
        case AppScreen.DASHBOARD:
          return <DashboardScreen user={currentUser!} records={records} />;
        case AppScreen.CLOCK_IN:
          return (
            <ClockInScreen 
              user={currentUser!} 
              staffList={staffList}
              location={location} 
              locationError={locationError}
              onSuccess={addRecord}
              existingRecords={records}
            />
          );
        case AppScreen.SETTINGS:
          return (
            <SettingsScreen 
              user={currentUser!} 
              staffList={staffList}
              onUpdateStaff={updateStaff}
              onLogout={handleLogout}
            />
          );
        case AppScreen.REPORT:
          return <ReportScreen records={records} user={currentUser!} />;
        default:
          return null;
      }
    })();

    return (
      <Layout 
        activeScreen={screen} 
        user={currentUser} 
        onNavigate={setScreen}
        onLogout={handleLogout}
      >
        {content}
      </Layout>
    );
  };

  return <>{renderScreen()}</>;
};

export default App;
