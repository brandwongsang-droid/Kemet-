
import React from 'react';
import { MarketingCampaign } from '../types';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const MOCK_CAMPAIGNS: MarketingCampaign[] = [
  { id: 'C-01', name: 'Hydrocarbon Future Webinar', type: 'EMAIL', status: 'ACTIVE', reach: 45000, conversion: 0.08, spend: 12000 },
  { id: 'C-02', name: 'Lekki Expansion SMS', type: 'SMS', status: 'COMPLETED', reach: 88000, conversion: 0.12, spend: 8500 },
  { id: 'C-03', name: 'Institutional Investor Summit', type: 'EVENT', status: 'DRAFT', reach: 0, conversion: 0, spend: 45000 },
];

const ANALYTICS_DATA = [
  { day: 'Mon', engagement: 420 },
  { day: 'Tue', engagement: 880 },
  { day: 'Wed', engagement: 560 },
  { day: 'Thu', engagement: 1200 },
  { day: 'Fri', engagement: 950 },
];

export const MarketingSuite: React.FC = () => {
  return (
    <div className="grid grid-cols-12 gap-4 h-full animate-in fade-in duration-500 pb-20">
      {/* Marketing Header */}
      <div className="col-span-12 bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex justify-between items-center">
        <div>
          <h2 className="text-xl font-black uppercase tracking-widest italic">Marketing_Software // Campaign Orchestrator</h2>
          <p className="text-[10px] font-bold opacity-50 uppercase tracking-widest">Multi-Channel Growth Engine // pan-Africa Focus</p>
        </div>
        <button className="bg-black text-white px-6 py-2 text-[10px] font-black uppercase hover:bg-white hover:text-black border-2 border-black transition-all">
          NEW_CAMPAIGN
        </button>
      </div>

      {/* Reach Stats */}
      <div className="col-span-12 lg:col-span-8 bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] h-80">
        <span className="text-[10px] font-bold tracking-widest uppercase mb-4 block border-b border-black pb-2">Engagement Analytics // Social + Email Reach</span>
        <ResponsiveContainer width="100%" height="80%">
          <LineChart data={ANALYTICS_DATA}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
            <XAxis dataKey="day" tick={{fontSize: 9, fontFamily: 'Space Mono'}} stroke="#000" />
            <YAxis tick={{fontSize: 9, fontFamily: 'Space Mono'}} stroke="#000" />
            <Tooltip contentStyle={{backgroundColor: '#fff', border: '2px solid #000', borderRadius: 0, fontSize: '10px'}} />
            <Line type="stepAfter" dataKey="engagement" stroke="#000" strokeWidth={3} dot={{fill: '#000', r: 4}} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* AI Content Generator Terminal */}
      <div className="col-span-12 lg:col-span-4 bg-black text-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex flex-col h-80">
        <div className="flex justify-between items-center mb-2">
          <span className="text-[10px] font-bold tracking-widest uppercase">Foundry AI // Content Synth</span>
          <span className="text-[8px] bg-white text-black px-1 font-black">NLP_GEN_V2</span>
        </div>
        <div className="flex-1 mono text-[9px] opacity-70 leading-relaxed overflow-y-auto pr-2 space-y-4">
           <div>> PROMPT: Generate high-intent email for B2B Crude Traders.</div>
           <div className="bg-white/5 p-2 italic text-white/90">
             "Subject: Stabilizing your Q4 supply chain via Lekki Free Zone..."
             "Key Value: Zero-Diversion Logistics Hub with 99.8% Truth-Anchor..."
           </div>
           <div>> SEGMENTATION_RECO: Focus on UAE and Singapore Hubs.</div>
           <div>> OPTIMIZING_CTA: Higher conversion predicted with "View Interactive Ledger".</div>
           <div className="animate-pulse">> REFINING_TONE... [AUTHORITATIVE_INDUSTRIAL]</div>
        </div>
        <button className="w-full mt-4 py-2 border border-white text-[9px] font-black uppercase hover:bg-white hover:text-black transition-all">
          DEPLOY_TO_MAILCHIMP_SYNC
        </button>
      </div>

      {/* Campaign Ledger */}
      <div className="col-span-12 bg-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
        <div className="p-4 border-b-2 border-black bg-black text-white flex justify-between items-center">
          <span className="text-xs font-bold tracking-[0.2em] uppercase">Campaign Ledger // Direct Outreach Performance</span>
        </div>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-black text-[10px] uppercase font-black tracking-widest">
              <th className="p-3 border-r border-black">Camp_ID</th>
              <th className="p-3 border-r border-black">Type // Platform</th>
              <th className="p-3 border-r border-black">Reach</th>
              <th className="p-3 border-r border-black">Conv_Rate</th>
              <th className="p-3 border-r border-black">Spend_ROI</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>
          <tbody className="mono text-[11px]">
            {MOCK_CAMPAIGNS.map(c => (
              <tr key={c.id} className="border-b border-black hover:bg-gray-50 transition-colors">
                <td className="p-3 border-r border-black font-bold">{c.id}</td>
                <td className="p-3 border-r border-black">
                   <div className="font-black uppercase">{c.name}</div>
                   <div className="text-[8px] opacity-40 uppercase">{c.type}</div>
                </td>
                <td className="p-3 border-r border-black font-bold">{c.reach.toLocaleString()}</td>
                <td className="p-3 border-r border-black font-black">{(c.conversion * 100).toFixed(1)}%</td>
                <td className="p-3 border-r border-black">${c.spend.toLocaleString()}</td>
                <td className="p-3">
                   <span className={`px-2 py-0.5 border border-black font-bold text-[9px] ${c.status === 'ACTIVE' ? 'bg-green-500 text-black' : ''}`}>
                      {c.status}
                   </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
