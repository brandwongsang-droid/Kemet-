
import React, { useState, useEffect } from 'react';
import { MiningIncident, Asset } from '../types';
import { ScatterChart, Scatter, XAxis, YAxis, ZAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, AreaChart, Area } from 'recharts';
import { securityFabric } from '../services/securityFabric';

const MOCK_MINING_OPS: any[] = [
  { id: 'M-OBJ-01', name: 'Obuasi Complex', type: 'MINE', location: 'Ashanti', mineral: 'Gold', status: 'ACTIVE', foreign: true, lat: 6.2, lon: -1.6 },
  { id: 'M-OBJ-02', name: 'Tarkwa-Nsuaem', type: 'MINE', location: 'Western', mineral: 'Gold', status: 'ACTIVE', foreign: true, lat: 5.3, lon: -2.0 },
  { id: 'M-OBJ-03', name: 'Kyebi Forest', type: 'MINE', location: 'Eastern', mineral: 'Gold', status: 'REPORTED', foreign: true, lat: 6.1, lon: -0.5 },
  { id: 'M-OBJ-04', name: 'Bibiani Fields', type: 'MINE', location: 'Western North', mineral: 'Gold', status: 'ACTIVE', foreign: true, lat: 6.4, lon: -2.3 },
  { id: 'M-OBJ-05', name: 'ISR_SITE_ALPHA', type: 'BOREHOLE_ARRAY', location: 'Northern', mineral: 'Uranium', status: 'ACTIVE', foreign: false, lat: 9.4, lon: -0.8 },
];

const INTEL_FEED = [
  { source: 'GOVERNMENT', time: '14:30Z', msg: 'Ministry confirms all licenses issued after Dec 7, 2024 revoked.', tags: ['Policy', 'Enforcement'] },
  { source: 'NEWS_MEDIA', time: '09:15Z', msg: 'Ghana bans all mining in forest reserves. Reversing L.I 2462.', tags: ['Ban', 'Forest'] },
  { source: 'SOCIAL_MEDIA', time: '16:45Z', msg: 'Viral video shows active excavators in Samreboi area despite crackdown.', tags: ['Evidence', 'OSINT'] },
  { source: 'RESEARCH', time: '08:30Z', msg: 'Satellite analysis reveals 70% of sites in Western region are illegal.', tags: ['SAR', 'Data'] },
];

const ISR_FLOW_DATA = [
  { time: '00:00', yield: 45, ph: 2.1 },
  { time: '04:00', yield: 48, ph: 2.2 },
  { time: '08:00', yield: 42, ph: 2.0 },
  { time: '12:00', yield: 55, ph: 2.4 },
  { time: '16:00', yield: 52, ph: 2.3 },
];

