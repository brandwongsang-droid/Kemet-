
import React, { useState, useEffect } from 'react';
import { SentinelThreat, EvolutionRecord, WorkerCheckIn } from '../types';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, LineChart, Line, ZAxis } from 'recharts';
import { securityFabric } from '../services/securityFabric';

const MOCK_THREATS: SentinelThreat[] = [
  { id: 'T-842', type: 'COORDINATED_THEFT', severity: 'CRITICAL', probability: 0.94, timestamp: '12:44', metadata: { cluster_density: 0.88, origin: 'ZONE_4' } },
  { id: 'T-102', type: 'LOCATION_SPOOF', severity: 'HIGH', probability: 0.82, timestamp: '12:12', metadata: { drift_km: 4.2 } },
  { id: 'T-99', type: 'IDENTITY_CLONE', severity: 'MEDIUM', probability: 0.45, timestamp: '11:30', metadata: { auth_failure_count: 12 } },
];

const EVOLUTION_DATA: EvolutionRecord[] = [
  { iteration: 1, fitness: 0.42, loss: 0.88, timestamp: '10:00' },
  { iteration: 10, fitness: 0.58, loss: 0.64, timestamp: '11:00' },
  { iteration: 25, fitness: 0.74, loss: 0.32, timestamp: '12:00' },
  { iteration: 50, fitness: 0.89, loss: 0.12, timestamp: '13:00' },
];

const CLUSTER_DATA = [
  { x: 32.42, y: 53.68, size: 400, group: 'A' },
  { x: 32.43, y: 53.69, size: 300, group: 'A' },
  { x: 32.41, y: 53.67, size: 500, group: 'A' },
  { x: 30.50, y: 47.78, size: 100, group: 'B' },
  { x: 29.12, y: 45.22, size: 150, group: 'C' },
];

