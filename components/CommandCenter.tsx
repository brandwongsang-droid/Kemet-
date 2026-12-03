
import React, { useState, useEffect } from 'react';
import { ProductionStatus, PaaSConnector, Asset, TelemetryEvent } from '../types';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { securityFabric } from '../services/securityFabric';

const MOCK_READINESS: ProductionStatus[] = [
  { module: 'DRILLING_CORE', isLocked: true, ledgerAnchored: true, lastAudit: '2025-05-20', readinessScore: 1.0 },
  { module: 'REFINERY_RAMP', isLocked: true, ledgerAnchored: true, lastAudit: '2025-05-21', readinessScore: 0.98 },
  { module: 'SENTINEL_AI', isLocked: true, ledgerAnchored: true, lastAudit: '2025-05-21', readinessScore: 1.0 },
  { module: 'NAIRA_SETTLE', isLocked: false, ledgerAnchored: true, lastAudit: '2025-05-19', readinessScore: 0.85 },
];

const MOCK_PAAS: PaaSConnector[] = [
  { id: 'C-882', externalSystem: 'SAP', latencyMs: 42, syncStatus: 'SYNCHRONIZED', throughput: '1.2 GB/H' },
  { id: 'C-901', externalSystem: 'SCADA', latencyMs: 8, syncStatus: 'SYNCHRONIZED', throughput: '450 MB/H' },
  { id: 'C-112', externalSystem: 'ORACLE', latencyMs: 142, syncStatus: 'DRIFT', throughput: '84 MB/H' },
];

