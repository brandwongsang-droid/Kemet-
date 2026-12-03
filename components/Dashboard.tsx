
import React, { memo } from 'react';
import { Asset, TelemetryEvent } from '../types';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { CipherCell } from './CipherCell';

interface DashboardProps {
  assets: Asset[];
  activeTab: string;
  telemetry: TelemetryEvent[];
}

export const Dashboard: React.FC<DashboardProps> = memo(({ assets, activeTab, telemetry }) => {
  const efficiencyData = [
    { name: '00:00', val: 91 }, { name: '04:00', val: 88 }, { name: '08:00', val: 93 },
    { name: '12:00', val: 95 }, { name: '16:00', val: 92 }, { name: '20:00', val: 94 }
  ];

  return (
    <div className="space-y-4">
      {/* KPI Section */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'TOTAL_ASSETS', value: '4,102', delta: '+12' },
          { label: 'MOLECULE_LEDGER', value: '99.98%', delta: 'VALID' },
          { label: 'ENCRYPTION_ENTROPY', value: '42.1 PB', delta: 'SYNCED' },
          { label: 'SECURITY_THREATS', value: '0', delta: 'STABLE' }
        ].map((kpi, idx) => (
          <div key={idx} className="bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex flex-col justify-between">
            <span className="text-[10px] font-bold tracking-widest uppercase opacity-60 mb-1">{kpi.label}</span>
            <div className="flex items-baseline justify-between">
              <span className="text-xl font-black mono">{kpi.value}</span>
              <span className={`text-[9px] font-bold px-1 ${kpi.delta === '0' ? 'bg-black text-white' : 'border border-black'}`}>{kpi.delta}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] h-64">
          <div className="flex justify-between items-center mb-4">
            <span className="text-[10px] font-bold tracking-widest uppercase">Lifecycle Efficiency // 24H</span>
            <span className="text-[10px] font-bold px-2 py-0.5 bg-black text-white uppercase italic">ZKP_Core</span>
          </div>
          <ResponsiveContainer width="100%" height="80%">
            <LineChart data={efficiencyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" vertical={false} />
              <XAxis dataKey="name" tick={{fontSize: 10, fontFamily: 'Space Mono'}} stroke="#000" />
              <YAxis tick={{fontSize: 10, fontFamily: 'Space Mono'}} stroke="#000" domain={[80, 100]} />
              <Tooltip 
                contentStyle={{backgroundColor: '#fff', border: '2px solid #000', borderRadius: '0', fontSize: '10px'}}
              />
              <Line type="stepAfter" dataKey="val" stroke="#000" strokeWidth={3} dot={false} isAnimationActive={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] h-64">
          <div className="flex justify-between items-center mb-4">
            <span className="text-[10px] font-bold tracking-widest uppercase">Molecule Flow per Sector</span>
            <span className="text-[10px] font-bold px-2 py-0.5 border border-black italic">EBE_Wrapped</span>
          </div>
          <ResponsiveContainer width="100%" height="80%">
            <BarChart data={assets.filter(a => a.moleculeFlow > 0)}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" vertical={false} />
              <XAxis dataKey="name" tick={{fontSize: 10, fontFamily: 'Space Mono'}} stroke="#000" />
              <YAxis tick={{fontSize: 10, fontFamily: 'Space Mono'}} stroke="#000" />
              <Tooltip 
                 cursor={{fill: '#f0f0f0'}}
                 contentStyle={{backgroundColor: '#fff', border: '2px solid #000', borderRadius: '0', fontSize: '10px'}}
              />
              <Bar dataKey="moleculeFlow" fill="#000" barSize={30} isAnimationActive={false} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Assets Table (High Density) */}
      <div className="bg-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
        <div className="p-4 border-b-2 border-black bg-black text-white flex justify-between items-center">
          <span className="text-xs font-bold tracking-[0.2em] uppercase">Global Asset Registry // Encrypted</span>
          <div className="flex gap-2">
             <span className="text-[9px] font-bold text-green-400">SYNC_NOMINAL_L1</span>
          </div>
        </div>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-black text-[10px] font-black uppercase tracking-widest bg-gray-50">
              <th className="p-3 border-r border-black">Asset_ID</th>
              <th className="p-3 border-r border-black">Type</th>
              <th className="p-3 border-r border-black">Status</th>
              <th className="p-3 border-r border-black">Efficiency</th>
              <th className="p-3">Location // SECURE_HASH</th>
            </tr>
          </thead>
          <tbody className="mono text-[11px]">
            {assets.map((asset) => (
              <tr key={asset.id} className="border-b border-black hover:bg-gray-50 transition-colors">
                <td className="p-3 border-r border-black font-bold uppercase">{asset.id}</td>
                <td className="p-3 border-r border-black uppercase text-[10px] font-bold">{asset.type}</td>
                <td className="p-3 border-r border-black">
                  <span className={`px-2 py-0.5 text-[9px] font-bold border border-black ${asset.status === 'ANOMALY' ? 'bg-red-600 text-white border-red-800 animate-pulse' : ''}`}>
                    {asset.status}
                  </span>
                </td>
                <td className="p-3 border-r border-black">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-2 border border-black p-[1px]">
                      <div className="h-full bg-black" style={{ width: `${asset.efficiency}%` }}></div>
                    </div>
                    {asset.efficiency}%
                  </div>
                </td>
                <td className="p-3 text-[10px] tracking-tight">
                  <CipherCell value={asset.location} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
});
