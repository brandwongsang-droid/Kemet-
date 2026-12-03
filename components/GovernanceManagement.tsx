
import React from 'react';
import { ESGMetric, AuditRecord } from '../types';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer, CartesianGrid, XAxis, YAxis, Tooltip, BarChart, Bar } from 'recharts';

const ESG_RADAR = [
  { subject: 'CARBON', A: 85, full: 100 },
  { subject: 'WATER', A: 92, full: 100 },
  { subject: 'WASTE', A: 78, full: 100 },
  { subject: 'LABOR', A: 98, full: 100 },
  { subject: 'ETHICS', A: 95, full: 100 },
];

const EMISSIONS_DATA = [
  { month: 'JAN', val: 450 },
  { month: 'FEB', val: 420 },
  { month: 'MAR', val: 480 },
  { month: 'APR', val: 390 },
  { month: 'MAY', val: 340 },
];

const MOCK_AUDITS: AuditRecord[] = [
  { id: 'AUD-001', action: 'SMART_CONTRACT_TRIGGER', principalId: 'SC-9012', timestamp: '2024-05-20 12:00', integrityHash: '0x8f2c...41e9' },
  { id: 'AUD-002', action: 'CUSTODY_TRANSFER_LOAD', principalId: 'P-8821', timestamp: '2024-05-20 12:15', integrityHash: '0x11a0...99bb' },
  { id: 'AUD-003', action: 'LEDGER_MODIFICATION', principalId: 'DR-EL-HASHEM', timestamp: '2024-05-20 12:45', integrityHash: '0x99aa...f421' },
];

export const GovernanceManagement: React.FC = () => {
  return (
    <div className="grid grid-cols-12 gap-4 h-full animate-in fade-in duration-500">
      {/* Governance KPIs */}
      <div className="col-span-12 grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'ESG_SCORE', value: '91.4', delta: '+2.1%' },
          { label: 'COMPLIANCE_PASS', value: '100%', delta: 'VALID' },
          { label: 'CARBON_INTENSITY', value: '0.42 kg/BBL', delta: '-12%' },
          { label: 'AUDIT_TRAIL_SYNC', value: '99.99%', delta: 'ANCHORED' },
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

      {/* ESG Radar Chart */}
      <div className="col-span-12 lg:col-span-5 bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] h-80 flex flex-col">
        <span className="text-[10px] font-bold tracking-widest uppercase mb-4 border-b border-black pb-2">ESG Performance Matrix // Holistic Impact</span>
        <div className="flex-1">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={ESG_RADAR}>
              <PolarGrid stroke="#eee" />
              <PolarAngleAxis dataKey="subject" tick={{fontSize: 9, fontFamily: 'Space Mono'}} />
              <Radar name="ESG" dataKey="A" stroke="#000" fill="#000" fillOpacity={0.1} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Carbon Intensity Trends */}
      <div className="col-span-12 lg:col-span-7 bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] h-80 flex flex-col">
        <span className="text-[10px] font-bold tracking-widest uppercase mb-4 border-b border-black pb-2">Carbon Intensity Tracking // Net Zero Pathway</span>
        <div className="flex-1">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={EMISSIONS_DATA}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
              <XAxis dataKey="month" tick={{fontSize: 9, fontFamily: 'Space Mono'}} stroke="#000" />
              <YAxis tick={{fontSize: 9, fontFamily: 'Space Mono'}} stroke="#000" />
              <Tooltip contentStyle={{backgroundColor: '#fff', border: '2px solid #000', borderRadius: 0, fontSize: '10px'}} />
              <Bar dataKey="val" fill="#000" barSize={40} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Immutable Audit Trail */}
      <div className="col-span-12 bg-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
        <div className="p-4 border-b-2 border-black bg-black text-white flex justify-between items-center">
          <span className="text-xs font-bold tracking-[0.2em] uppercase">Immutable Audit Trail // Blockchain Proof-of-Truth</span>
          <div className="mono text-[9px] font-bold uppercase opacity-60">
             Validation_Protocol: L3_MerkleTree
          </div>
        </div>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-black text-[10px] uppercase font-black tracking-widest">
              <th className="p-3 border-r border-black">Audit_ID</th>
              <th className="p-3 border-r border-black">Action // Event</th>
              <th className="p-3 border-r border-black">Principal_Identity</th>
              <th className="p-3 border-r border-black">Timestamp_UTC</th>
              <th className="p-3">Integrity_Hash_Fragment</th>
            </tr>
          </thead>
          <tbody className="mono text-[11px]">
            {MOCK_AUDITS.map((audit) => (
              <tr key={audit.id} className="border-b border-black hover:bg-gray-50 transition-colors">
                <td className="p-3 border-r border-black font-bold">{audit.id}</td>
                <td className="p-3 border-r border-black uppercase font-bold">{audit.action}</td>
                <td className="p-3 border-r border-black font-bold opacity-60 uppercase">{audit.principalId}</td>
                <td className="p-3 border-r border-black">{audit.timestamp}</td>
                <td className="p-3 opacity-40 truncate max-w-[150px]">{audit.integrityHash}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Governance Terminal */}
      <div className="col-span-12 bg-black text-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <div className="flex justify-between items-center mb-4 border-b border-white/20 pb-2">
            <span className="text-[10px] font-bold tracking-widest uppercase">Governance AI // Compliance Monitor</span>
            <span className="text-[8px] bg-white text-black px-1 font-bold">ETHICS_ENGINE_v4</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
             <div className="mono text-[10px] opacity-80 space-y-2">
                <div>> MONITORING REGULATORY_FEED: EPA_RULING_2024...</div>
                <div>> CROSS_REF: EMISSIONS_DATA at KM-003</div>
                <div>> STATUS: COMPLIANT (THRESHOLD_MARGIN: 12%)</div>
                <div className="text-white font-black">> ADVISORY: OFFSET PURCHASE RECOMMENDED FOR Q3 PROJECTS.</div>
             </div>
             <div className="border border-white/20 p-3 text-[9px] mono space-y-2">
                <div className="font-black underline uppercase">Blockchain_Status:</div>
                <div>Hash_Consistency: 1.00000000</div>
                <div>Merkle_Root: 0x82...A12</div>
                <div className="animate-pulse">> BROADCASTING_TRUTH_ANCHOR...</div>
             </div>
          </div>
      </div>
    </div>
  );
};
