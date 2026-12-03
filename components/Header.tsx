
import React, { useState, useEffect, memo, useRef } from 'react';
import { securityFabric } from '../services/securityFabric';
import { UserRole } from '../types';

interface HeaderProps {
  activeTab: string;
  systemStress?: boolean;
  userRole: UserRole;
  setUserRole: (role: UserRole) => void;
}

export const Header: React.FC<HeaderProps> = memo(({ activeTab, systemStress, userRole, setUserRole }) => {
  const [time, setTime] = useState(new Date());
  const [entropy, setEntropy] = useState("0x0000");
  const [fps, setFps] = useState(60);
  const [showRoleMenu, setShowRoleMenu] = useState(false);
  const frameCountRef = useRef(0);
  const lastTimeRef = useRef(performance.now());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
      setEntropy(securityFabric.getEntropyState());
    }, 1000);

    const updateFps = () => {
      frameCountRef.current++;
      const now = performance.now();
      if (now - lastTimeRef.current >= 1000) {
        setFps(frameCountRef.current);
        frameCountRef.current = 0;
        lastTimeRef.current = now;
      }
      requestAnimationFrame(updateFps);
    };
    const frameId = requestAnimationFrame(updateFps);

    return () => {
      clearInterval(timer);
      cancelAnimationFrame(frameId);
    };
  }, []);

  const roles: UserRole[] = ['ENTERPRISE_ADMIN', 'MANAGER', 'EMPLOYEE', 'CUSTOMER'];

  return (
    <header className={`h-24 bg-white flex items-center justify-between px-8 border-b-4 border-black relative z-20 transition-colors duration-300 ${systemStress ? 'bg-red-50' : ''}`}>
      <div className="flex flex-col">
        <h1 className="text-xl font-black uppercase tracking-widest flex items-center gap-3">
          {activeTab.replace('_', ' ')} 
          <span className={`text-[10px] px-2 py-0.5 border-2 border-black font-black flex items-center gap-2 ${systemStress ? 'bg-red-600 text-white border-red-600' : 'bg-black text-white'}`}>
            <svg className="w-2.5 h-2.5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
            </svg>
            {systemStress ? 'LOAD_THRESHOLD_MAX' : 'KEYLESS_SECURE'}
          </span>
        </h1>
        <div className="text-[10px] font-bold opacity-40 uppercase tracking-widest flex gap-4 mt-1">
          <span>Node: HQ-EMEA-01</span>
          <span className="text-black font-black hidden md:block">ENTROPY_SEED: {entropy}</span>
        </div>
      </div>

      <div className="flex items-center gap-8">
        {/* Role Switcher */}
        <div className="relative">
          <button 
            onClick={() => setShowRoleMenu(!showRoleMenu)}
            className="flex flex-col items-end border-2 border-black px-4 py-2 hover:bg-black hover:text-white transition-all group"
          >
            <span className="text-[9px] font-black opacity-50 uppercase tracking-tighter italic group-hover:opacity-100">Sim_Context</span>
            <span className="text-xs font-black mono uppercase flex items-center gap-2">
              {userRole.replace('_', ' ')}
              <svg className={`w-3 h-3 transition-transform ${showRoleMenu ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" />
              </svg>
            </span>
          </button>
          
          {showRoleMenu && (
            <div className="absolute top-full right-0 mt-2 bg-white border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] w-56 animate-in fade-in slide-in-from-top-2 overflow-hidden">
              {roles.map(role => (
                <button
                  key={role}
                  onClick={() => {
                    setUserRole(role);
                    setShowRoleMenu(false);
                  }}
                  className={`w-full text-left px-4 py-3 text-[10px] font-black uppercase tracking-widest border-b-2 border-black/10 last:border-b-0 transition-colors
                    ${userRole === role ? 'bg-black text-white' : 'hover:bg-gray-100'}`}
                >
                  {role.replace('_', ' ')}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="hidden lg:flex items-center gap-8 border-l-2 border-black pl-8">
          <div className="flex flex-col items-end">
            <span className="text-[10px] font-bold opacity-50 uppercase tracking-tighter italic">Thread_Velocity</span>
            <span className={`text-lg font-black mono tracking-tighter ${fps < 30 ? 'text-red-600 animate-pulse' : 'text-black'}`}>
              {fps} FPS
            </span>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-[10px] font-bold opacity-50 uppercase tracking-tighter italic">Bus_Latency</span>
            <span className={`text-lg font-black mono tracking-tighter ${systemStress ? 'text-yellow-600' : 'text-green-600'}`}>
              {systemStress ? '142ms' : '12ms'}
            </span>
          </div>
        </div>
        
        <div className="flex flex-col items-end h-10 justify-center border-l-2 border-black pl-8">
          <span className="text-sm font-black mono">
            {time.toLocaleTimeString('en-GB', { hour12: false })}
          </span>
          <span className="text-[10px] font-bold opacity-50 uppercase tracking-widest">
            {time.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
          </span>
        </div>
      </div>
    </header>
  );
});
