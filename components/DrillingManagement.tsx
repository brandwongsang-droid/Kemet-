
import React, { useState, useMemo, useEffect } from 'react';
import { WellPlan, DrillingLog, Asset, Rig } from '../types';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import { optimizeRigSchedules } from '../services/drillingService';
import { securityFabric } from '../services/securityFabric';

const MOCK_WELLS: WellPlan[] = [
  { id: 'WELL-01', assetId: 'KM-001', status: 'DRILLING', depthTarget: 4500, costEstimate: 12000000, plannedStart: '2025-05-01' },
  { id: 'WELL-02', assetId: 'KM-003', status: 'PLANNED', depthTarget: 3800, costEstimate: 8500000, plannedStart: '2025-06-15', dependencyId: 'WELL-01' },
  { id: 'WELL-03', assetId: 'KM-001', status: 'PLANNED', depthTarget: 5200, costEstimate: 15000000, plannedStart: '2025-07-20' },
  { id: 'WELL-04', assetId: 'KM-003', status: 'COMPLETED', depthTarget: 4100, costEstimate: 9200000, plannedStart: '2025-03-10', rigId: 'RIG-ALPHA', assignmentStartDate: '2025-03-10', assignmentEndDate: '2025-04-15' },
  { id: 'WELL-X1', assetId: 'KM-002', status: 'ABANDONED', depthTarget: 2000, costEstimate: 4000000, plannedStart: '2025-04-01' },
];

const MOCK_RIGS: Rig[] = [
  { id: 'RIG-ALPHA', name: 'ZAGROS_RIG_1', type: 'LAND', dailyRate: 45000, status: 'ACTIVE' },
  { id: 'RIG-BETA', name: 'GULF_EXPLORER_IV', type: 'OFFSHORE', dailyRate: 120000, status: 'AVAILABLE' },
  { id: 'RIG-GAMMA', name: 'NORTH_STAR_X', type: 'LAND', dailyRate: 38000, status: 'MAINTENANCE' },
];

const MOCK_LOGS: DrillingLog[] = [
  { id: 'L1', wellId: 'WELL-01', timestamp: '10:00', depth: 1200, rop: 45 },
  { id: 'L2', wellId: 'WELL-01', timestamp: '11:00', depth: 1250, rop: 52 },
  { id: 'L3', wellId: 'WELL-01', timestamp: '12:00', depth: 1310, rop: 60 },
  { id: 'L4', wellId: 'WELL-01', timestamp: '13:00', depth: 1345, rop: 35 },
  { id: 'L5', wellId: 'WELL-01', timestamp: '14:00', depth: 1402, rop: 58 },
  { id: 'L6', wellId: 'WELL-01', timestamp: '15:00', depth: 1460, rop: 58 },
];