export const MiningIntelligence: React.FC<{ assets: Asset[] }> = ({ assets }) => {
  const [activeTab, setActiveTab] = useState<'OPERATIONS' | 'ISR_DRILLING'>('OPERATIONS');
  
  return (
    <div className="grid grid-cols-12 gap-4 h-full animate-in fade-in duration-500 pb-20">
      {/* Header Stats */}
      <div className="col-span-12 grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'ACTIVE_SITES', value: '247', delta: '+12%', color: 'text-yellow-500' },
          { label: 'FOREIGN_INVOLVED', value: '89', delta: '42%', color: 'text-red-500' },
          { label: 'REGIONS_AFFECTED', value: '14', delta: 'STABLE', color: 'text-white' },
          { label: 'YTD_ARRESTS', value: '156', delta: '+22', color: 'text-white' },
        ].map((kpi, idx) => (
          <div key={idx} className="bg-black border-2 border-white/20 p-4 shadow-[4px_4px_0px_0px_rgba(255,255,255,0.1)]">
            <span className="text-[10px] font-black tracking-widest uppercase opacity-40 block mb-1">{kpi.label}</span>
            <div className="flex items-baseline justify-between">
              <span className={`text-2xl font-black mono ${kpi.color}`}>{kpi.value}</span>
              <span className="text-[9px] font-bold px-1 border border-white/20 text-white/40">{kpi.delta}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Main View Toggle */}
      <div className="col-span-12">
        <div className="flex bg-black border-2 border-white/10 p-1">
          <button 
            onClick={() => setActiveTab('OPERATIONS')}
            className={`flex-1 py-2 text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'OPERATIONS' ? 'bg-white text-black' : 'text-white hover:bg-white/5'}`}
          >
            Mining_Operations_Tracker
          </button>
          <button 
            onClick={() => setActiveTab('ISR_DRILLING')}
            className={`flex-1 py-2 text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'ISR_DRILLING' ? 'bg-white text-black' : 'text-white hover:bg-white/5'}`}
          >
            ISR_In-Situ_Recovery_Node
          </button>
        </div>
      </div>

      {activeTab === 'OPERATIONS' ? (
        <>
          {/* Spatial Tracker (Map) */}
          <div className="col-span-12 lg:col-span-8 bg-white border-4 border-black p-4 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] h-[500px] relative overflow-hidden">
            <div className="flex justify-between items-center mb-4 border-b-2 border-black pb-2">
              <span className="text-[10px] font-black tracking-widest uppercase italic">Sub-Saharan Anomaly Map // Illegal Mining OSINT</span>
              <div className="flex gap-2">
                 <span className="text-[9px] font-bold px-2 py-0.5 bg-red-600 text-white animate-pulse">LIVE_FEED_SAR</span>
              </div>
            </div>

            <ResponsiveContainer width="100%" height="90%">
              <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ddd" />
                <XAxis type="number" dataKey="lon" hide domain={[-3.5, 1.5]} />
                <YAxis type="number" dataKey="lat" hide domain={[4.5, 11.5]} />
                <ZAxis type="number" range={[100, 400]} />
                <Tooltip 
                  cursor={{ strokeDasharray: '3 3' }} 
                  contentStyle={{ backgroundColor: '#000', border: '2px solid #fff', borderRadius: 0, color: '#fff', fontSize: '10px' }}
                />
                <Scatter name="Mines" data={MOCK_MINING_OPS} fill="#000">
                  {MOCK_MINING_OPS.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={entry.status === 'REPORTED' ? '#ef4444' : entry.type === 'BOREHOLE_ARRAY' ? '#a855f7' : '#000'} 
                      className={entry.status === 'REPORTED' ? 'animate-pulse' : ''}
                    />
                  ))}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>

            <div className="absolute bottom-6 left-6 p-4 bg-black/90 text-white border-2 border-white space-y-1 mono text-[9px]">
               <div className="flex items-center gap-2 font-black underline decoration-red-500 mb-1 uppercase">Legend // Operation Status</div>
               <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-red-500"></span> ACTIVE_MINING (UNLICENSED)</div>
               <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-yellow-500"></span> UNDER_INVESTIGATION</div>
               <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-green-500"></span> CLOSED / RAIDED</div>
               <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-purple-500"></span> ISR_DRILL_ARRAY</div>
            </div>
          </div>

          {/* Intel Feed Sidebar */}
          <div className="col-span-12 lg:col-span-4 flex flex-col gap-4">
            <div className="bg-black text-white border-4 border-black p-4 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex-1 flex flex-col overflow-hidden">
               <div className="flex justify-between items-center mb-4 border-b border-white/20 pb-2">
                 <span className="text-[10px] font-black tracking-widest uppercase">Intelligence Feed // Dec 2025</span>
                 <span className="text-[8px] bg-white text-black px-1 font-bold">OSINT_HUB</span>
               </div>
               <div className="flex-1 overflow-y-auto space-y-4 pr-2">
                 {INTEL_FEED.map((item, i) => (
                   <div key={i} className="border-l-2 border-white/20 pl-4 py-1 hover:border-white transition-all">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-[8px] font-black uppercase text-green-400">{item.source}</span>
                        <span className="text-[8px] mono opacity-40">{item.time}</span>
                      </div>
                      <p className="text-[10px] leading-tight font-bold mb-2">{item.msg}</p>
                      <div className="flex gap-1">
                        {item.tags.map(tag => (
                          <span key={tag} className="text-[7px] px-1 border border-white/20 opacity-40">#{tag}</span>
                        ))}
                      </div>
                   </div>
                 ))}
               </div>
               <button className="w-full mt-4 py-3 border-2 border-white text-[11px] font-black uppercase hover:bg-white hover:text-black transition-all">
                 GENERATE_COMPLIANCE_REPORT
               </button>
            </div>
          </div>
        </>
      ) : (
        <>
          {/* ISR Drilling Recovery Analytics */}
          <div className="col-span-12 lg:col-span-8 bg-white border-4 border-black p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex flex-col h-[500px]">
             <div className="flex justify-between items-center mb-6 border-b-2 border-black pb-2">
               <h3 className="text-xl font-black uppercase tracking-widest italic">ISR Borehole Array // Yield Telemetry</h3>
               <span className="text-[10px] mono font-bold bg-black text-white px-2">ARRAY_ID: BORE-904-GH</span>
             </div>
             <div className="flex-1">
                <ResponsiveContainer width="100%" height="100%">
                   <AreaChart data={ISR_FLOW_DATA}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
                      <XAxis dataKey="time" tick={{fontSize: 9, fontFamily: 'Space Mono'}} stroke="#000" />
                      <YAxis tick={{fontSize: 9, fontFamily: 'Space Mono'}} stroke="#000" />
                      <Tooltip contentStyle={{backgroundColor: '#fff', border: '2px solid #000', borderRadius: 0, fontSize: '10px'}} />
                      <Area type="monotone" dataKey="yield" stroke="#000" fill="#000" fillOpacity={0.1} strokeWidth={3} />
                      <Area type="monotone" dataKey="ph" stroke="#a855f7" fill="transparent" strokeWidth={2} strokeDasharray="5 5" />
                   </AreaChart>
                </ResponsiveContainer>
             </div>
             <div className="mt-4 grid grid-cols-3 gap-4 border-t-2 border-black pt-4">
                <div>
                   <span className="text-[9px] font-black opacity-40 uppercase">Injection_Pressure</span>
                   <div className="text-lg font-black mono">1,421 PSI</div>
                </div>
                <div>
                   <span className="text-[9px] font-black opacity-40 uppercase">Solution_PH</span>
                   <div className="text-lg font-black mono text-purple-600">2.14_L4</div>
                </div>
                <div>
                   <span className="text-[9px] font-black opacity-40 uppercase">Net_Concentrate</span>
                   <div className="text-lg font-black mono">84.2 kg/H</div>
                </div>
             </div>
          </div>

          {/* Drilling Native Integration Terminal */}
          <div className="col-span-12 lg:col-span-4 bg-black text-white border-4 border-black p-4 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex flex-col h-full">
             <div className="flex justify-between items-center mb-4 border-b border-white/20 pb-2">
               <span className="text-[10px] font-black tracking-widest uppercase">Kemet // Drilling Core Integration</span>
               <span className="text-[8px] bg-white text-black px-1 font-bold">L3_SYNC</span>
             </div>
             <div className="flex-1 mono text-[9px] space-y-4 opacity-80 leading-tight">
                <div className="text-green-400 font-bold">> DETECTING_BOREHOLE_INTEGRITY... [OK]</div>
                <div>> INITIATING LEACHING_LOOP v4.2</div>
                <div>> ANALYZING SOLUTION_CHEMISTRY: High-Acidity Detected</div>
                <div className="border border-white/20 p-2 bg-white/5">
                   STABILITY_REPORT: <br/>
                   - Reservoir_Pressure: NOMINAL <br/>
                   - Wellbore_Harden: 100% <br/>
                   - Cross_Contamination_Risk: 0.02%
                </div>
                <div className="text-yellow-400 animate-pulse">> ALERT: Casing stress near limit in Borehole #4</div>
                <div>> SYNCING TRUTH_ANCHOR WITH MINING_MINISTRY...</div>
             </div>
             <button className="w-full mt-4 py-3 border-2 border-white text-[11px] font-black uppercase hover:bg-white hover:text-black transition-all">
               OPTIMIZE_SOLUTION_FLOW
             </button>
          </div>
        </>
      )}

      {/* Operation Registry Ledger */}
      <div className="col-span-12 bg-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
        <div className="p-4 border-b-2 border-black bg-black text-white flex justify-between items-center">
          <span className="text-xs font-bold tracking-[0.2em] uppercase">Mining & ISR Asset Ledger // Integrity Verification</span>
          <div className="mono text-[9px] font-bold uppercase opacity-60">
             NODES_TRACKED: 1,421
          </div>
        </div>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-black text-[10px] uppercase font-black tracking-widest">
              <th className="p-3 border-r border-black">Asset_ID</th>
              <th className="p-3 border-r border-black">Operation_Name // Region</th>
              <th className="p-3 border-r border-black">Status</th>
              <th className="p-3 border-r border-black">Compliance_Score</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>
          <tbody className="mono text-[11px]">
            {MOCK_MINING_OPS.map((op) => (
              <tr key={op.id} className="border-b border-black hover:bg-gray-50 transition-colors">
                <td className="p-3 border-r border-black font-bold uppercase">{op.id}</td>
                <td className="p-3 border-r border-black">
                   <div className="font-black uppercase">{op.name}</div>
                   <div className="text-[8px] opacity-40 uppercase">{op.location} // {op.mineral}</div>
                </td>
                <td className="p-3 border-r border-black">
                   <span className={`px-2 py-0.5 border border-black font-bold text-[9px] ${op.status === 'REPORTED' ? 'bg-red-500 text-white border-red-500 animate-pulse' : 'bg-white'}`}>
                      {op.status}
                   </span>
                </td>
                <td className="p-3 border-r border-black">
                   <div className="flex items-center gap-2">
                     <div className="flex-1 h-1.5 border border-black p-[1px]">
                       <div className="h-full bg-black" style={{ width: `${op.foreign ? 32 : 94}%` }}></div>
                     </div>
                     {op.foreign ? '32%' : '94%'}
                   </div>
                </td>
                <td className="p-3">
                   <button className="w-full py-1 text-[8px] font-black border border-black uppercase hover:bg-black hover:text-white">INITIATE_AUDIT</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
