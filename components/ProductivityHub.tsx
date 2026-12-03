
import React from 'react';
import { ApprovalRequest } from '../types';

const MOCK_APPROVALS: ApprovalRequest[] = [
  { id: 'APP-101', requester: 'A. Valentina', type: 'PROCUREMENT', amount: 45000, status: 'PENDING', priority: 'CRITICAL' },
  { id: 'APP-102', requester: 'Bob Operator', type: 'EXPENSE', amount: 1200, status: 'PENDING', priority: 'MEDIUM' },
  { id: 'APP-103', requester: 'Finance Dept', type: 'BUDGET', status: 'PENDING', priority: 'HIGH' },
];

export const ProductivityHub: React.FC = () => {
  return (
    <div className="grid grid-cols-12 gap-4 h-full animate-in fade-in duration-500 pb-20">
      {/* Productivity Header */}
      <div className="col-span-12 bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex justify-between items-center">
        <div>
          <h2 className="text-xl font-black uppercase tracking-widest italic">Productivity_Suite // OS Command</h2>
          <p className="text-[10px] font-bold opacity-50 uppercase tracking-widest">Unified Communications & Unified Logic Gates</p>
        </div>
        <div className="flex gap-4">
           <div className="flex flex-col items-end">
              <span className="text-[8px] font-bold uppercase opacity-40 italic">Global_Presence</span>
              <span className="text-[10px] font-black mono text-green-600 animate-pulse">4,102 ONLINE</span>
           </div>
        </div>
      </div>

      {/* Unified Communication Terminal (Discuss / WhatsApp) */}
      <div className="col-span-12 lg:col-span-7 bg-black text-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex flex-col h-[450px]">
        <div className="flex justify-between items-center mb-4 border-b border-white/20 pb-2">
          <span className="text-[10px] font-bold tracking-widest uppercase">Foundry Unified Comms // WhatsApp + IoT Bridge</span>
          <div className="flex gap-2">
            <span className="text-[8px] border border-white px-2 py-0.5 font-bold">SECURE_E2EE</span>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto space-y-4 pr-2 mono text-[10px] leading-tight">
           <div className="flex gap-2 opacity-60">
              <span className="text-blue-400">[12:00]</span>
              <span className="font-bold">SYSTEM_BOT:</span>
              <span>Lekki Refinery CDU_1 baseline shift detected. Notified Ops Team.</span>
           </div>
           <div className="flex gap-2">
              <span className="text-blue-400">[12:02]</span>
              <span className="font-bold">A_VALENTINA:</span>
              <span className="bg-white/10 p-2 border border-white/20">Acknowledged. Requesting bypass for the Q3 maintenance schedule. <span className="text-[8px] block mt-1 opacity-40">Sent via WhatsApp for Business API</span></span>
           </div>
           <div className="flex gap-2">
              <span className="text-blue-400">[12:05]</span>
              <span className="font-bold">ADMIN_ROOT:</span>
              <span>Valentina, verify ZKP proof for bypass. I'll approve via command hub.</span>
           </div>
           <div className="animate-pulse opacity-40">_POLLING_MESSAGES...</div>
        </div>
        <div className="mt-4 pt-4 border-t border-white/20 flex gap-2">
           <span className="text-white opacity-40">$</span>
           <input type="text" placeholder="BROADCAST_MESSAGE_TO_TEAM..." className="bg-transparent w-full text-[10px] uppercase font-black focus:outline-none" />
        </div>
      </div>

      {/* Formal Approval Gates */}
      <div className="col-span-12 lg:col-span-5 bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex flex-col h-[450px]">
         <span className="text-[10px] font-bold tracking-widest uppercase mb-4 border-b border-black pb-2">Approval Workflow Gates // Formal Verification</span>
         <div className="flex-1 overflow-y-auto space-y-3">
            {MOCK_APPROVALS.map(app => (
              <div key={app.id} className="border-2 border-black p-3 hover:translate-x-1 transition-all">
                 <div className="flex justify-between items-start mb-2">
                    <span className={`text-[8px] font-black px-1 border border-black ${app.priority === 'CRITICAL' ? 'bg-red-600 text-white animate-pulse' : ''}`}>{app.priority}</span>
                    <span className="text-[9px] font-bold uppercase opacity-40">{app.id}</span>
                 </div>
                 <div className="text-[11px] font-black uppercase">{app.type} Request from {app.requester}</div>
                 {app.amount && <div className="text-lg font-black mono mt-1">${app.amount.toLocaleString()}</div>}
                 <div className="mt-4 flex gap-2">
                    <button className="flex-1 py-1 text-[9px] font-black bg-black text-white border border-black hover:bg-white hover:text-black transition-all">GRANT</button>
                    <button className="flex-1 py-1 text-[9px] font-black border border-black hover:bg-black hover:text-white transition-all">DENY</button>
                 </div>
              </div>
            ))}
         </div>
         <div className="mt-4 p-2 bg-gray-50 border border-black border-dashed text-[8px] mono text-center opacity-60">
            All decisions are recorded on L3 Immutable Audit Trail.
         </div>
      </div>

      {/* Knowledge Base / Wiki */}
      <div className="col-span-12 bg-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] p-4">
        <span className="text-[10px] font-bold tracking-widest uppercase mb-4 block border-b border-black pb-2">Knowledge Base // Standard Operating Procedures (SOP)</span>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
           {[
             { title: 'Emergency_CDU_Shutdown_v4', category: 'SOP/SAFETY', lastUpdate: '2024-Q1' },
             { title: 'Naira_Settlement_Logic_Manual', category: 'FINANCE/OPS', lastUpdate: '2024-05-20' },
             { title: 'Security_Handshake_Protocols', category: 'SENTINEL', lastUpdate: '2023-11-12' },
           ].map((wiki, i) => (
             <div key={i} className="border border-black p-3 hover:bg-gray-100 cursor-pointer group">
                <span className="text-[8px] font-bold opacity-40">{wiki.category}</span>
                <div className="text-xs font-black uppercase group-hover:underline mt-1">{wiki.title}</div>
                <div className="text-[8px] mt-2 italic opacity-60">Latest sync: {wiki.lastUpdate}</div>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
};
