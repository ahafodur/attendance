
import React, { useEffect, useState } from 'react';
import { COLORS } from '../constants';

const SplashScreen: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 3000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 bg-blue-600 flex flex-col items-center justify-center z-[100] transition-opacity duration-1000">
      <div className="text-center p-8">
        <div className="relative mb-6">
           <img 
            src="https://picsum.photos/id/1/400/300" 
            alt="Employee" 
            className="w-64 h-64 object-cover rounded-full border-4 border-white shadow-2xl animate-pulse"
          />
        </div>
        <h1 className="text-2xl font-bold text-white tracking-widest uppercase mb-2">
          DUR AHAFO REGION
        </h1>
        <h2 className="text-xl font-bold text-white mb-8">
          ATTENDANCE APP
        </h2>
        <div className="flex gap-1 justify-center">
          <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
          <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
          <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
        </div>
      </div>
    </div>
  );
};

export default SplashScreen;
