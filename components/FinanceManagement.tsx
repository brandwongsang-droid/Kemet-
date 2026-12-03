
import React, { useState } from 'react';
import { FinancialAccount, LedgerEntry, Asset } from '../types';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ComposedChart, Bar, Line } from 'recharts';

const MOCK_ACCOUNTS: FinancialAccount[] = [
  { id: 'ACC-101', name: 'PMS_RETAIL_REVENUE', category: 'REVENUE', balance: 145000000, currency: 'NGN' },
  { id: 'ACC-202', name: 'CRUDE_IMPORT_PAYABLE', category: 'LIABILITY', balance: 84000000, currency: 'USD' },
  { id: 'ACC-303', name: 'NAIRA_FOR_CRUDE_ESCROW', category: 'ASSET', balance: 9200000000, currency: 'NGN' },
];

const CURRENCY_CORRELATION = [
  { time: '08:00', usd_rate: 1450, crude_bbl: 84.2 },
  { time: '10:00', usd_rate: 1455, crude_bbl: 85.1 },
  { time: '12:00', usd_rate: 1448, crude_bbl: 83.9 },
  { time: '14:00', usd_rate: 1462, crude_bbl: 86.4 },
  { time: '16:00', usd_rate: 1450, crude_bbl: 85.0 },
];

export const FinanceManagement: React.FC<{ assets: Asset[] }> = ({ assets }) => {
  const [baseCurrency, setBaseCurrency] = useState<'USD' | 'NGN'>('NGN');

  return (
    <div className="grid grid-cols-12 gap-4 h-full animate-in fade-in duration-500 pb-20">
      {/* Dangote Financial KPIs */}
      <div className="col-span-12 grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'CASH_FLOW_NGN', value: '₦14.2B', delta: 'MONTHLY' },
          { label: 'DIVIDEND_POOL_EST', value: '$840M', delta: 'USD_DENOM' },
          { label: 'NAIRA_CRUDE_SWAP', value: '4.2M BBL', delta: 'SETTLED' },
          { label: 'IPO_READINESS', value: '88%', delta: 'NGX_2026' },
        ].map((kpi, idx) => (
          <div key={idx} className="bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <span className="text-[10px] font-bold tracking-widest uppercase opacity-60 block mb-2">{kpi.label}</span>
            <div className="flex items-baseline justify-between">
              <span className="text-xl font-black mono">{kpi.value}</span>
              <span className={`text-[8px] font-bold px-1 py-0.5 border border-black ${kpi.delta === 'NGX_2026' ? 'bg-black text-white' : ''}`}>
                {kpi.delta}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Currency & Crude Correlation Chart */}
      <div className="col-span-12 lg:col-span-8 bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] h-80">
        <div className="flex justify-between items-center mb-6 border-b border-black pb-2">
          <span className="text-[10px] font-bold tracking-widest uppercase">FX Exposure vs Crude Price // Naira Settlement Logic</span>
          <div className="flex gap-4 text-[9px] font-bold uppercase">
             <div className="flex items-center gap-1"><span className="w-2 h-0.5 bg-black"></span> NGN/USD RATE</div>
             <div className="flex items-center gap-1"><span className="w-2 h-2 bg-gray-200"></span> BRENT (USD)</div>
          </div>
        </div>
        <ResponsiveContainer width="100%" height="80%">
          <ComposedChart data={CURRENCY_CORRELATION}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
            <XAxis dataKey="time" tick={{fontSize: 9, fontFamily: 'Space Mono'}} stroke="#000" />
            <YAxis yAxisId="left" tick={{fontSize: 9, fontFamily: 'Space Mono'}} stroke="#000" domain={[1400, 1500]} />
            <YAxis yAxisId="right" orientation="right" tick={{fontSize: 9, fontFamily: 'Space Mono'}} stroke="#999" domain={[80, 90]} />
            <Tooltip contentStyle={{backgroundColor: '#fff', border: '2px solid #000', borderRadius: 0, fontSize: '10px'}} />
            <Bar yAxisId="left" dataKey="usd_rate" fill="#f0f0f0" stroke="#000" strokeWidth={0.5} barSize={40} />
            <Line yAxisId="right" type="monotone" dataKey="crude_bbl" stroke="#000" strokeWidth={3} dot={{stroke: '#000', r: 3, fill: '#fff'}} />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      {/* Naira-for-Crude Audit Terminal */}
      <div className="col-span-12 lg:col-span-4 flex flex-col gap-4">
        <div className="bg-black text-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex-1 overflow-hidden flex flex-col">
          <div className="flex justify-between items-center mb-4 border-b border-white/20 pb-2">
            <span className="text-[10px] font-bold tracking-widest uppercase">Foundry AI // Currency Settler</span>
            <span className="text-[8px] bg-white text-black px-1 font-bold">FX_STRATEGY_L4</span>
          </div>
          <div className="flex-1 mono text-[9px] space-y-4 overflow-y-auto opacity-80 leading-tight">
            <div>> DETECTING SETTLEMENT_REQUEST: 450K BBL</div>
            <div>> MODE: NAIRA_FOR_CRUDE (L5_ESCROW)</div>
            <div>> RATE_PEGGED: ₦1,452 / USD</div>
            <div className="text-green-400 font-bold">> STATUS: SETTLEMENT_SUCCESSFUL</div>
            <div className="border border-white/20 p-2 bg-white/5">
               IPO_PREP_LINT: <br/>
               Ledger_Integrity: 100% <br/>
               Dividend_Capacity: $84.2M (Q4_ACC) <br/>
               Action: BROADCAST_NGX_TRUTH_ANCHOR
            </div>
            <div className="animate-pulse">> WAITING_FOR_CENTRAL_BANK_HANDSHAKE...</div>
          </div>
          <button className="w-full mt-4 py-3 border-2 border-white text-[11px] font-black uppercase hover:bg-white hover:text-black transition-all">
            EXECUTE_FX_RE_ALLOCATION
          </button>
        </div>
      </div>
    </div>
  );
};
