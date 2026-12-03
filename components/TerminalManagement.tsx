
import React, { useState } from 'react';
import { StorageTank, ThroughputRecord, Asset } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, AreaChart, Area } from 'recharts';
import { reconcileInventory, optimizeTerminalScheduling } from '../services/terminalService';

const MOCK_TANKS: StorageTank[] = [
  { id: 'TNK-101', assetId: 'TERM-01', capacity: 100000, currentLevel: 72000, status: 'ACTIVE' },
  { id: 'TNK-102', assetId: 'TERM-01', capacity: 100000, currentLevel: 45000, status: 'ACTIVE' },
  { id: 'TNK-103', assetId: 'TERM-01', capacity: 50000, currentLevel: 12000, status: 'MAINTENANCE' },
];

const THROUGHPUT_DATA = [
  { time: '08:00', inflow: 1200, outflow: 800 },
  { time: '10:00', inflow: 1500, outflow: 1200 },
  { time: '12:00', inflow: 800, outflow: 2200 },
  { time: '14:00', inflow: 2000, outflow: 1500 },
  { time: '16:00', inflow: 1800, outflow: 1900 },
];

export const TerminalManagement: React.FC<{ assets: Asset[] }> = ({ assets }) => {
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [terminalLog, setTerminalLog] = useState<string | null>(null);
  const [forensicResult, setForensicResult] = useState<any>(null);

  const handleRunOptimization = async () => {
    setIsOptimizing(true);
    setTerminalLog("Loading berth schedules... Analyzing tank levels...");
    try {
      const result = await optimizeTerminalScheduling(MOCK_TANKS, []);
      setTerminalLog(`SOLVED: ${result.operationalRisk}`);
    } catch (e) {
      setTerminalLog("SOLVER_ERROR: Logic interrupt.");
    } finally {
      setIsOptimizing(false);
    }
  };

  const handleForensicRecon = async (tank: StorageTank) => {
    setIsOptimizing(true);
    try {
      const result = await reconcileInventory(tank.currentLevel + 500, tank.currentLevel, {});
      setForensicResult(result);
    } catch (e) {
      console.error(e);
    } finally {
      setIsOptimizing(false);
    }
  };

  return (
    <div className="grid grid-cols-12 gap-4 h-full animate-in fade-in duration-500">
      {/* Tank Level Dashboard */}
      <div className="col-span-12 lg:col-span-8 bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
        <div className="flex justify-between items-center mb-6 border-b border-black pb-2">
          <span className="text-[10px] font-bold tracking-widest uppercase">Terminal Tank Farm // Real-Time Volumetrics</span>
          <span className="text-[10px] mono font-bold bg-black text-white px-1">ACTIVE_RECON_LOOP: 24/7</span>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {MOCK_TANKS.map(tank => (
            <div key={tank.id} className="border-2 border-black p-4 flex flex-col items-center">
              <div className="w-20 h-32 border-2 border-black relative overflow-hidden bg-gray-100">
                <div 
                  className="absolute bottom-0 w-full bg-black transition-all duration-1000"
                  style={{ height: `${(tank.currentLevel / tank.capacity) * 100}%` }}
                ></div>
                <div className="absolute inset-0 flex items-center justify-center mix-blend-difference text-white mono text-[10px] font-bold">
                  {((tank.currentLevel / tank.capacity) * 100).toFixed(0)}%
                </div>
              </div>
              <div className="mt-4 text-center">
                <div className="text-xs font-black uppercase">{tank.id}</div>
                <div className="text-[9px] mono opacity-60">
                  {tank.currentLevel.toLocaleString()} / {tank.capacity.toLocaleString()} BBL
                </div>
                <button 
                  onClick={() => handleForensicRecon(tank)}
                  className="mt-2 text-[8px] border border-black px-2 py-0.5 font-bold uppercase hover:bg-black hover:text-white"
                >
                  Forensic_Check
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Terminal Optimizer Terminal */}
      <div className="col-span-12 lg:col-span-4 flex flex-col gap-4">
        <div className="bg-black text-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex-1 flex flex-col">
          <div className="flex justify-between items-center mb-4 border-b border-white/20 pb-2">
            <span className="text-[10px] font-bold tracking-widest uppercase">Terminal Scheduler // AI Core</span>
            <span className="text-[8px] bg-white text-black px-1 font-bold">BERTH_ALLOC_v2</span>
          </div>
          <div className="flex-1 mono text-[9px] space-y-3 overflow-y-auto pr-2 opacity-80">
            <div>> SCANNING_INCOMING_VESSELS...</div>
            <div>> DETECTING_BERTH_CONGESTION (LOW)</div>
            {isOptimizing ? (
              <div className="animate-pulse">> EXECUTING_LP_SOLVER...</div>
            ) : terminalLog ? (
              <div className="text-green-400">> {terminalLog}</div>
            ) : (
              <div className="opacity-40">> WAITING_FOR_OPTIMIZATION_INPUT</div>
            )}
            {forensicResult && (
              <div className="mt-4 p-2 border border-white/20 bg-white/5">
                <div className="text-white font-bold uppercase underline">Forensic_Analysis:</div>
                <div>TYPE: {forensicResult.discrepancyType}</div>
                <div className={forensicResult.theftProbability > 0.5 ? "text-red-500 font-bold" : ""}>
                  THEFT_PROB: {(forensicResult.theftProbability * 100).toFixed(1)}%
                </div>
                <div className="text-[8px] mt-1 opacity-60">{forensicResult.reasoning}</div>
              </div>
            )}
          </div>
          <button 
            onClick={handleRunOptimization}
            disabled={isOptimizing}
            className="w-full mt-4 py-3 border-2 border-white text-[11px] font-black uppercase hover:bg-white hover:text-black transition-all"
          >
            {isOptimizing ? 'SOLVING...' : 'OPTIMIZE_BERTH_WINDOWS'}
          </button>
        </div>
      </div>

      {/* Throughput Chart */}
      <div className="col-span-12 lg:col-span-8 bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] h-64">
        <div className="flex justify-between items-center mb-4 border-b border-black pb-2">
          <span className="text-[10px] font-bold tracking-widest uppercase">Terminal Throughput // Volumetric Net Change</span>
          <div className="flex gap-4 text-[9px] font-bold uppercase">
             <div className="flex items-center gap-1"><span className="w-2 h-0.5 bg-black"></span> INFLOW</div>
             <div className="flex items-center gap-1"><span className="w-2 h-0.5 bg-gray-300"></span> OUTFLOW</div>
          </div>
        </div>
        <ResponsiveContainer width="100%" height="80%">
          <AreaChart data={THROUGHPUT_DATA}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
            <XAxis dataKey="time" tick={{fontSize: 9, fontFamily: 'Space Mono'}} stroke="#000" />
            <YAxis tick={{fontSize: 9, fontFamily: 'Space Mono'}} stroke="#000" />
            <Tooltip contentStyle={{backgroundColor: '#fff', border: '2px solid #000', borderRadius: 0, fontSize: '10px'}} />
            <Area type="stepAfter" dataKey="inflow" stroke="#000" fill="#000" fillOpacity={0.1} strokeWidth={2} />
            <Area type="stepAfter" dataKey="outflow" stroke="#999" fill="#f0f0f0" fillOpacity={0.5} strokeWidth={1} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Terminal Registry */}
      <div className="col-span-12 lg:col-span-4 bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex flex-col">
        <span className="text-[10px] font-bold tracking-widest uppercase mb-4 block border-b border-black pb-2">Terminal Registry // Hub Status</span>
        <div className="space-y-4 overflow-y-auto pr-2">
          {assets.filter(a => a.type === 'PUMP' || a.id === 'KM-003').map(asset => (
             <div key={asset.id} className="border border-black p-3">
               <div className="flex justify-between items-center mb-1">
                 <span className="text-xs font-black uppercase">{asset.name}</span>
                 <span className={`text-[8px] font-bold px-1 border border-black ${asset.status === 'ANOMALY' ? 'bg-black text-white' : ''}`}>
                   {asset.status}
                 </span>
               </div>
               <div className="text-[9px] mono opacity-60 uppercase">
                 CAPACITY_AVAIL: 125,000 BBL // THROUGHPUT: {asset.moleculeFlow}L/S
               </div>
             </div>
          ))}
        </div>
      </div>
    </div>
  );
};
