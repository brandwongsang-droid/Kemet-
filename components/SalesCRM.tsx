
import React, { useState, useMemo } from 'react';
import { Lead } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { CipherCell } from './CipherCell';

const MOCK_LEADS: Lead[] = [
  { id: 'L-001', name: 'James K.', company: 'Shell Nigeria', value: 450000, stage: 'QUALIFIED', aiScore: 0.92, lastContact: '2024-05-20' },
  { id: 'L-002', name: 'Sarah L.', company: 'BP Global', value: 1200000, stage: 'PROPOSAL', aiScore: 0.78, lastContact: '2024-05-18' },
  { id: 'L-003', name: 'Ahmed M.', company: 'Aramco', value: 8500000, stage: 'NEGOTIATION', aiScore: 0.85, lastContact: '2024-05-21' },
  { id: 'L-004', name: 'Elena R.', company: 'TotalEnergies', value: 300000, stage: 'PROSPECT', aiScore: 0.44, lastContact: '2024-05-15' },
];

export const SalesCRM: React.FC = () => {
  const [filter, setFilter] = useState('ALL');

  const pipelineData = useMemo(() => [
    { name: 'PROSPECT', val: MOCK_LEADS.filter(l => l.stage === 'PROSPECT').length },
    { name: 'QUALIFIED', val: MOCK_LEADS.filter(l => l.stage === 'QUALIFIED').length },
    { name: 'PROPOSAL', val: MOCK_LEADS.filter(l => l.stage === 'PROPOSAL').length },
    { name: 'NEGOTIATION', val: MOCK_LEADS.filter(l => l.stage === 'NEGOTIATION').length },
  ], []);

  return (
    <div className="grid grid-cols-12 gap-4 h-full animate-in fade-in duration-500 pb-20">
      {/* CRM Header */}
      <div className="col-span-12 bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex justify-between items-center">
        <div>
          <h2 className="text-xl font-black uppercase tracking-widest italic">Sales_Software // Foundry CRM</h2>
          <p className="text-[10px] font-bold opacity-50 uppercase tracking-widest">Optimizing Human Capital Conversion Cycles</p>
        </div>
        <div className="flex gap-2">
           <button className="bg-black text-white px-4 py-1 text-[10px] font-black uppercase hover:bg-white hover:text-black border-2 border-black transition-all">IMPORT_LEADS</button>
           <button className="bg-white text-black px-4 py-1 text-[10px] font-black uppercase border-2 border-black hover:bg-black hover:text-white transition-all">SYNC_OUTLOOK</button>
        </div>
      </div>

      {/* Pipeline Chart */}
      <div className="col-span-12 lg:col-span-5 bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] h-64">
        <span className="text-[10px] font-bold tracking-widest uppercase mb-4 block border-b border-black pb-2">Deal Velocity // Pipeline Distribution</span>
        <ResponsiveContainer width="100%" height="80%">
          <BarChart data={pipelineData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
            <XAxis dataKey="name" tick={{fontSize: 8, fontFamily: 'Space Mono'}} stroke="#000" />
            <YAxis tick={{fontSize: 8, fontFamily: 'Space Mono'}} stroke="#000" />
            <Bar dataKey="val" fill="#000" barSize={30} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* AI Lead Scorer Terminal */}
      <div className="col-span-12 lg:col-span-7 bg-black text-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex flex-col">
        <div className="flex justify-between items-center mb-2">
          <span className="text-[10px] font-bold tracking-widest uppercase">Foundry AI // Lead Pulse</span>
          <span className="text-[8px] bg-white text-black px-1 font-black">NEURAL_SALES_L4</span>
        </div>
        <div className="flex-1 mono text-[9px] opacity-80 leading-tight space-y-2 overflow-y-auto pr-2">
          <div>> ANALYZING_INTERACTION_HISTORY: Aramco (Ahmed M.)</div>
          <div>> SENTIMENT_ANALYSIS: 0.88 Positive (Proposal Stage)</div>
          <div className="text-green-400">> ACTION_REQUIRED: Close Negotiation window. Probability high.</div>
          <div className="text-yellow-400">> ALERT: Elena R. churn risk increased by 12%. No contact in 6 days.</div>
          <div className="border border-white/20 p-2 text-[8px]">
             PREDICTIVE_REVENUE: $14.2M (Q4 Realizable)
          </div>
          <div className="animate-pulse">> WAITING_FOR_SYNC...</div>
        </div>
      </div>

      {/* Lead Ledger */}
      <div className="col-span-12 bg-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
        <div className="p-4 border-b-2 border-black bg-black text-white flex justify-between items-center">
          <span className="text-xs font-bold tracking-[0.2em] uppercase">Active Lead Ledger // Commercial Pipeline</span>
        </div>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-black text-[10px] uppercase font-black tracking-widest">
              <th className="p-3 border-r border-black">Lead_ID</th>
              <th className="p-3 border-r border-black">Entity // Company</th>
              <th className="p-3 border-r border-black">Stage</th>
              <th className="p-3 border-r border-black">Contract_Value</th>
              <th className="p-3 border-r border-black">AI_Propensity</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>
          <tbody className="mono text-[11px]">
            {MOCK_LEADS.map((lead) => (
              <tr key={lead.id} className="border-b border-black hover:bg-gray-50 transition-colors">
                <td className="p-3 border-r border-black font-bold uppercase">{lead.id}</td>
                <td className="p-3 border-r border-black">
                  <div className="font-black uppercase">{lead.name}</div>
                  <div className="text-[8px] opacity-40 uppercase">{lead.company}</div>
                </td>
                <td className="p-3 border-r border-black">
                  <span className={`px-1 border border-black font-bold text-[9px] ${lead.stage === 'NEGOTIATION' ? 'bg-black text-white' : ''}`}>
                    {lead.stage}
                  </span>
                </td>
                <td className="p-3 border-r border-black font-bold">
                  <CipherCell value={`$${lead.value.toLocaleString()}`} />
                </td>
                <td className="p-3 border-r border-black">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-1.5 border border-black p-[1px]">
                      <div className="h-full bg-black" style={{ width: `${lead.aiScore * 100}%` }}></div>
                    </div>
                    {(lead.aiScore * 100).toFixed(0)}%
                  </div>
                </td>
                <td className="p-3">
                  <button className="w-full py-1 text-[8px] font-black border border-black uppercase hover:bg-black hover:text-white transition-all">CONVERT_TO_CONTRACT</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
