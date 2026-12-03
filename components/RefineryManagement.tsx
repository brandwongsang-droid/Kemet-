
import React, { useState } from 'react';
import { Asset, ExpansionPhase } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, ComposedChart, Line, AreaChart, Area } from 'recharts';
import { optimizeBlending } from '../services/refineryService';

const EXPANSION_ROADMAP: ExpansionPhase[] = [
  { phase: 'CURRENT_RAMP', targetBPD: 650000, completionDate: '2025-Q4', readiness: 100 },
  { phase: 'OPTIMIZATION', targetBPD: 700000, completionDate: '2026-Q1', readiness: 85 },
  { phase: 'DUAL_TRAIN', targetBPD: 1400000, completionDate: '2028-Q2', readiness: 12 },
];

const MAINTENANCE_LOG = [
  { unit: 'RFCC_PRIMARY', status: 'SHUTDOWN', task: 'Catalyst Replacement (Honeywell)', eta: '2026-01-05' },
  { unit: 'CDU_1', status: 'ACTIVE', task: 'Throughput Optimization', eta: 'N/A' },
  { unit: 'PROPYLENE_PLANT', status: 'ACTIVE', task: 'Yield Tuning', eta: 'N/A' },
];

export const RefineryManagement: React.FC<{ assets: Asset[] }> = ({ assets }) => {
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [blendResult, setBlendResult] = useState<any>(null);

  const handleOptimizeBlending = async () => {
    setIsOptimizing(true);
    try {
      const inputs = { 'Bonny_Light': 450000, 'US_WTI': 200000 };
      const targets = { 'PMS_EuroV': 350000, 'AGO_LowSulfur': 250000 };
      const prices = { 'PMS': 699, 'AGO': 900 }; // Naira pricing
      const result = await optimizeBlending(inputs, targets, prices);
      setBlendResult(result);
    } catch (e) {
      console.error(e);
    } finally {
      setIsOptimizing(false);
    }
  };

  return (
    <div className="grid grid-cols-12 gap-4 h-full animate-in fade-in duration-500 pb-20">
      {/* Dangote KPI Grid */}
      <div className="col-span-12 grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'THROUGHPUT_BPD', value: '650,000', delta: '+7.6% YOY' },
          { label: 'REFINING_MARGIN', value: '$12.42/BBL', delta: 'NGN_SETTLED' },
          { label: 'GASOLINE_DAILY', value: '1.5B LITRES', delta: 'MONTHLY_CAP' },
          { label: 'MAINTENANCE_IMPACT', value: '-12%', delta: 'RFCC_PAUSE' },
        ].map((kpi, idx) => (
          <div key={idx} className="bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <span className="text-[10px] font-bold tracking-widest uppercase opacity-60 block mb-2">{kpi.label}</span>
            <div className="flex items-baseline justify-between">
              <span className="text-xl font-black mono">{kpi.value}</span>
              <span className={`text-[8px] font-bold px-1 py-0.5 border border-black ${kpi.delta === 'RFCC_PAUSE' ? 'bg-red-500 text-white border-red-500' : ''}`}>
                {kpi.delta}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Expansion Roadmap Visualization */}
      <div className="col-span-12 lg:col-span-8 bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] h-80">
        <div className="flex justify-between items-center mb-6 border-b border-black pb-2">
          <span className="text-[10px] font-bold tracking-widest uppercase italic">Expansion Roadmap // Africa's Single-Train Giant</span>
          <span className="text-[10px] font-black mono bg-black text-white px-1">TARGET: 1,400,000 BPD</span>
        </div>
        <ResponsiveContainer width="100%" height="80%">
          <AreaChart data={EXPANSION_ROADMAP}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
            <XAxis dataKey="phase" tick={{fontSize: 9, fontFamily: 'Space Mono'}} stroke="#000" />
            <YAxis tick={{fontSize: 9, fontFamily: 'Space Mono'}} stroke="#000" />
            <Tooltip contentStyle={{backgroundColor: '#fff', border: '2px solid #000', borderRadius: 0, fontSize: '10px'}} />
            <Area type="stepAfter" dataKey="targetBPD" stroke="#000" fill="#000" fillOpacity={0.1} strokeWidth={3} />
            <Area type="monotone" dataKey="readiness" stroke="#ff0000" fill="transparent" strokeWidth={1} strokeDasharray="5 5" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* RFCC Turnaround Panel */}
      <div className="col-span-12 lg:col-span-4 flex flex-col gap-4">
        <div className="bg-black text-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex-1 overflow-hidden">
          <div className="flex justify-between items-center mb-4 border-b border-white/20 pb-2">
            <span className="text-[10px] font-bold tracking-widest uppercase text-red-500 animate-pulse">Maintenance // Shutdown Tracker</span>
            <span className="text-[8px] bg-white text-black px-1 font-bold">RFCC_L1_OFFLINE</span>
          </div>
          <div className="space-y-4">
            {MAINTENANCE_LOG.map((m, i) => (
              <div key={i} className="border border-white/10 p-2">
                <div className="flex justify-between items-center mb-1">
                  <span className={`text-[10px] font-black uppercase ${m.status === 'SHUTDOWN' ? 'text-red-400' : 'text-green-400'}`}>{m.unit}</span>
                  <span className="text-[8px] opacity-40">{m.status}</span>
                </div>
                <div className="text-[9px] mono opacity-80 leading-tight">{m.task}</div>
                <div className="mt-2 text-[8px] italic opacity-40">EST_RETURN: {m.eta}</div>
              </div>
            ))}
          </div>
          <button className="w-full mt-4 py-3 border-2 border-white text-[11px] font-black uppercase hover:bg-white hover:text-black transition-all">
            CERTIFY_MAINTENANCE_HANDSHAKE
          </button>
        </div>
      </div>

      {/* Blending Optimizer Control */}
      <div className="col-span-12 bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex flex-col">
        <div className="flex justify-between items-center mb-4 border-b border-black pb-2">
          <span className="text-[10px] font-bold tracking-widest uppercase">Naira-for-Crude Blending Optimizer // spec: Euro-V</span>
          <button 
            onClick={handleOptimizeBlending}
            className="text-[9px] font-black bg-black text-white px-4 py-1 uppercase border border-black hover:bg-white hover:text-black"
          >
            {isOptimizing ? 'SOLVING_LP...' : 'EXECUTE_OPTIMAL_BLEND'}
          </button>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
           <div className="mono text-[10px] opacity-80 space-y-2">
              <div>> INGESTING CRUDE_SOURCE: NNPC_NAIRA_TRADED</div>
              <div>> CATALYTIC_MODEL: HONEYWELL_UOP_V5</div>
              {blendResult && (
                <div className="bg-gray-100 p-2 border border-black">
                   <div className="font-bold underline uppercase">Optimal Recipe:</div>
                   {blendResult.blendRecipe.map((r: any) => (
                     <div key={r.crudeId}>{r.crudeId}: {r.volume.toLocaleString()} BBL</div>
                   ))}
                   <div className="mt-2 text-green-700 font-bold">EST_REFINING_MARGIN: {blendResult.projectedGRM}/BBL</div>
                </div>
              )}
           </div>
           <div className="bg-gray-50 border border-black border-dashed p-4 flex items-center justify-center text-center">
              <div className="text-[10px] font-black uppercase opacity-40 italic">
                Simulating molecular yield under high-aromatic crude conditions...
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};
