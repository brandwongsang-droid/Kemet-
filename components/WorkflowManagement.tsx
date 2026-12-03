
import React from 'react';
import { ProcessInstance } from '../types';

const MOCK_PROCESSES: ProcessInstance[] = [
  { 
    id: 'PR-401', processType: 'DRILLING', startDate: '2024-05-18', status: 'RUNNING', adherenceScore: 0.94,
    steps: [
      { name: 'SITE_SURVEY', completed: true, timestamp: '2024-05-18 09:00' },
      { name: 'RIG_MOBILIZATION', completed: true, timestamp: '2024-05-19 14:00' },
      { name: 'SPUDDING', completed: true, timestamp: '2024-05-20 02:00' },
      { name: 'SURFACE_CASING', completed: false }
    ]
  },
  { 
    id: 'PR-902', processType: 'TRANSPORT', startDate: '2024-05-20', status: 'GATED', adherenceScore: 0.72,
    steps: [
      { name: 'BILL_OF_LADING_GEN', completed: true, timestamp: '2024-05-20 10:00' },
      { name: 'GPS_LOCK', completed: false },
      { name: 'CUSTODY_TRANSFER_PROOF', completed: false }
    ]
  }
];

export const WorkflowManagement: React.FC = () => {
  return (
    <div className="grid grid-cols-12 gap-4 h-full animate-in fade-in duration-500 pb-20">
      <div className="col-span-12">
        <div className="bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-black uppercase tracking-widest">Process-as-a-Service // Workflows</h2>
            <p className="text-[10px] font-bold opacity-50 uppercase tracking-widest">Formal Adherence Tracking Core</p>
          </div>
          <button className="bg-black text-white px-4 py-2 text-[10px] font-bold uppercase tracking-widest hover:bg-white hover:text-black border-2 border-black transition-all">
            INSTANTIATE_PROCESS
          </button>
        </div>
      </div>

      {MOCK_PROCESSES.map(proc => (
        <div key={proc.id} className="col-span-12 lg:col-span-6 bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex flex-col">
          <div className="flex justify-between items-center mb-4 border-b border-black pb-2">
            <span className="text-[11px] font-black uppercase tracking-widest">{proc.processType} // {proc.id}</span>
            <span className={`text-[9px] font-bold px-2 py-0.5 border-2 border-black ${proc.status === 'GATED' ? 'bg-black text-white' : ''}`}>
              {proc.status}
            </span>
          </div>

          <div className="flex-1 space-y-4">
             <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase opacity-60">Adherence_Score</span>
                <span className={`text-lg font-black mono ${proc.adherenceScore < 0.8 ? 'text-red-600' : 'text-black'}`}>
                  {(proc.adherenceScore * 100).toFixed(1)}%
                </span>
             </div>
             <div className="w-full h-2 border-2 border-black p-[1px]">
                <div className="h-full bg-black" style={{ width: `${proc.adherenceScore * 100}%` }}></div>
             </div>

             <div className="space-y-2 mt-4">
                <span className="text-[9px] font-black uppercase tracking-widest block opacity-40">Workflow_Steps</span>
                {proc.steps.map((step, idx) => (
                  <div key={idx} className={`p-2 border border-black flex items-center justify-between ${step.completed ? 'bg-gray-50 opacity-60' : 'bg-white'}`}>
                    <div className="flex items-center gap-3">
                       <div className={`w-3 h-3 border-2 border-black ${step.completed ? 'bg-black' : ''}`}></div>
                       <span className="text-[10px] font-bold uppercase">{step.name}</span>
                    </div>
                    {step.timestamp && <span className="text-[9px] mono opacity-40">{step.timestamp}</span>}
                  </div>
                ))}
             </div>
          </div>

          <div className="mt-6 pt-4 border-t border-black border-dashed flex gap-2">
             <button className="flex-1 py-2 text-[9px] font-black border-2 border-black uppercase hover:bg-black hover:text-white transition-all">
                VIEW_COMPLIANCE_DATA
             </button>
             {proc.status === 'GATED' && (
                <button className="flex-1 py-2 text-[9px] font-black bg-black text-white border-2 border-black uppercase hover:bg-white hover:text-black transition-all animate-pulse">
                  OVERRIDE_GATE
                </button>
             )}
          </div>
        </div>
      ))}

      <div className="col-span-12 bg-black text-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <div className="flex justify-between items-center mb-4 border-b border-white/20 pb-2">
            <span className="text-[10px] font-bold tracking-widest uppercase">PaaS Orchestrator // Automation Log</span>
            <span className="text-[8px] bg-white text-black px-1 font-bold">EVENT_BUS_ACTIVE</span>
          </div>
          <div className="mono text-[9px] opacity-70 space-y-1">
             <div>> WORKFLOW_TRIGGER: DRILLING_PR-401 Step: SURFACE_CASING initiated...</div>
             <div>> VALIDATING_PAYMENT_CHANNEL for PR-902... [FAILED] - Adherence &lt; 0.90 threshold.</div>
             <div>> STATUS: Compliance gate activated for TRANSPORT_PR-902.</div>
             <div className="animate-pulse">> POLLING_SENSORS...</div>
          </div>
      </div>
    </div>
  );
};