export const CommandCenter: React.FC<{ assets: Asset[], telemetry: TelemetryEvent[] }> = ({ assets, telemetry }) => {
  const [fpoActive, setFpoActive] = useState(false);
  const [systemLoad, setSystemLoad] = useState<any[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setSystemLoad(prev => [...prev.slice(-19), { time: new Date().toLocaleTimeString(), load: Math.random() * 100 }]);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="grid grid-cols-12 gap-4 h-full animate-in fade-in duration-500 pb-20">
      {/* C2 Root Header */}
      <div className="col-span-12 bg-black text-white p-6 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex flex-col md:flex-row justify-between items-start md:items-center gap-6 overflow-hidden relative">
        <div className="relative z-10">
          <h2 className="text-4xl font-black italic tracking-tighter uppercase mb-1">Foundry Kernel // C2_COMMAND</h2>
          <p className="text-[10px] font-bold opacity-50 uppercase tracking-[0.4em]">First Principles Operating System for Hydrocarbon Lifecycles</p>
        </div>
        <div className="relative z-10 flex gap-4">
           <div className={`p-4 border-2 ${fpoActive ? 'bg-red-600 border-white' : 'bg-white text-black border-black'} transition-all shadow-[4px_4px_0px_0px_rgba(255,255,255,0.2)]`}>
              <div className="text-[9px] font-black uppercase mb-1">First_Principles_Override</div>
              <button 
                onClick={() => setFpoActive(!fpoActive)}
                className={`text-lg font-black italic uppercase underline ${fpoActive ? 'text-white' : 'text-black'}`}
              >
                {fpoActive ? 'FPO_BYPASS_ENGAGED' : 'ENGAGE_FPO_PROTOCOL'}
              </button>
           </div>
        </div>
        <div className="absolute top-0 right-0 w-1/2 h-full bg-white/5 skew-x-[-15deg] translate-x-32 pointer-events-none"></div>
      </div>

      {/* MVP Readiness Audit */}
      <div className="col-span-12 lg:col-span-4 flex flex-col gap-4">
        <div className="bg-white border-4 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex-1 overflow-hidden flex flex-col">
          <div className="flex justify-between items-center mb-4 border-b-2 border-black pb-2">
            <span className="text-[10px] font-black tracking-widest uppercase italic">MVP_Readiness // Unit_Lock</span>
            <span className="text-[8px] bg-black text-white px-2 py-0.5 font-bold">PRODUCTION_READY</span>
          </div>
          <div className="flex-1 space-y-3 overflow-y-auto pr-2 custom-scrollbar">
            {MOCK_READINESS.map(mod => (
              <div key={mod.module} className="border-2 border-black p-3 hover:bg-gray-50 transition-all group">
                <div className="flex justify-between items-center mb-2">
                   <span className="text-xs font-black uppercase group-hover:underline">{mod.module}</span>
                   <div className={`w-3 h-3 border-2 border-black ${mod.readinessScore === 1 ? 'bg-green-500' : 'bg-yellow-400 animate-pulse'}`}></div>
                </div>
                <div className="flex justify-between text-[8px] mono font-bold uppercase opacity-60">
                   <span>Ledger: {mod.ledgerAnchored ? 'ANCHORED' : 'FLOATING'}</span>
                   <span>Audit: {mod.lastAudit}</span>
                </div>
                <div className="w-full h-1.5 bg-gray-100 border border-black/10 mt-2 overflow-hidden">
                   <div className="h-full bg-black" style={{ width: `${mod.readinessScore * 100}%` }}></div>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-4 py-3 bg-black text-white text-[11px] font-black uppercase hover:bg-white hover:text-black border-4 border-black transition-all">
            CERTIFY_MVP_ENVIRONMENT
          </button>
        </div>
      </div>

      {/* PaaS Integration Hub */}
      <div className="col-span-12 lg:col-span-8 bg-white border-4 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] h-[450px] flex flex-col">
        <div className="flex justify-between items-center mb-4 border-b-2 border-black pb-2">
           <span className="text-[10px] font-black tracking-widest uppercase italic">P.A.A.S Connectivity Mesh // External ERP Sync</span>
           <div className="flex gap-4">
             <span className="text-[9px] font-bold uppercase flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-ping"></div> NODE_UPTIME: 99.998%
             </span>
           </div>
        </div>
        <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-4">
           {MOCK_PAAS.map(conn => (
             <div key={conn.id} className="border-2 border-black p-4 bg-gray-50 flex flex-col justify-between">
                <div>
                   <div className="text-[10px] font-black opacity-40 uppercase mb-1">Connector: {conn.id}</div>
                   <div className="text-2xl font-black italic mb-4">{conn.externalSystem}</div>
                   <div className="space-y-1">
                      <div className="flex justify-between text-[10px] font-bold">
                        <span>LATENCY:</span>
                        <span className={conn.latencyMs > 100 ? 'text-red-600' : 'text-black'}>{conn.latencyMs}ms</span>
                      </div>
                      <div className="flex justify-between text-[10px] font-bold">
                        <span>THROUGHPUT:</span>
                        <span>{conn.throughput}</span>
                      </div>
                   </div>
                </div>
                <div className={`mt-4 py-1 text-[8px] font-black text-center border-2 border-black uppercase ${conn.syncStatus === 'SYNCHRONIZED' ? 'bg-green-500' : 'bg-red-500 text-white'}`}>
                   {conn.syncStatus}
                </div>
             </div>
           ))}
        </div>
        <div className="mt-4 p-4 bg-black text-white flex justify-between items-center">
           <span className="text-[10px] font-black uppercase tracking-widest">Global Bus Load // Real-time PaaS Telemetry</span>
           <div className="w-1/2 h-8">
              <ResponsiveContainer width="100%" height="100%">
                 <AreaChart data={systemLoad}>
                    <Area type="stepAfter" dataKey="load" stroke="#fff" fill="#fff" fillOpacity={0.1} isAnimationActive={false} />
                 </AreaChart>
              </ResponsiveContainer>
           </div>
        </div>
      </div>

      {/* C2 Command Pulse */}
      <div className="col-span-12 bg-black text-white border-4 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
        <div className="p-4 border-b-2 border-white/20 flex justify-between items-center">
          <span className="text-sm font-black italic tracking-[0.2em] uppercase">Integrated Command Pulse // First Principles Audit</span>
          <div className="mono text-[9px] font-bold uppercase flex gap-8">
             <span className="text-green-400">Ledger_Sync: VALID</span>
             <span className="text-green-400">Hardware_DNA: LOCKED</span>
             <span className="text-green-400">Entropy_Key: {securityFabric.getEntropyState()}</span>
          </div>
        </div>
        <div className="h-64 overflow-y-auto custom-scrollbar mono text-[11px] p-4 space-y-1">
           {telemetry.slice(0, 20).map(t => (
             <div key={t.id} className="flex gap-4 hover:bg-white/5 transition-colors p-1 border-b border-white/5 last:border-0">
                <span className="opacity-40 shrink-0">[{t.timestamp}]</span>
                <span className={`font-black shrink-0 w-24 ${t.type === 'ALERT' ? 'text-red-500' : 'text-blue-400'}`}>{t.source}</span>
                <span className="flex-1 opacity-80">{t.message}</span>
                <span className="opacity-30 shrink-0 text-[9px] uppercase tracking-tighter">L1_ANCHOR: {securityFabric.cipher(t.id)}</span>
             </div>
           ))}
           <div className="animate-pulse text-white/40 italic pt-4">> LISTENING_FOR_PHYSICS_BREAKS...</div>
        </div>
      </div>

      {/* Logic Kill-Switches */}
      <div className="col-span-12 grid grid-cols-2 md:grid-cols-6 gap-4">
        {[
          'AI_SCHEDULER', 'VALVE_OPTIMIZER', 'BLENDING_LP', 'ROUTE_AUTO', 'SENTINEL_DETECT', 'HR_CONVERSION'
        ].map(logic => (
          <div key={logic} className="bg-white border-2 border-black p-3 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex flex-col gap-3">
             <span className="text-[9px] font-black uppercase opacity-60">{logic}</span>
             <button className="w-full py-1 bg-black text-white text-[10px] font-black uppercase hover:bg-red-600 transition-all border border-black">
                KILL_LOGIC
             </button>
          </div>
        ))}
      </div>
    </div>
  );
};
