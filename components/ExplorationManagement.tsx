
import React, { useState } from 'react';
import { SeismicSurvey, Prospect, Asset } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, ReferenceLine } from 'recharts';

const MOCK_SURVEYS: SeismicSurvey[] = [
  { id: 'S-882-X', assetId: 'KM-001', traces: 14200, samplingRate: 2000, date: '2024-05-12' },
  { id: 'S-901-Y', assetId: 'KM-002', traces: 98000, samplingRate: 4000, date: '2024-05-15' },
];

const MOCK_PROSPECTS: Prospect[] = [
  { id: 'P-ALPHA', name: 'ZAGROS_NORTH_FOLD', reserves: 1450, risk: 0.22, cost: 450, rank: 1 },
  { id: 'P-BETA', name: 'BASRA_DEEP_SHELF', reserves: 890, risk: 0.45, cost: 220, rank: 2 },
  { id: 'P-GAMMA', name: 'MAINLINE_EXTENSION', reserves: 120, risk: 0.12, cost: 85, rank: 3 },
];

// 2D Slice of a Geological Model (Heatmap proxy)
const GRID_DATA = Array.from({ length: 10 }).flatMap((_, x) => 
  Array.from({ length: 10 }).map((_, y) => ({
    x,
    y,
    density: Math.random() * 100
  }))
);

export const ExplorationManagement: React.FC<{ assets: Asset[] }> = ({ assets }) => {
  return (
    <div className="grid grid-cols-12 gap-4 h-full animate-in fade-in duration-500">
      {/* Seismic Visualization (Schematic) */}
      <div className="col-span-12 lg:col-span-7 bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] h-[400px]">
        <div className="flex justify-between items-center mb-6 border-b border-black pb-2">
           <span className="text-[10px] font-bold tracking-widest uppercase">Subsurface Geological Grid // Cross-Section Slice</span>
           <span className="text-[10px] mono">Depth: 4,500m</span>
        </div>
        
        <div className="grid grid-cols-10 grid-rows-10 h-full gap-1 border border-black p-1 bg-gray-50">
          {GRID_DATA.map((point, i) => (
            <div 
              key={i} 
              className="border-[0.5px] border-black/20"
              style={{ backgroundColor: `rgba(0, 0, 0, ${point.density / 100})` }}
              title={`Density: ${point.density.toFixed(1)}`}
            ></div>
          ))}
        </div>
        <div className="flex justify-between mt-2 text-[9px] mono font-bold uppercase">
           <span>X_OFFSET: 0.0</span>
           <span>STRATA_DENSITY_MAP</span>
           <span>X_OFFSET: 1.0</span>
        </div>
      </div>

      {/* Prospect Ranking */}
      <div className="col-span-12 lg:col-span-5 flex flex-col gap-4">
        <div className="bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex-1 overflow-hidden flex flex-col">
           <div className="flex justify-between items-center mb-4 border-b border-black pb-2">
            <span className="text-[10px] font-bold tracking-widest uppercase">Prospect Ranking // Multi-Objective optimization</span>
            <span className="text-[8px] bg-black text-white px-1 font-bold">PuLP_SOLVER</span>
          </div>
          
          <div className="space-y-4 overflow-y-auto pr-2">
            {MOCK_PROSPECTS.map(p => (
              <div key={p.id} className="border border-black p-3 flex justify-between items-start">
                 <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-black uppercase">{p.name}</span>
                      <span className="text-[9px] px-1 border border-black mono">RANK_{p.rank}</span>
                    </div>
                    <div className="text-[9px] opacity-60 mono uppercase">
                      RESERVES: {p.reserves}M bbl // COST: ${p.cost}M
                    </div>
                 </div>
                 <div className="text-right">
                    <div className="text-[10px] font-black">RISK: {(p.risk * 100).toFixed(0)}%</div>
                    <div className="w-16 h-1 border border-black mt-1">
                       <div className="h-full bg-black" style={{ width: `${p.risk * 100}%` }}></div>
                    </div>
                 </div>
              </div>
            ))}
          </div>
          
          <button className="w-full mt-4 py-3 border-2 border-black bg-black text-white text-[11px] font-black uppercase hover:bg-white hover:text-black transition-all">
            RUN_PROSPECT_OPTIMIZATION
          </button>
        </div>
      </div>

      {/* Seismic Registry */}
      <div className="col-span-12 bg-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
        <div className="p-4 border-b-2 border-black bg-black text-white flex justify-between items-center">
          <span className="text-xs font-bold tracking-[0.2em] uppercase">Seismic Data Ingestion Ledger // ObsPy Core</span>
          <button className="text-[9px] border border-white px-2 py-1 font-bold hover:bg-white hover:text-black transition-all">
            INGEST_SEG_Y_STREAM
          </button>
        </div>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-black text-[10px] uppercase font-black tracking-widest">
              <th className="p-3 border-r border-black">Survey_ID</th>
              <th className="p-3 border-r border-black">Asset_Source</th>
              <th className="p-3 border-r border-black">Traces</th>
              <th className="p-3 border-r border-black">Sampling_Rate</th>
              <th className="p-3">Ingestion_Date</th>
            </tr>
          </thead>
          <tbody className="mono text-[11px]">
            {MOCK_SURVEYS.map((s) => (
              <tr key={s.id} className="border-b border-black hover:bg-gray-50">
                <td className="p-3 border-r border-black font-bold">{s.id}</td>
                <td className="p-3 border-r border-black uppercase font-bold">{assets.find(a => a.id === s.assetId)?.name}</td>
                <td className="p-3 border-r border-black">{s.traces.toLocaleString()}</td>
                <td className="p-3 border-r border-black">{s.samplingRate} Hz</td>
                <td className="p-3">{s.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {/* Exploration Intelligence terminal */}
      <div className="col-span-12 bg-black text-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <div className="flex justify-between items-center mb-4 border-b border-white/20 pb-2">
            <span className="text-[10px] font-bold tracking-widest uppercase">Foundry AI // Subsurface Intelligence</span>
            <span className="text-[8px] bg-white text-black px-1 font-bold">GEOLOGICAL_ANALYST</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
             <div className="mono text-[10px] opacity-80 space-y-2">
                <div>> ANALYZING SEISMIC_SURVEY S-901-Y...</div>
                <div>> PATTERN_MATCH: POTENTIAL_FOLD_TRAP DETECTED</div>
                <div>> DEPTH_ESTIMATE: 3,200M TO 4,800M</div>
                <div className="text-white font-black">> RECOMMENDATION: INITIATE CORE_SAMPLING AT COORDINATES 32.427° N</div>
             </div>
             <div className="border border-white/20 p-3 text-[9px] mono space-y-2">
                <div className="font-black underline uppercase">Optimization_Output:</div>
                <div>Objective: Maximize E[Reserves] - λ * Cost</div>
                <div>Result: Prospect P-ALPHA Rank #1</div>
                <div>Drilling_Likelihood_Success: 78%</div>
             </div>
          </div>
      </div>
    </div>
  );
};
