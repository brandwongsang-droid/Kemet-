
import React, { useState, useEffect } from 'react';
import { Asset, TelemetryEvent } from '../types';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ScatterChart, Scatter, ZAxis, Cell, BarChart, Bar } from 'recharts';
import { securityFabric } from '../services/securityFabric';
import { CipherCell } from './CipherCell';

const BOREHOLE_ARRAY = [
  { x: 10, y: 10, type: 'INJECTION', status: 'ACTIVE', pressure: 142 },
  { x: 10, y: 20, type: 'RECOVERY', status: 'ACTIVE', yield: 84 },
  { x: 20, y: 10, type: 'INJECTION', status: 'MAINTENANCE', pressure: 0 },
  { x: 20, y: 20, type: 'RECOVERY', status: 'ACTIVE', yield: 92 },
  { x: 15, y: 15, type: 'MONITOR', status: 'NOMINAL', ph: 7.2 },
  { x: 5, y: 15, type: 'INJECTION', status: 'ACTIVE', pressure: 138 },
  { x: 25, y: 15, type: 'RECOVERY', status: 'ANOMALY', yield: 12 },
];

const RECOVERY_TREND = [
  { time: '00:00', yield: 45, concentration: 1.2 },
  { time: '04:00', yield: 48, concentration: 1.3 },
  { time: '08:00', yield: 42, concentration: 1.1 },
  { time: '12:00', yield: 55, concentration: 1.4 },
  { time: '16:00', yield: 52, concentration: 1.3 },
  { time: '20:00', yield: 50, concentration: 1.2 },
];

