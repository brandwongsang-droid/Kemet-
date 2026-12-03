
import React, { useState } from 'react';
import { OptimizationRecommendation } from '../types';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell, RadarChart, PolarGrid, PolarAngleAxis, Radar } from 'recharts';

const MOCK_RECS: OptimizationRecommendation[] = [
  { id: 'REC-001', module: 'HR', description: 'Shift 4 contractors from Refinery to Drill to avoid $12k opex burn.', priority: 0.92, impact: 'HIGH', status: 'PENDING' },
  { id: 'REC-002', module: 'FINANCE', description: 'Hedge 45% of current storage capacity at spot +2% to maximize spread.', priority: 0.78, impact: 'MEDIUM', status: 'PENDING' },
];

const CROSS_MODULE_DATA = [
  { subject: 'HR_EFF', A: 91, full: 100 },
  { subject: 'FIN_ROI', A: 72, full: 100 },
  { subject: 'OPS_BURN', A: 45, full: 100 },
  { subject: 'REG_COMP', A: 98, full: 100 },
  { subject: 'MARKT_CAP', A: 85, full: 100 },
];

export const OrchestratorManagement: React.FC = () => {
  const [isSimulating, setIsSimulating] = useState(false);

  const runSimulation = () => {
    setIsSimulating(true);
    setTimeout(() => setIsSimulating(false), 3000);
  };

  return (
    <div className="grid grid-cols-12 gap-4 h-full animate-in fade-in duration-500 pb-20">
      {/* What-If Simulator Panel */}
      <div className="col-span-12 lg:col-span-7 bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex flex-col h-[500px]">
        <div className="flex justify-between items-center mb-4 border-b border-black pb-2">
          <span className="text-[10px] font-bold tracking-widest uppercase">Predictive Digital Twin // "What-If" Simulation</span>
          <span className="text-[8px] bg-black text-white px-2 py-1 font-bold">MONTE_CARLO_V12</span>
        </div>
        
        <div className="flex-1 border border-black p-4 bg-gray-50 flex flex-col">
           <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="space-y-1">
                 <span className="text-[9px] font-bold uppercase opacity-50">Scenario_Variable_1: CRUDE_PRICE_DELTA</span>
                 <input type="range" className="w-full h-1 bg-black accent-black rounded-none appearance-none" />
              </div>
              <div className="space-y-1">
                 <span className="text-[9px] font-bold uppercase opacity-50">Scenario_Variable_2: PIPELINE_DOWNTIME</span>
                 <input type="range" className="w-full h-1 bg-black accent-black rounded-none appearance-none" />
              </div>
           </div>
           
           <div className="flex-1 flex items-center justify-center border-2 border-black border-dashed">
              {isSimulating ? (
                 <div className="flex flex-col items-center gap-4">
                    <div className="w-8 h-8 border-4 border-black border-t-transparent animate-spin"></div>
                    <span className="text-[10px] mono font-black animate-pulse">COMPUTING_STOCHASTIC_OUTCOMES...</span>
                 </div>
              ) : (
                 <div className="text-center">
                    <span className="text-[10px] mono opacity-40">READY_FOR_SIMULATION_PARAMETERS</span>
                 </div>
              )}
           </div>

           <button 
             onClick={runSimulation}
             className="w-full mt-4 py-3 bg-black text-white text-[11px] font-black uppercase hover:bg-white hover:text-black border-2 border-black transition-all"
           >
              EXECUTE_PREDICTIVE_SIMULATION
           </button>
        </div>
      </div>

      {/* Cross-Module Radar */}
      <div className="col-span-12 lg:col-span-5 bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] h-[500px] flex flex-col">
        <span className="text-[10px] font-bold tracking-widest uppercase mb-4 border-b border-black pb-2">Integrated System Health // Cross-Module Sync</span>
        <div className="flex-1">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={CROSS_MODULE_DATA}>
              <PolarGrid stroke="#eee" />
              <PolarAngleAxis dataKey="subject" tick={{fontSize: 9, fontFamily: 'Space Mono'}} />
              <Radar name="System" dataKey="A" stroke="#000" fill="#000" fillOpacity={0.1} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* AI Recommendations */}
      <div className="col-span-12 bg-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
        <div className="p-4 border-b-2 border-black bg-black text-white flex justify-between items-center">
          <span className="text-xs font-bold tracking-[0.2em] uppercase">Autonomous Decision Recommendations // Policy Engine</span>
        </div>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-black text-[10px] uppercase font-black tracking-widest">
              <th className="p-3 border-r border-black">Target_Module</th>
              <th className="p-3 border-r border-black">Recommendation // Logic_Rationale</th>
              <th className="p-3 border-r border-black">Impact_Score</th>
              <th className="p-3">Governance_Action</th>
            </tr>
          </thead>
          <tbody className="mono text-[11px]">
            {MOCK_RECS.map((rec) => (
              <tr key={rec.id} className="border-b border-black hover:bg-gray-50">
                <td className="p-3 border-r border-black font-black">{rec.module}</td>
                <td className="p-3 border-r border-black">
                  <div className="font-bold">{rec.description}</div>
                  <div className="text-[8px] opacity-60 mt-1 uppercase">LOGIC: LP_MINIMIZE_COST(LAMBDA_0.4)</div>
                </td>
                <td className="p-3 border-r border-black">
                   <span className={`px-2 py-0.5 border-2 border-black font-black text-[10px] ${rec.impact === 'HIGH' ? 'bg-black text-white' : ''}`}>
                      {rec.impact}
                   </span>
                </td>
                <td className="p-3 flex gap-2">
                   <button className="flex-1 py-1 text-[9px] font-black border border-black uppercase hover:bg-black hover:text-white transition-all">APPROVE</button>
                   <button className="flex-1 py-1 text-[9px] font-black border border-black uppercase hover:bg-black hover:text-white transition-all">DISMISS</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
