
import React from 'react';
import { Asset } from '../types';
import { ResponsiveContainer, ScatterChart, Scatter, XAxis, YAxis, ZAxis, CartesianGrid, Tooltip, Cell, BarChart, Bar } from 'recharts';

const FLEET_GPS = [
  { x: 10, y: 30, z: 100, name: 'TANKER_44', status: 'IN_TRANSIT' },
  { x: 45, y: 80, z: 100, name: 'TANKER_82', status: 'LOADING' },
  { x: 70, y: 20, z: 100, name: 'TANKER_01', status: 'IN_TRANSIT' },
  { x: 25, y: 50, z: 100, name: 'HUB_SOUTH', status: 'IDLE' },
];

const RETAIL_SALES = [
  { site: 'DXB_01', val: 8400 },
  { site: 'DXB_02', val: 7200 },
  { site: 'DXB_03', val: 9100 },
  { site: 'SHJ_01', val: 4500 },
  { site: 'AUH_01', val: 12000 },
];

export const DistributionManagement: React.FC<{ assets: Asset[] }> = ({ assets }) => {
  return (
    <div className="grid grid-cols-12 gap-4 h-full animate-in fade-in duration-500">
      {/* Retail KPIs */}
      <div className="col-span-12 grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'RETAIL_SITES_ACTIVE', value: '142', delta: 'STABLE' },
          { label: 'DAILY_FLEET_DIST', value: '4,102 KM', delta: '+8%' },
          { label: 'PUMP_EFFICIENCY', value: '99.4%', delta: 'OPTIMAL' },
          { label: 'LAST_MILE_COST', value: '$0.14/L', delta: '-2%' },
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

      {/* Fleet GPS Map */}
      <div className="col-span-12 lg:col-span-8 bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] h-80 overflow-hidden relative">
        <div className="flex justify-between items-center mb-4 border-b border-black pb-2">
          <span className="text-[10px] font-bold tracking-widest uppercase">Downstream Fleet GPS // Real-Time Logistics</span>
          <span className="text-[8px] font-black mono text-green-600 animate-pulse">SAT_COMM_ACTIVE</span>
        </div>
        <ResponsiveContainer width="100%" height="90%">
          <ScatterChart>
            <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
            <XAxis type="number" dataKey="x" hide />
            <YAxis type="number" dataKey="y" hide />
            <ZAxis type="number" dataKey="z" range={[100, 200]} />
            <Tooltip cursor={{strokeDasharray: '3 3'}} contentStyle={{backgroundColor: '#fff', border: '2px solid #000', borderRadius: 0, fontSize: '10px'}} />
            <Scatter name="Fleet" data={FLEET_GPS} fill="#000">
              {FLEET_GPS.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.status === 'IN_TRANSIT' ? '#000' : '#888'} />
              ))}
            </Scatter>
          </ScatterChart>
        </ResponsiveContainer>
        <div className="absolute bottom-6 left-6 border border-black p-2 bg-white/80 text-[8px] mono font-bold uppercase">
          > TANKER_44: ETA_STATION_DXB_01: 12:45 <br/>
          > TANKER_01: RETURNING_TO_BASE <br/>
          > ALERT: ROUTE_OPTIMIZATION_SYNCED
        </div>
      </div>

      {/* Retail Throughput */}
      <div className="col-span-12 lg:col-span-4 bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] h-80 flex flex-col">
        <span className="text-[10px] font-bold tracking-widest uppercase mb-4 border-b border-black pb-2">Retail Site Throughput // Last 24H</span>
        <div className="flex-1">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={RETAIL_SALES} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
              <XAxis type="number" hide />
              <YAxis dataKey="site" type="category" tick={{fontSize: 9, fontFamily: 'Space Mono'}} stroke="#000" width={60} />
              <Tooltip cursor={{fill: '#f5f5f5'}} contentStyle={{backgroundColor: '#fff', border: '2px solid #000', borderRadius: 0, fontSize: '10px'}} />
              <Bar dataKey="val" fill="#000" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Distribution Registry */}
      <div className="col-span-12 bg-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
        <div className="p-4 border-b-2 border-black bg-black text-white flex justify-between items-center">
          <span className="text-xs font-bold tracking-[0.2em] uppercase">Downstream Asset & Distribution Hub Registry</span>
          <div className="mono text-[9px] font-bold uppercase opacity-60">
             Nodes_Active: 1,421
          </div>
        </div>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-black text-[10px] uppercase font-black tracking-widest">
              <th className="p-3 border-r border-black">Station_ID</th>
              <th className="p-3 border-r border-black">Status</th>
              <th className="p-3 border-r border-black">Inventory_Level</th>
              <th className="p-3 border-r border-black">Flow_Rate</th>
              <th className="p-3">Safety_Compliance</th>
            </tr>
          </thead>
          <tbody className="mono text-[11px]">
            {assets.filter(a => a.type === 'PUMP' || a.type === 'RETAIL_STATION').map((site) => (
              <tr key={site.id} className="border-b border-black hover:bg-gray-50">
                <td className="p-3 border-r border-black font-bold uppercase">{site.name}</td>
                <td className="p-3 border-r border-black">
                  <span className={`px-2 py-0.5 text-[9px] font-bold border border-black ${site.status === 'ANOMALY' ? 'bg-black text-white' : ''}`}>
                    {site.status}
                  </span>
                </td>
                <td className="p-3 border-r border-black font-bold">42,500 L / 50,000 L</td>
                <td className="p-3 border-r border-black font-black">{site.moleculeFlow} L/S</td>
                <td className="p-3 font-bold uppercase underline">VALIDATED_OSHA_3.1</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
