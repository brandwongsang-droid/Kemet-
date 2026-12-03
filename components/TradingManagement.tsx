
import React from 'react';
import { TradeOrder, OfftakeSchedule, DemandForecast } from '../types';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, BarChart, Bar } from 'recharts';

const PRICE_DATA = [
  { time: '09:00', price: 82.4 },
  { time: '10:00', price: 83.1 },
  { time: '11:00', price: 82.8 },
  { time: '12:00', price: 84.5 },
  { time: '13:00', price: 85.2 },
  { time: '14:00', price: 84.9 },
  { time: '15:00', price: 86.1 },
];

const FORECAST_DATA: DemandForecast[] = [
  { period: 'JUN', forecasted: 450000, actual: 440000 },
  { period: 'JUL', forecasted: 480000, actual: 495000 },
  { period: 'AUG', forecasted: 510000, actual: 505000 },
  { period: 'SEP', forecasted: 540000 },
  { period: 'OCT', forecasted: 560000 },
];

const MOCK_ORDERS: TradeOrder[] = [
  { id: 'ORD-101', product: 'CRUDE_LIGHT', volume: 50000, price: 84.5, side: 'BUY', status: 'PENDING' },
  { id: 'ORD-102', product: 'ULSD_DIESEL', volume: 20000, price: 92.1, side: 'SELL', status: 'EXECUTED' },
  { id: 'ORD-103', product: 'JET_FUEL_A1', volume: 15000, price: 104.4, side: 'BUY', status: 'PENDING' },
];

const MOCK_OFFTAKES: OfftakeSchedule[] = [
  { id: 'OFF-001', contractId: 'CON-X001', scheduledDate: '2024-05-25', volume: 10000, status: 'SCHEDULED', buyer: 'ENOC_RETAIL' },
  { id: 'OFF-002', contractId: 'CON-X001', scheduledDate: '2024-05-22', volume: 8500, status: 'IN_TRANSIT', buyer: 'DXB_AIRPORT' },
];

export const TradingManagement: React.FC = () => {
  return (
    <div className="grid grid-cols-12 gap-4 h-full animate-in fade-in duration-500 pb-20">
      {/* Market Indicators */}
      <div className="col-span-12 grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'BRENT_CRUDE', value: '$84.62', delta: '+1.4%' },
          { label: 'WTI_LIGHT', value: '$79.12', delta: '+0.8%' },
          { label: 'DEMAND_GAP_EST', value: '-2.4%', delta: 'ATTENTION' },
          { label: 'HEDGING_RATIO', value: '0.74', delta: 'STABLE' },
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

      {/* Market Price Chart */}
      <div className="col-span-12 lg:col-span-8 bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] h-80">
        <div className="flex justify-between items-center mb-6 border-b border-black pb-2">
          <span className="text-[10px] font-bold tracking-widest uppercase">Wholesale Market Index // Real-Time Spot Pricing</span>
          <span className="text-[10px] mono font-bold bg-black text-white px-1">TICKER: KEM_BRENT</span>
        </div>
        <ResponsiveContainer width="100%" height="80%">
          <AreaChart data={PRICE_DATA}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
            <XAxis dataKey="time" tick={{fontSize: 9, fontFamily: 'Space Mono'}} stroke="#000" />
            <YAxis tick={{fontSize: 9, fontFamily: 'Space Mono'}} stroke="#000" domain={['auto', 'auto']} />
            <Tooltip contentStyle={{backgroundColor: '#fff', border: '2px solid #000', borderRadius: 0, fontSize: '10px'}} />
            <Area type="monotone" dataKey="price" stroke="#000" fill="#000" fillOpacity={0.1} strokeWidth={3} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Demand Forecast Bar Chart */}
      <div className="col-span-12 lg:col-span-4 bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] h-80 flex flex-col">
        <span className="text-[10px] font-bold tracking-widest uppercase mb-4 border-b border-black pb-2">Demand Forecast // SARIMA Analysis</span>
        <div className="flex-1">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={FORECAST_DATA}>
               <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
               <XAxis dataKey="period" tick={{fontSize: 9, fontFamily: 'Space Mono'}} stroke="#000" />
               <YAxis tick={{fontSize: 9, fontFamily: 'Space Mono'}} stroke="#000" />
               <Tooltip cursor={{fill: '#f5f5f5'}} contentStyle={{backgroundColor: '#fff', border: '2px solid #000', borderRadius: 0, fontSize: '10px'}} />
               <Bar dataKey="forecasted" fill="#000" barSize={20} />
               <Bar dataKey="actual" fill="#888" barSize={10} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Order Book & Offtake Registry */}
      <div className="col-span-12 lg:col-span-8 bg-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
        <div className="p-4 border-b-2 border-black bg-black text-white flex justify-between items-center">
          <span className="text-xs font-bold tracking-[0.2em] uppercase">Offtake Management // Delivery Schedule</span>
        </div>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-black text-[10px] uppercase font-black tracking-widest">
              <th className="p-3 border-r border-black">Offtake_ID</th>
              <th className="p-3 border-r border-black">Buyer // Entity</th>
              <th className="p-3 border-r border-black">Volume (BBL)</th>
              <th className="p-3 border-r border-black">Date</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>
          <tbody className="mono text-[11px]">
            {MOCK_OFFTAKES.map((off) => (
              <tr key={off.id} className="border-b border-black hover:bg-gray-50">
                <td className="p-3 border-r border-black font-bold">{off.id}</td>
                <td className="p-3 border-r border-black font-bold uppercase">{off.buyer}</td>
                <td className="p-3 border-r border-black">{off.volume.toLocaleString()}</td>
                <td className="p-3 border-r border-black">{off.scheduledDate}</td>
                <td className="p-3 font-black uppercase">
                  <span className={`px-2 py-0.5 border border-black text-[9px] ${off.status === 'IN_TRANSIT' ? 'bg-black text-white' : ''}`}>
                    {off.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* AI Trading Desk */}
      <div className="col-span-12 lg:col-span-4 flex flex-col gap-4">
        <div className="bg-black text-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex-1 overflow-hidden flex flex-col">
          <div className="flex justify-between items-center mb-4 border-b border-white/20 pb-2">
            <span className="text-[10px] font-bold tracking-widest uppercase">Trading Algos // HFT Core</span>
            <span className="text-[8px] bg-white text-black px-1 font-bold">ALGO_BETA_v9</span>
          </div>
          <div className="flex-1 mono text-[9px] space-y-3 overflow-y-auto pr-2 opacity-80 leading-tight">
            <div>> SCANNING_REFINERY_OUTTAKES...</div>
            <div>> DYNAMIC_PRICING_OPT: PROFIT_MAXIMIZED @ $85.40</div>
            <div className="text-green-400">> RECOMMENDATION: LOCK_IN_OFFTAKE_FOR_OCTOBER</div>
            <div className="animate-pulse">> EXECUTING_PRICING_RE_CALIBRATION...</div>
          </div>
          <button className="w-full mt-4 py-3 border-2 border-white text-[11px] font-black uppercase hover:bg-white hover:text-black transition-all shadow-[2px_2px_0px_0px_rgba(255,255,255,1)]">
            OPTIMIZE_DYNAMIC_PRICING
          </button>
        </div>
      </div>
    </div>
  );
};
