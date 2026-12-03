
import React from 'react';
import { FraudEvent } from '../types';
import { ResponsiveContainer, ScatterChart, Scatter, XAxis, YAxis, ZAxis, CartesianGrid, Tooltip, Cell, AreaChart, Area } from 'recharts';

const MOCK_FRAUD: FraudEvent[] = [
  { id: 'FE-001', type: 'THEFT', description: 'Unlogged 50BBL drop in Sector 4', lat: 32.42, lon: 53.68, probability: 0.88, evidenceHash: '0x8f...41e' },
  { id: 'FE-002', type: 'METER_TAMPER', description: 'Pulse drift at PUMP-902', lat: 25.20, lon: 55.27, probability: 0.72, evidenceHash: '0x11...9bb' },
];

const ANOMALY_TREND = [
  { time: '00:00', score: 0.12 },
  { time: '04:00', score: 0.15 },
  { time: '08:00', score: 0.44 },
  { time: '12:00', score: 0.82 },
  { time: '16:00', score: 0.31 },
  { time: '20:00', score: 0.18 },
];

export const IntelligenceManagement: React.FC = () => {
  return (
    <div className="grid grid-cols-12 gap-4 h-full animate-in fade-in duration-500 pb-20">
      {/* Heatmap Proxy / Map */}
      <div className="col-span-12 lg:col-span-8 bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] h-96 relative overflow-hidden">
        <div className="flex justify-between items-center mb-4 border-b border-black pb-2">
          <span className="text-[10px] font-bold tracking-widest uppercase">Theft & Anomaly Heatmap // Global Spatial Intelligence</span>
          <span className="text-[8px] bg-black text-white px-2 py-1 font-bold">ISO_FOREST_CORE</span>
        </div>
        <ResponsiveContainer width="100%" height="90%">
          <ScatterChart>
            <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
            <XAxis type="number" dataKey="lat" hide domain={['auto', 'auto']} />
            <YAxis type="number" dataKey="lon" hide domain={['auto', 'auto']} />
            <ZAxis type="number" dataKey="probability" range={[100, 500]} />
            <Tooltip 
               cursor={{ strokeDasharray: '3 3' }} 
               contentStyle={{ backgroundColor: '#fff', border: '2px solid #000', borderRadius: 0, fontSize: '10px' }}
            />
            <Scatter name="Fraud" data={MOCK_FRAUD} fill="#000">
               {MOCK_FRAUD.map((entry, index) => (
                  <Cell key={index} fill={entry.probability > 0.8 ? '#000' : '#888'} />
               ))}
            </Scatter>
          </ScatterChart>
        </ResponsiveContainer>
        <div className="absolute bottom-6 left-6 border-2 border-black bg-white/90 p-2 mono text-[9px] font-black uppercase">
           > CLUSTERING_ACTIVE <br/>
           > PATTERN_MATCH: MOBILE_DIVERSION <br/>
           > CONFIDENCE: 84.1%
        </div>
      </div>

      {/* Anomaly Trend Chart */}
      <div className="col-span-12 lg:col-span-4 bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] h-96 flex flex-col">
        <span className="text-[10px] font-bold tracking-widest uppercase mb-4 border-b border-black pb-2">Systemic Anomaly Delta // 24H</span>
        <div className="flex-1">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={ANOMALY_TREND}>
               <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
               <XAxis dataKey="time" tick={{ fontSize: 9, fontFamily: 'Space Mono' }} stroke="#000" />
               <YAxis tick={{ fontSize: 9, fontFamily: 'Space Mono' }} stroke="#000" />
               <Tooltip contentStyle={{ backgroundColor: '#fff', border: '2px solid #000', borderRadius: 0, fontSize: '10px' }} />
               <Area type="stepAfter" dataKey="score" stroke="#000" fill="#000" fillOpacity={0.1} strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Fraud Event Ledger */}
      <div className="col-span-12 bg-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
        <div className="p-4 border-b-2 border-black bg-black text-white flex justify-between items-center">
          <span className="text-xs font-bold tracking-[0.2em] uppercase">Theft Intelligence & Enforcement Registry</span>
          <div className="mono text-[9px] font-bold uppercase opacity-60">
             Active_Investigations: 12
          </div>
        </div>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-black text-[10px] uppercase font-black tracking-widest">
              <th className="p-3 border-r border-black">Case_ID</th>
              <th className="p-3 border-r border-black">Modality</th>
              <th className="p-3 border-r border-black">Description // Forensic_Evidence</th>
              <th className="p-3 border-r border-black">Probability</th>
              <th className="p-3">Action_Status</th>
            </tr>
          </thead>
          <tbody className="mono text-[11px]">
            {MOCK_FRAUD.map((fe) => (
              <tr key={fe.id} className="border-b border-black hover:bg-gray-50 transition-colors">
                <td className="p-3 border-r border-black font-bold">{fe.id}</td>
                <td className="p-3 border-r border-black font-black">{fe.type}</td>
                <td className="p-3 border-r border-black">
                  <div className="font-bold">{fe.description}</div>
                  <div className="text-[8px] opacity-40 truncate">HASH: {fe.evidenceHash}</div>
                </td>
                <td className="p-3 border-r border-black">
                   <div className="flex items-center gap-2">
                     <div className="flex-1 h-2 border border-black p-[1px]">
                       <div className="h-full bg-black" style={{ width: `${fe.probability * 100}%` }}></div>
                     </div>
                     {(fe.probability * 100).toFixed(0)}%
                   </div>
                </td>
                <td className="p-3 uppercase font-black underline cursor-pointer hover:bg-black hover:text-white text-center">
                  RE_CALIBRATE
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="col-span-12 bg-black text-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <div className="flex justify-between items-center mb-4 border-b border-white/20 pb-2">
            <span className="text-[10px] font-bold tracking-widest uppercase">Security Engine // Enforcement Intelligence</span>
            <span className="text-[8px] bg-white text-black px-1 font-bold">NEURAL_NET_V4</span>
          </div>
          <div className="mono text-[9px] opacity-80 leading-relaxed">
             > ANALYZING_HISTORICAL_VOLUMETRICS... <br/>
             > DETECTING SPATIO-TEMPORAL RECURRENCE at KM-001 <br/>
             > AI_ADVISORY: Unauthorized flow patterns detected between 02:00-04:00 UTC at DEPOT_X. <br/>
             > PROBABILITY_OF_DIVERSION: 92% <br/>
             <div className="text-white font-black mt-2 underline">> ACTION: SECURING_ACCESS_GATES. DISPATCHING_AUDIT_TEAM.</div>
          </div>
      </div>
    </div>
  );
};
