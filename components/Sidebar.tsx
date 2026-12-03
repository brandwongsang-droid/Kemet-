
import React, { useState, useEffect } from 'react';
import { securityFabric } from '../services/securityFabric';
import { UserRole } from '../types';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  userRole: UserRole;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, userRole }) => {
  const [entropy, setEntropy] = useState("0x00");
  
  useEffect(() => {
    const interval = setInterval(() => {
      setEntropy(securityFabric.getEntropyState());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const tabs = [
    { id: 'OVERVIEW', label: 'BOOT // OVERVIEW', icon: 'M13 10V3L4 14h7v7l9-11h-7z', roles: ['ENTERPRISE_ADMIN', 'MANAGER', 'EMPLOYEE', 'CUSTOMER'] },
    
    // Core Kernel (Admin Only)
    { id: 'COMMAND_CENTER', label: 'COMMAND_C2', icon: 'M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z', roles: ['ENTERPRISE_ADMIN'] },
    { id: 'BLOCKCHAIN_AUDIT', label: 'BLOCKCHAIN_AUDIT', icon: 'M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10', roles: ['ENTERPRISE_ADMIN', 'MANAGER'] },
    { id: 'SECURITY_ARCH', label: 'SECURITY_KERNEL', icon: 'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z', roles: ['ENTERPRISE_ADMIN'] },
    { id: 'WORLD_MODEL', label: 'V-JEPA_CORE', icon: 'M15 12a3 3 0 11-6 0 3 3 0 016 0z M21 12a9 9 0 11-18 0 9 9 0 0118 0z', roles: ['ENTERPRISE_ADMIN', 'MANAGER'] },
    { id: 'DATA_FABRIC', label: 'DATA_FABRIC', icon: 'M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 0 00-2-2h-2a2 2 0 00-2 2', roles: ['ENTERPRISE_ADMIN'] },

    // Operations (Admin & Manager)
    { id: 'ASSETS', label: 'ASSET_REGISTRY', icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4', roles: ['ENTERPRISE_ADMIN', 'MANAGER'] },
    { id: 'DRILLING', label: 'DRILLING_CORE', icon: 'M12 2v20m0-20l-4 4m4-4l4 4', roles: ['ENTERPRISE_ADMIN', 'MANAGER', 'EMPLOYEE'] },
    { id: 'REFINERY', label: 'REFINERY_RAMP', icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16', roles: ['ENTERPRISE_ADMIN', 'MANAGER'] },
    { id: 'PRODUCTION', label: 'PRODUCTION_OPS', icon: 'M4 4v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4', roles: ['ENTERPRISE_ADMIN', 'MANAGER', 'EMPLOYEE'] },

    // AI & Predictive (Admin, Manager, Employee)
    { id: 'PREDICTIVE_MAINTENANCE', label: 'PREDICTIVE_AI', icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z', roles: ['ENTERPRISE_ADMIN', 'MANAGER', 'EMPLOYEE'] },
    { id: 'MAINTENANCE', label: 'MAINTENANCE_LOG', icon: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z', roles: ['ENTERPRISE_ADMIN', 'MANAGER', 'EMPLOYEE'] },

    // Logistics & Custody
    { id: 'LOGISTICS', label: 'LOGISTICS_CNG', icon: 'M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 00-1 1h1', roles: ['ENTERPRISE_ADMIN', 'MANAGER', 'EMPLOYEE'] },
    { id: 'CUSTODY', label: 'CUSTODY_TRUTH', icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z', roles: ['ENTERPRISE_ADMIN', 'MANAGER'] },

    // Commercial & Legal (Admin & Manager)
    { id: 'SALES_CRM', label: 'SALES_CRM', icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z', roles: ['ENTERPRISE_ADMIN', 'MANAGER'] },
    { id: 'MARKETING_SUITE', label: 'MARKETING_AI', icon: 'M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z', roles: ['ENTERPRISE_ADMIN', 'MANAGER'] },
    { id: 'FINANCE_MANAGEMENT', label: 'FINANCE_LEDGER', icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.407 2.67 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.407-2.67-1M12 16v1m4-12H8a2 2 0 00-2 2v14a2 2 0 002 2h8a2 2 0 002-2V7a2 0 00-2-2z', roles: ['ENTERPRISE_ADMIN', 'MANAGER'] },
    { id: 'LEGAL_MANAGEMENT', label: 'LEGAL_ANCHOR', icon: 'M12 11c0 3.517-1.009 6.799-2.753 9.571m-1.173-19.27c1.747 2.772 2.756 6.054 2.756 9.571m0 0c0 3.517 1.009 6.799 2.753 9.571m1.173-19.27c-1.747 2.772-2.756 6.054-2.756 9.571', roles: ['ENTERPRISE_ADMIN'] },

    // External / Public facing (All)
    { id: 'WEB_EXP', label: 'WEB_ECOM', icon: 'M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9', roles: ['ENTERPRISE_ADMIN', 'MANAGER', 'CUSTOMER'] },
    { id: 'MARKETPLACE', label: 'MARKET_PaaS', icon: 'M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z', roles: ['ENTERPRISE_ADMIN', 'MANAGER', 'CUSTOMER'] },
    
    // Productivity (Admin, Manager, Employee)
    { id: 'PRODUCTIVITY', label: 'OS_PRODUCTIVITY', icon: 'M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z', roles: ['ENTERPRISE_ADMIN', 'MANAGER', 'EMPLOYEE'] },
  ];

  const visibleTabs = tabs.filter(tab => tab.roles.includes(userRole));

  return (
    <aside className="w-20 md:w-64 flex flex-col bg-white border-r-4 border-black shrink-0 overflow-hidden shadow-[4px_0px_0px_0px_rgba(0,0,0,1)] z-30">
      <div className="p-6 border-b-4 border-black flex flex-col items-center md:items-start bg-black text-white">
        <div className="text-3xl font-black italic tracking-tighter mb-1 leading-none">KEMET</div>
        <div className="text-[10px] font-black tracking-[0.4em] uppercase opacity-50 hidden md:block">Foundry OS // v1.4.2</div>
      </div>
      
      <nav className="flex-1 overflow-y-auto">
        {visibleTabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`w-full flex items-center gap-4 p-5 text-[11px] font-black tracking-widest uppercase transition-all border-b border-black/10
              ${activeTab === tab.id 
                ? 'bg-black text-white translate-x-1' 
                : 'hover:bg-gray-100'}`}
          >
            <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d={tab.icon} />
            </svg>
            <span className="hidden md:block text-left truncate">{tab.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t-4 border-black bg-gray-50">
        <div className="mb-4 hidden md:block">
          <div className="flex justify-between items-center text-[9px] font-black uppercase mb-1">
            <span>Kernel_Integrity</span>
            <span className="text-green-600">GHOST_LOCKED</span>
          </div>
          <div className="h-2 w-full bg-gray-200 border-2 border-black overflow-hidden p-[1px]">
             <div className="h-full bg-black" style={{ width: '99.8%' }}></div>
          </div>
          <div className="mt-1 text-[8px] mono font-bold opacity-50 truncate">EBE: {entropy}</div>
        </div>
        <div className="flex items-center gap-3 border-2 border-black p-2 bg-white">
          <div className="w-8 h-8 bg-black flex-shrink-0 flex items-center justify-center text-white text-[10px] font-black">
            {userRole.charAt(0)}
          </div>
          <div className="overflow-hidden hidden md:block">
            <div className="text-[10px] font-black uppercase truncate">{userRole.replace('_', ' ')}</div>
            <div className="text-[8px] font-bold opacity-60 truncate tracking-tighter uppercase">{userRole === 'ENTERPRISE_ADMIN' ? 'ROOT_ACCESS' : 'RESTRICTED'}</div>
          </div>
        </div>
      </div>
    </aside>
  );
};