export const SentinelManagement: React.FC = () => {
  const [activeIteration, setActiveIteration] = useState(50);
  const [isEvolving, setIsEvolving] = useState(false);
  const [lastAudit, setLastAudit] = useState<any>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      if (isEvolving) {
        setActiveIteration(prev => prev + 1);
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [isEvolving]);

  return (
    <div className="grid grid-cols-12 gap-4 h-full animate-in fade-in duration-500 pb-20">
      {/* AI Sentinel Header */}
      <div className="col-span-12">
        <div className="bg-black text-white border-2 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center justify-between relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <div className="grid grid-cols-20 grid-rows-10 gap-1 w-full h-full">
              {[...Array(200)].map((_, i) => (
                <div key={i} className="border border-white/20"></div>
              ))}
            </div>
          </div>
          <div className="relative z-10 flex items-center gap-8">
            <div className="w-16 h-16 border-4 border-white flex items-center justify-center bg-white text-black text-3xl font-black italic">
              SL
            </div>
            <div>
              <h2 className="text-2xl font-black uppercase tracking-[0.2em]">Phraus Labs // AI Sentinel</h2>
              <p className="text-[10px] font-bold opacity-50 uppercase tracking-[0.3em]">Cross-Module Anomaly Synth // Zero-Knowledge Auditor</p>
            </div>
          </div>
          <div className="relative z-10 flex gap-4">
             <div className="text-right">
                <div className="text-[9px] font-bold opacity-50 uppercase">Global_Trust_Index</div>
                <div className="text-2xl font-black mono text-green-500">0.9982</div>
             </div>
             <button 
               onClick={() => setIsEvolving(!isEvolving)}
               className={`border-2 px-6 py-2 text-[10px] font-black uppercase transition-all ${isEvolving ? 'bg-white text-black border-white animate-pulse' : 'border-white hover:bg-white hover:text-black'}`}
             >
                {isEvolving ? 'SCANNING_ENTROPY...' : 'INITIATE_DEEP_AUDIT'}
             </button>
          </div>
        </div>
      </div>

      {/* Cross-Module Handshake Matrix */}
      <div className="col-span-12 lg:col-span-4 bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] h-80 flex flex-col">
        <span className="text-[10px] font-bold tracking-widest uppercase mb-4 border-b border-black pb-2 italic">Module Handshake Matrix</span>
        <div className="flex-1 grid grid-cols-3 grid-rows-3 gap-2 p-2">
           {['HR', 'ASSET', 'FIN', 'OPS', 'SENT', 'LEGAL', 'MKT', 'LOG', 'ERP'].map((m, i) => (
             <div key={m} className={`border border-black flex flex-col items-center justify-center p-1 transition-all ${Math.random() > 0.8 ? 'bg-red-500 text-white animate-pulse' : 'bg-gray-50'}`}>
                <span className="text-[10px] font-black">{m}</span>
                <div className="flex gap-[1px] mt-1">
                   <div className="w-1 h-1 bg-current opacity-20"></div>
                   <div className="w-1 h-1 bg-current"></div>
                   <div className="w-1 h-1 bg-current opacity-40"></div>
                </div>
             </div>
           ))}
        </div>
        <div className="mt-2 text-[8px] mono font-bold uppercase opacity-60">
           Status: Cross-referencing L1_Ledger vs Human_Behavioral_Map
        </div>
      </div>

      {/* Evolution Engine Plot */}
      <div className="col-span-12 lg:col-span-8 bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] h-80 flex flex-col">
        <div className="flex justify-between items-center mb-6 border-b border-black pb-2">
          <span className="text-[10px] font-bold tracking-widest uppercase">Self-Evolving Neural Engine // Detection Accuracy</span>
          <span className="text-[8px] bg-black text-white px-1 font-bold uppercase">Iteration_{activeIteration}</span>
        </div>
        <div className="flex-1">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={EVOLUTION_DATA}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
              <XAxis dataKey="iteration" tick={{ fontSize: 9, fontFamily: 'Space Mono' }} stroke="#000" />
              <YAxis tick={{ fontSize: 9, fontFamily: 'Space Mono' }} stroke="#000" />
              <Tooltip contentStyle={{ backgroundColor: '#fff', border: '2px solid #000', borderRadius: 0, fontSize: '10px' }} />
              <Line type="monotone" dataKey="fitness" stroke="#000" strokeWidth={3} dot={{ fill: '#000', r: 4 }} />
              <Line type="monotone" dataKey="loss" stroke="#888" strokeWidth={1} strokeDasharray="5 5" dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Sentinel Intelligence Terminal */}
      <div className="col-span-12 lg:col-span-4 bg-black text-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex flex-col h-96">
        <div className="flex justify-between items-center mb-4 border-b border-white/20 pb-2">
          <span className="text-[10px] font-bold tracking-widest uppercase">Sentinel Intelligence // EvoShield</span>
          <span className="text-[8px] bg-white text-black px-1 font-bold uppercase">X-MODULE_ACTIVE</span>
        </div>
        <div className="flex-1 mono text-[9px] space-y-4 overflow-y-auto opacity-80 leading-tight">
          <div className="text-green-400 font-bold">> RUNNING_CROSS_MODULE_AUDIT (Audit_Hash: 0x822A)</div>
          <div>> HR: Employee EMP-004 status: ON_SITE</div>
          <div>> ASSET: KM-002 status: ANOMALY (METER_TAMPER)</div>
          <div className="text-red-500 font-bold">> DISCREPANCY: Worker access to malfunctioning meter without WORK_ORDER_TICKET.</div>
          <div className="border border-white/20 p-2 bg-white/5">
             REINFORCEMENT_LEARNING_UPDATE: <br/>
             Identity_Trust: 0.14 <br/>
             Logic_Path: ACCESS -> UNMAPPED -> ANOMALY <br/>
             Action: REVOKE_CLEARANCE_TEMPORARY
          </div>
          <div>> SYNCING TRUTH_ANCHOR with BLOCKCHAIN...</div>
          <div className="animate-pulse">> WAITING_FOR_ENTROPY_CONFIRMATION...</div>
        </div>
        <button className="w-full mt-4 py-3 border-2 border-white text-[11px] font-black uppercase hover:bg-white hover:text-black transition-all">
          SIGN_ENFORCEMENT_ORDER
        </button>
      </div>

      {/* Threat Registry */}
      <div className="col-span-12 lg:col-span-8 bg-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
        <div className="p-4 border-b-2 border-black bg-black text-white flex justify-between items-center">
          <span className="text-xs font-bold tracking-[0.2em] uppercase">Cross-Module Anomaly Registry</span>
          <div className="mono text-[9px] font-bold uppercase opacity-60">
             SENTINEL_UPTIME: 1,421H 12M
          </div>
        </div>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-black text-[10px] uppercase font-black tracking-widest">
              <th className="p-3 border-r border-black">Threat_ID</th>
              <th className="p-3 border-r border-black">Origin // Rationale</th>
              <th className="p-3 border-r border-black">Module_Handshake</th>
              <th className="p-3 border-r border-black">Severity</th>
              <th className="p-3">Decision</th>
            </tr>
          </thead>
          <tbody className="mono text-[11px]">
            {MOCK_THREATS.map((t) => (
              <tr key={t.id} className="border-b border-black hover:bg-gray-50 transition-colors">
                <td className="p-3 border-r border-black font-bold">{t.id}</td>
                <td className="p-3 border-r border-black">
                   <div className="font-black uppercase">{t.type}</div>
                   <div className="text-[8px] opacity-40 uppercase">Rationale: HR/ASSET_INCONSISTENCY</div>
                </td>
                <td className="p-3 border-r border-black">
                   <div className="flex gap-1">
                      <span className="text-[8px] px-1 bg-black text-white">HR</span>
                      <span className="text-[8px] px-1 bg-black text-white">ASSET</span>
                      <span className="text-[8px] px-1 border border-black opacity-30">FIN</span>
                   </div>
                </td>
                <td className="p-3 border-r border-black">
                   <span className={`px-2 py-0.5 border border-black font-bold text-[9px] ${t.severity === 'CRITICAL' ? 'bg-red-500 text-white border-red-500 animate-pulse' : ''}`}>
                      {t.severity}
                   </span>
                </td>
                <td className="p-3 flex gap-2">
                   <button className="flex-1 py-1 text-[8px] font-black border border-black uppercase hover:bg-black hover:text-white">ISOLATE</button>
                   <button className="flex-1 py-1 text-[8px] font-black border border-black uppercase hover:bg-black hover:text-white">DISMISS</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
