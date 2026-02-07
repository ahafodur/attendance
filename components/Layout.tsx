
import React from 'react';
import { Home, ClipboardList, Settings, LogOut, FileText } from 'lucide-react';
import { User, AppScreen } from '../types';
import { COLORS } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
  activeScreen: AppScreen;
  user: User | null;
  onNavigate: (screen: AppScreen) => void;
  onLogout: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeScreen, user, onNavigate, onLogout }) => {
  const isAdmin = user?.role === 'admin';

  return (
    <div className="min-h-screen flex flex-col bg-white tahoma-10">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-4 py-3 flex justify-between items-center sticky top-0 z-50 shadow-sm">
        <div className="flex items-center gap-2">
          <div className="bg-blue-600 p-1 rounded">
             <ClipboardList className="text-white w-5 h-5" />
          </div>
          <div>
            <h1 className="text-blue-900 font-bold tracking-tight text-xs md:text-sm">DUR AHAFO REGION</h1>
            <p className="text-gray-500 text-[9pt]">Attendance Management</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="hidden md:flex flex-col items-end">
            <span className="text-black">{user?.name}</span>
            <span className="text-teal-600 text-[9pt] capitalize">{user?.role}</span>
          </div>
          <button 
            onClick={onLogout}
            className="p-2 hover:bg-gray-100 rounded-full transition-all text-red-500"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-6 bg-[#f3f4f6]">
        <div className="max-w-6xl mx-auto bg-white p-6 shadow-md border border-gray-200 min-h-[80vh]">
          {children}
        </div>
      </main>

      {/* Mobile/Bottom Navigation */}
      <nav className="bg-white border-t border-gray-200 px-4 py-2 sticky bottom-0 flex justify-around items-center z-50">
        <NavButton 
          icon={<Home />} 
          label="Home" 
          active={activeScreen === AppScreen.DASHBOARD} 
          onClick={() => onNavigate(AppScreen.DASHBOARD)} 
        />
        <NavButton 
          icon={<ClipboardList />} 
          label="Clock" 
          active={activeScreen === AppScreen.CLOCK_IN} 
          onClick={() => onNavigate(AppScreen.CLOCK_IN)} 
        />
        {isAdmin && (
          <NavButton 
            icon={<FileText />} 
            label="Report" 
            active={activeScreen === AppScreen.REPORT} 
            onClick={() => onNavigate(AppScreen.REPORT)} 
          />
        )}
        <NavButton 
          icon={<Settings />} 
          label="Settings" 
          active={activeScreen === AppScreen.SETTINGS} 
          onClick={() => onNavigate(AppScreen.SETTINGS)} 
        />
      </nav>
    </div>
  );
};

interface NavButtonProps {
  icon: React.ReactNode;
  label: string;
  active: boolean;
  onClick: () => void;
}

const NavButton: React.FC<NavButtonProps> = ({ icon, label, active, onClick }) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center gap-1 p-1 transition-all transform active:scale-95 ${
      active ? 'text-blue-600' : 'text-gray-400 hover:text-gray-600'
    }`}
  >
    {React.cloneElement(icon as React.ReactElement, { className: 'w-6 h-6' })}
    <span className="text-[8pt]">{label}</span>
  </button>
);

export default Layout;
