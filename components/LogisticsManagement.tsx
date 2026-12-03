
import React, { useState, useEffect } from 'react';
import { Asset, TelemetryEvent } from '../types';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ScatterChart, Scatter, ZAxis, Cell, BarChart, Bar } from 'recharts';
import { securityFabric } from '../services/securityFabric';

const FLEET_TOTAL = 4000;
const REGION_DATA = [
  { name: 'SOUTH_WEST', count: 1200, status: 'NOMINAL' },
  { name: 'NORTH_CENTRAL', count: 850, status: 'NOMINAL' },
  { name: 'SOUTH_SOUTH', count: 950, status: 'ALERT' },
  { name: 'NORTH_WEST', count: 600, status: 'NOMINAL' },
  { name: 'NORTH_EAST', count: 400, status: 'RESTRICTED' },
];

const GENERATE_GPS = () => Array.from({ length: 20 }).map((_, i) => ({
  x: 6 + Math.random() * 4, // Nigeria latitudes
  y: 3 + Math.random() * 10, // Nigeria longitudes
  z: 100,
  id: `CNG-${i + 100}`,
  type: Math.random() > 0.9 ? 'ANOMALY' : 'NOMINAL'
}));

export const LogisticsManagement: React.FC = () => {
  const [gpsData, setGpsData] = useState(GENERATE_GPS());
  const [entropy, setEntropy] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      setEntropy(securityFabric.getEntropyState());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="grid grid-cols-12 gap-4 h-full animate-in fade-in duration-500 pb-20">
      {/* Dangote Logistics Stats */}
      <div className="col-span-12 grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'CNG_TANKERS_DEPLOYED', value: '4,000', delta: 'FUEL_CNG' },
          { label: 'PMS_PUMP_PRICE', value: '₦739', delta: 'LITRE' },
          { label: 'DIRECT_ACCESS_MIN', value: '250K_L', delta: 'REDUCED' },
          { label: 'DIVERSION_ALERTS', value: '12', delta: 'SENTINEL_ACT' },
        ].map((kpi, idx) => (
          <div key={idx} className="bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <span className="text-[10px] font-bold tracking-widest uppercase opacity-60 block mb-2">{kpi.label}</span>
            <div className="flex items-baseline justify-between">
              <span className="text-xl font-black mono">{kpi.value}</span>
              <span className={`text-[8px] font-bold px-1 py-0.5 border border-black ${kpi.delta === 'SENTINEL_ACT' ? 'bg-red-500 text-white' : ''}`}>
                {kpi.delta}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Nationwide Fleet GPS */}
      <div className="col-span-12 lg:col-span-8 bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] h-96 relative">
        <div className="flex justify-between items-center mb-4 border-b border-black pb-2">
          <span className="text-[10px] font-bold tracking-widest uppercase italic">Nationwide CNG Fleet Telemetry // Nigeria Spatial Hub</span>
          <span className="text-[8px] font-black mono text-green-600 animate-pulse">EBE_ENCRYPTION: {entropy}</span>
        </div>
        <ResponsiveContainer width="100%" height="90%">
          <ScatterChart>
            <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
            <XAxis type="number" dataKey="x" hide domain={[4, 14]} />
            <YAxis type="number" dataKey="y" hide domain={[3, 15]} />
            <ZAxis type="number" dataKey="z" range={[100, 200]} />
            <Tooltip cursor={{strokeDasharray: '3 3'}} contentStyle={{backgroundColor: '#fff', border: '2px solid #000', borderRadius: 0, fontSize: '10px'}} />
            <Scatter name="Fleet" data={gpsData} fill="#000">
              {gpsData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.type === 'ANOMALY' ? '#ff0000' : '#000'} className={entry.type === 'ANOMALY' ? 'animate-pulse' : ''} />
              ))}
            </Scatter>
          </ScatterChart>
        </ResponsiveContainer>
        <div className="absolute top-16 right-6 p-4 bg-white/90 border-2 border-black space-y-2">
           <div className="text-[10px] font-black uppercase underline italic">Sentinel Alert Center:</div>
           {gpsData.filter(d => d.type === 'ANOMALY').map((a, i) => (
             <div key={i} className="text-[9px] mono text-red-600 font-bold">> {a.id}: ROUTE_DEVIATION_DETECTED</div>
           ))}
        </div>
      </div>

      {/* Region Density Bar */}
      <div className="col-span-12 lg:col-span-4 bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] h-96 flex flex-col">
        <span className="text-[10px] font-bold tracking-widest uppercase mb-4 border-b border-black pb-2">Fleet Distribution // By Region</span>
        <div className="flex-1">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={REGION_DATA} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
              <XAxis type="number" hide />
              <YAxis dataKey="name" type="category" tick={{fontSize: 9, fontFamily: 'Space Mono'}} stroke="#000" width={100} />
              <Tooltip cursor={{fill: '#f5f5f5'}} contentStyle={{backgroundColor: '#fff', border: '2px solid #000', borderRadius: 0, fontSize: '10px'}} />
              <Bar dataKey="count" fill="#000">
                 {REGION_DATA.map((entry, index) => (
                   <Cell key={index} fill={entry.status === 'ALERT' ? '#ff0000' : '#000'} />
                 ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 p-2 border-2 border-black bg-black text-white text-[9px] mono uppercase">
           Recommendation: Surge distribution to SOUTH_WEST to maintain ₦739 price anchor.
        </div>
      </div>
    </div>
  );
};