export const ISRDashboard: React.FC<{ assets: Asset[] }> = ({ assets }) => {
  const [activeArray, setActiveArray] = useState("ZONE_BETA_9");
  const [isOptimizing, setIsOptimizing] = useState(false);

  return (
    <div className="grid grid-cols-12 gap-4 h-full animate-in fade-in duration-500 pb-20">
      {/* ISR KPI Grid */}
      <div className="col-span-12 grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'NET_YIELD_CONCENTRATE', value: '142.4 kg/H', delta: '+4.2%' },
          { label: 'LIXIVIANT_PH', value: '2.14', delta: 'STABLE' },
          { label: 'INJECTION_PRESSURE', value: '1,421 PSI', delta: 'NOMINAL' },
          { label: 'BOREHOLE_UPTIME', value: '98.9%', delta: 'VALID' },
        ].map((kpi, idx) => (
          <div key={idx} className="bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <span className="text-[10px] font-bold tracking-widest uppercase opacity-60 block mb-2">{kpi.label}</span>
            <div className="flex items-baseline justify-between">
              <span className="text-xl font-black mono">{kpi.value}</span>
              <span className="text-[8px] font-bold px-1 py-0.5 border border-black">{kpi.delta}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Borehole Array Map */}
      <div className="col-span-12 lg:col-span-8 bg-white border-4 border-black p-4 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] h-[500px] relative overflow-hidden">
        <div className="flex justify-between items-center mb-4 border-b-2 border-black pb-2">
          <span className="text-[10px] font-black tracking-widest uppercase italic">Array Topology // Zone: {activeArray}</span>
          <div className="flex gap-2">
             <span className="text-[9px] font-bold px-2 py-0.5 bg-black text-white">LEACHING_MESH_ACTIVE</span>
          </div>
        </div>

        <ResponsiveContainer width="100%" height="90%">
          <ScatterChart margin={{ top: 40, right: 40, bottom: 40, left: 40 }}>
            <CartesianGrid strokeDasharray="5 5" stroke="#eee" />
            <XAxis type="number" dataKey="x" hide domain={[0, 30]} />
            <YAxis type="number" dataKey="y" hide domain={[0, 30]} />
            <ZAxis type="number" range={[200, 600]} />
            <Tooltip 
              cursor={{ strokeDasharray: '3 3' }}
              contentStyle={{ backgroundColor: '#000', border: '2px solid #fff', borderRadius: 0, color: '#fff', fontSize: '10px' }}
            />
            <Scatter name="Boreholes" data={BOREHOLE_ARRAY}>
              {BOREHOLE_ARRAY.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={entry.type === 'INJECTION' ? '#000' : entry.type === 'RECOVERY' ? '#a855f7' : '#22c55e'} 
                  className={entry.status === 'ANOMALY' ? 'animate-pulse' : ''}
                  stroke="#000"
                  strokeWidth={2}
                />
              ))}
            </Scatter>
          </ScatterChart>
        </ResponsiveContainer>

        <div className="absolute bottom-6 right-6 p-4 bg-black/90 text-white border-2 border-white space-y-1 mono text-[9px]">
           <div className="flex items-center gap-2 font-black underline mb-1 uppercase">Legend // Node Types</div>
           <div className="flex items-center gap-2"><span className="w-2 h-2 bg-white"></span> INJECTION_WELL</div>
           <div className="flex items-center gap-2"><span className="w-2 h-2 bg-purple-500"></span> RECOVERY_WELL</div>
           <div className="flex items-center gap-2"><span className="w-2 h-2 bg-green-500"></span> MONITOR_WELL</div>
        </div>
      </div>

      {/* AI Lixiviant Solver Terminal */}
      <div className="col-span-12 lg:col-span-4 flex flex-col gap-4">
        <div className="bg-black text-white border-4 border-black p-4 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex-1 flex flex-col overflow-hidden">
          <div className="flex justify-between items-center mb-4 border-b border-white/20 pb-2">
            <span className="text-[10px] font-black tracking-widest uppercase">Lixiviant_Optimization_AI</span>
            <span className="text-[8px] bg-white text-black px-1 font-bold">SOLVER_v4</span>
          </div>
          <div className="flex-1 mono text-[9px] space-y-3 opacity-80 leading-tight">
            <div className="text-green-400 font-bold">> ANALYZING_RECOVERY_PH... 2.14 [OPTIMAL]</div>
            <div>> REDOX_POTENTIAL: 420mV</div>
            <div>> DETECTING CONCENTRATION_GRADIENT...</div>
            <div className="border border-white/20 p-2 bg-white/5">
               SOLVER_PROPOSAL: <br/>
               - INCREASE FLOW: +12 L/m (Array_4) <br/>
               - ACID_BUFF: 0.05% H2SO4 <br/>
               - OBJECTIVE: Max(Yield) s.t. Ph < 2.5
            </div>
            <div className="text-yellow-400 animate-pulse">> ALERT: Pressure buildup at Injection Node #3</div>
            <div>> BROADCASTING_TRUTH_ANCHOR...</div>
          </div>
          <button 
            onClick={() => { setIsOptimizing(true); setTimeout(() => setIsOptimizing(false), 2000); }}
            className="w-full mt-4 py-3 border-2 border-white text-[11px] font-black uppercase hover:bg-white hover:text-black transition-all"
          >
            {isOptimizing ? 'COMPUTING_GRADIENT...' : 'EXECUTE_SOLVER_ADJUSTMENT'}
          </button>
        </div>
      </div>

      {/* Yield Recovery Analytics */}
      <div className="col-span-12 lg:col-span-8 bg-white border-4 border-black p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] h-80">
        <div className="flex justify-between items-center mb-6 border-b-2 border-black pb-2">
          <h3 className="text-xl font-black uppercase tracking-widest italic">Recovery Yield vs Lixiviant Strength</h3>
          <div className="flex gap-4 text-[9px] font-bold uppercase">
             <div className="flex items-center gap-1"><span className="w-2 h-0.5 bg-black"></span> CONC (%)</div>
             <div className="flex items-center gap-1"><span className="w-2 h-2 border-2 border-black"></span> YIELD (kg)</div>
          </div>
        </div>
        <ResponsiveContainer width="100%" height="80%">
          <AreaChart data={RECOVERY_TREND}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
            <XAxis dataKey="time" tick={{fontSize: 9, fontFamily: 'Space Mono'}} stroke="#000" />
            <YAxis tick={{fontSize: 9, fontFamily: 'Space Mono'}} stroke="#000" />
            <Tooltip contentStyle={{backgroundColor: '#fff', border: '2px solid #000', borderRadius: 0, fontSize: '10px'}} />
            <Area type="monotone" dataKey="yield" stroke="#000" fill="#000" fillOpacity={0.1} strokeWidth={3} />
            <Area type="stepAfter" dataKey="concentration" stroke="#a855f7" fill="transparent" strokeWidth={2} strokeDasharray="5 5" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Drilling Lifecycle Feed */}
      <div className="col-span-12 lg:col-span-4 bg-white border-4 border-black p-4 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex flex-col">
        <span className="text-[10px] font-bold tracking-widest uppercase mb-4 border-b border-black pb-2">Drilling Stack // Borehole_Construction</span>
        <div className="space-y-4">
           {[
             { name: 'WELL_B4-92', depth: '450m', status: 'CASING_SET', progress: 85 },
             { name: 'WELL_B4-93', depth: '120m', status: 'SPUDDING', progress: 12 },
             { name: 'WELL_B4-94', depth: '600m', status: 'ACIDIFYING', progress: 98 },
           ].map((well, idx) => (
             <div key={idx} className="space-y-1">
                <div className="flex justify-between text-[10px] font-black uppercase">
                   <span>{well.name}</span>
                   <span className="opacity-40">{well.status}</span>
                </div>
                <div className="w-full h-2 border border-black p-[1px]">
                   <div className="h-full bg-black" style={{ width: `${well.progress}%` }}></div>
                </div>
                <div className="text-[8px] mono opacity-60">TARGET_DEPTH: 650M // CUR: {well.depth}</div>
             </div>
           ))}
        </div>
        <button className="mt-auto w-full py-2 border-2 border-black text-[9px] font-black uppercase hover:bg-black hover:text-white transition-all">
          INITIATE_NEW_SPUD
        </button>
      </div>
    </div>
  );
};