export const DrillingManagement: React.FC<{ assets: Asset[] }> = ({ assets }) => {
  const [wells, setWells] = useState<WellPlan[]>(MOCK_WELLS);
  const [rigs] = useState<Rig[]>(MOCK_RIGS);
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [solverLog, setSolverLog] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'LEDGER' | 'GANTT'>('LEDGER');

  const handleOptimizeSchedules = async () => {
    setIsOptimizing(true);
    setSolverLog("Initializing PuLP MILP solver... Constructing decision matrix...");
    try {
      const result = await optimizeRigSchedules(wells, rigs);
      
      const updatedWells = wells.map(w => {
        const assignment = result.assignments.find((a: any) => a.wellId === w.id);
        if (assignment) {
          return {
            ...w,
            rigId: assignment.rigId,
            assignmentStartDate: assignment.startDate,
            assignmentEndDate: assignment.endDate
          };
        }
        return w;
      });

      setWells(updatedWells);
      setSolverLog(result.solverLog);
    } catch (error) {
      setSolverLog("CRITICAL: Optimization engine disconnect. Check API key status.");
    } finally {
      setIsOptimizing(false);
    }
  };

  const ganttData = useMemo(() => {
    const startDate = new Date('2025-01-01');
    return wells
      .filter(w => w.assignmentStartDate)
      .map(w => {
        const start = new Date(w.assignmentStartDate!);
        const end = new Date(w.assignmentEndDate!);
        const diffStart = Math.max(0, (start.getTime() - startDate.getTime()) / (1000 * 3600 * 24));
        const duration = (end.getTime() - start.getTime()) / (1000 * 3600 * 24);
        return { ...w, dayStart: diffStart, dayDuration: duration };
      });
  }, [wells]);

  return (
    <div className="grid grid-cols-12 gap-4 h-full animate-in fade-in duration-500 pb-20">
      {/* KPI HUB */}
      <div className="col-span-12 grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'WELLS_ACTIVE', value: wells.filter(w => w.status === 'DRILLING').length, color: 'bg-black text-white' },
          { label: 'FLEET_CAPACITY', value: rigs.length, color: 'bg-white text-black' },
          { label: 'AVG_WELL_COST', value: '$9.2M', color: 'bg-white text-black' },
          { label: 'OPTIMIZATION_READY', value: wells.filter(w => w.status === 'PLANNED').length, color: 'bg-yellow-400 text-black animate-pulse' },
        ].map((stat, idx) => (
          <div key={idx} className={`border-4 border-black p-5 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] ${stat.color}`}>
            <span className="text-[10px] font-black tracking-[0.2em] uppercase opacity-60 block mb-2">{stat.label}</span>
            <span className="text-4xl font-black mono tracking-tighter">{stat.value}</span>
          </div>
        ))}
      </div>

      {/* Main Orchestrator */}
      <div className="col-span-12 lg:col-span-8 flex flex-col gap-4">
        <div className="flex bg-white border-4 border-black p-1 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <button 
            onClick={() => setActiveTab('LEDGER')}
            className={`flex-1 py-3 text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'LEDGER' ? 'bg-black text-white' : 'hover:bg-gray-100'}`}
          >
            Construction_Ledger
          </button>
          <button 
            onClick={() => setActiveTab('GANTT')}
            className={`flex-1 py-3 text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'GANTT' ? 'bg-black text-white' : 'hover:bg-gray-100'}`}
          >
            Fleet_Gantt_Timeline
          </button>
        </div>

        {activeTab === 'LEDGER' ? (
          <div className="bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] overflow-hidden flex-1">
            <div className="p-4 border-b-4 border-black bg-black text-white flex justify-between items-center">
               <span className="text-sm font-black uppercase italic tracking-[0.2em]">Project Matrix // Deep Drilling Ledger</span>
               <button 
                onClick={handleOptimizeSchedules}
                disabled={isOptimizing}
                className={`text-[9px] border-2 border-white px-4 py-1 font-black hover:bg-white hover:text-black transition-all uppercase ${isOptimizing ? 'animate-pulse opacity-50' : ''}`}
               >
                 {isOptimizing ? 'SOLVING_MILP...' : 'OPTIMIZE_ASSIGNMENTS'}
               </button>
            </div>
            <div className="overflow-auto max-h-[500px]">
              <table className="w-full text-left border-collapse min-w-[800px]">
                <thead>
                  <tr className="bg-gray-100 border-b-4 border-black text-[10px] uppercase font-black tracking-widest">
                    <th className="p-4 border-r-2 border-black">Well_ID</th>
                    <th className="p-4 border-r-2 border-black">Status</th>
                    <th className="p-4 border-r-2 border-black">Rig_Assigned</th>
                    <th className="p-4 border-r-2 border-black">Schedule_Window</th>
                    <th className="p-4">Est_Cost</th>
                  </tr>
                </thead>
                <tbody className="mono text-[12px]">
                  {wells.map(well => (
                    <tr key={well.id} className="border-b-2 border-black hover:bg-gray-50 transition-colors group">
                      <td className="p-4 border-r-2 border-black font-black uppercase underline cursor-help">{well.id}</td>
                      <td className="p-4 border-r-2 border-black">
                        <span className={`px-2 py-1 border-2 border-black font-black text-[9px] uppercase ${well.status === 'DRILLING' ? 'bg-black text-white animate-pulse' : well.status === 'COMPLETED' ? 'bg-emerald-500 text-white' : ''}`}>
                          {well.status}
                        </span>
                      </td>
                      <td className="p-4 border-r-2 border-black font-black italic">
                        {well.rigId ? rigs.find(r => r.id === well.rigId)?.name : 'PENDING'}
                      </td>
                      <td className="p-4 border-r-2 border-black">
                        {well.assignmentStartDate ? (
                          <div className="text-[10px] leading-tight font-bold">
                            {well.assignmentStartDate} <br/> <span className="opacity-40">➔ {well.assignmentEndDate}</span>
                          </div>
                        ) : '--'}
                      </td>
                      <td className="p-4 font-black">
                        ${(well.costEstimate / 1000000).toFixed(1)}M
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex-1 p-6 relative overflow-hidden">
             <div className="flex justify-between items-center mb-8">
               <h3 className="text-xl font-black uppercase tracking-tighter italic underline decoration-4">Project Temporal Map // v1.2</h3>
               <span className="text-[10px] mono font-bold">X-AXIS: Days from 2025-01-01</span>
             </div>
             
             <div className="space-y-4">
                {rigs.map(rig => (
                  <div key={rig.id} className="relative h-12 border-b border-black/10 last:border-0 flex items-center group">
                    <div className="w-32 shrink-0 text-[10px] font-black uppercase group-hover:underline">{rig.name}</div>
                    <div className="flex-1 h-8 bg-gray-50 relative border-l-2 border-black/20">
                       {ganttData.filter(w => w.rigId === rig.id).map(w => (
                         <div 
                           key={w.id}
                           className="absolute h-full border-2 border-black bg-black text-white text-[8px] flex items-center justify-center font-black overflow-hidden hover:bg-yellow-400 hover:text-black transition-colors cursor-pointer"
                           style={{ left: `${w.dayStart}%`, width: `${w.dayDuration}%` }}
                           title={`${w.id}: ${w.assignmentStartDate} to ${w.assignmentEndDate}`}
                         >
                           {w.id}
                         </div>
                       ))}
                    </div>
                  </div>
                ))}
             </div>
             
             <div className="mt-12 pt-4 border-t-2 border-black/10 flex justify-between text-[8px] mono font-black opacity-30 uppercase">
                <span>Phase_Alpha</span>
                <span>Phase_Beta</span>
                <span>Phase_Gamma</span>
                <span>Phase_Omega</span>
             </div>
          </div>
        )}
      </div>

      {/* Solver Intelligence Sidebar */}
      <div className="col-span-12 lg:col-span-4 flex flex-col gap-4">
        <div className="bg-black text-white border-4 border-black p-4 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex-1 flex flex-col overflow-hidden">
          <div className="flex justify-between items-center mb-4 border-b border-white/20 pb-2">
            <span className="text-[10px] font-black tracking-widest uppercase">PuLP Solver Output // Technical Log</span>
            <span className="text-[8px] bg-white text-black px-2 py-0.5 font-bold">MILP_OPTIMAL</span>
          </div>
          <div className="flex-1 mono text-[9px] opacity-80 overflow-y-auto leading-tight space-y-3 pr-2 scrollbar-thin">
            {isOptimizing ? (
              <div className="animate-pulse space-y-2">
                <div>> LOADING CONSTRAINTS...</div>
                <div>> RESOLVING DUAL VARIABLES...</div>
                <div>> SEARCHING BRANCH AND BOUND TREE...</div>
                <div>> ITERATION: 1422</div>
              </div>
            ) : solverLog ? (
              <div className="whitespace-pre-wrap leading-relaxed text-green-400">
                {solverLog}
              </div>
            ) : (
              <div className="opacity-40 italic">> WAITING FOR OPTIMIZATION TRIGGER...</div>
            )}
            <div className="pt-4 border-t border-white/10 opacity-40">
               SHA-256: {securityFabric.getEntropyState()} <br/>
               KERNEL: OR_COMPILER_V4.2
            </div>
          </div>
          <button className="w-full mt-4 py-3 border-2 border-white text-[11px] font-black uppercase hover:bg-white hover:text-black transition-all">
            EXPORT_SCHEDULE_PBI
          </button>
        </div>

        {/* Fleet Monitor Panel */}
        <div className="bg-white border-4 border-black p-4 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
           <span className="text-[10px] font-black tracking-widest uppercase mb-4 block border-b border-black pb-2 italic">Fleet Telemetry // Rig_Status</span>
           <div className="space-y-3">
              {rigs.map(rig => (
                <div key={rig.id} className="flex items-center justify-between">
                   <div>
                      <div className="text-[11px] font-black uppercase">{rig.name}</div>
                      <div className="text-[8px] opacity-40 mono uppercase">Rate: ${rig.dailyRate}/day</div>
                   </div>
                   <div className={`w-3 h-3 border-2 border-black ${rig.status === 'ACTIVE' ? 'bg-black' : rig.status === 'AVAILABLE' ? 'bg-emerald-500 animate-pulse' : 'bg-red-500'}`}></div>
                </div>
              ))}
           </div>
        </div>
      </div>
    </div>
  );
};
