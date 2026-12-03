
import React from 'react';
import { WebsiteAnalytics } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const MOCK_ANALYTICS: WebsiteAnalytics[] = [
  { page: '/', visits: 12400, conversions: 450, bounceRate: 0.32 },
  { page: '/products', visits: 8500, conversions: 210, bounceRate: 0.44 },
  { page: '/portal', visits: 14200, conversions: 1200, bounceRate: 0.12 },
  { page: '/blog', visits: 4500, conversions: 42, bounceRate: 0.58 },
];

export const WebExperience: React.FC = () => {
  return (
    <div className="grid grid-cols-12 gap-4 h-full animate-in fade-in duration-500 pb-20">
      {/* Web Ops Header */}
      <div className="col-span-12 bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex justify-between items-center">
        <div>
          <h2 className="text-xl font-black uppercase tracking-widest italic">Websites_Software // Digital Hub</h2>
          <p className="text-[10px] font-bold opacity-50 uppercase tracking-widest">Headless CMS & eCommerce Orchestration</p>
        </div>
        <div className="flex gap-2 text-[10px] font-black uppercase">
          <span className="flex items-center gap-2 border border-black px-3 py-1">SERVER: EDGE_AFR_01 [NOMINAL]</span>
          <button className="bg-black text-white px-4 py-1 hover:bg-white hover:text-black border-2 border-black transition-all">PUBLISH_LIVE</button>
        </div>
      </div>

      {/* Traffic Trends */}
      <div className="col-span-12 lg:col-span-8 bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] h-80 flex flex-col">
        <span className="text-[10px] font-bold tracking-widest uppercase mb-4 border-b border-black pb-2">Traffic Distribution // Sessions per Endpoint</span>
        <div className="flex-1">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={MOCK_ANALYTICS} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#eee" />
              <XAxis type="number" hide />
              <YAxis dataKey="page" type="category" tick={{fontSize: 9, fontFamily: 'Space Mono'}} stroke="#000" width={100} />
              <Tooltip cursor={{fill: '#f5f5f5'}} contentStyle={{backgroundColor: '#fff', border: '2px solid #000', borderRadius: 0, fontSize: '10px'}} />
              <Bar dataKey="visits" fill="#000" barSize={20} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Visual Editor Preview (Schematic) */}
      <div className="col-span-12 lg:col-span-4 bg-gray-50 border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex flex-col h-80">
        <span className="text-[10px] font-bold tracking-widest uppercase mb-4 border-b border-black pb-2">Live Preview // Visual Editor</span>
        <div className="flex-1 border-2 border-black border-dashed bg-white p-4 overflow-hidden relative group cursor-crosshair">
           <div className="w-full h-8 bg-black mb-2"></div>
           <div className="w-1/2 h-4 bg-gray-200 mb-4"></div>
           <div className="grid grid-cols-2 gap-2">
              <div className="h-16 bg-gray-100 border border-black"></div>
              <div className="h-16 bg-gray-100 border border-black"></div>
           </div>
           <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <span className="text-white text-[10px] font-black uppercase tracking-widest">Double-Click to Edit Section</span>
           </div>
        </div>
        <div className="mt-4 flex justify-between">
           <span className="text-[8px] mono opacity-50 uppercase">Viewport: Desktop_FHD</span>
           <div className="flex gap-1">
              <div className="w-4 h-4 border border-black bg-black"></div>
              <div className="w-4 h-4 border border-black"></div>
           </div>
        </div>
      </div>

      {/* eCommerce Inventory Sync */}
      <div className="col-span-12 bg-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
        <div className="p-4 border-b-2 border-black bg-black text-white flex justify-between items-center">
          <span className="text-xs font-bold tracking-[0.2em] uppercase">eCommerce SKU Synchronization // Real-Time Availability</span>
        </div>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-black text-[10px] uppercase font-black tracking-widest">
              <th className="p-3 border-r border-black">SKU_Ref</th>
              <th className="p-3 border-r border-black">Product_Link // CMS</th>
              <th className="p-3 border-r border-black">Stock_Level</th>
              <th className="p-3 border-r border-black">Daily_Conv</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>
          <tbody className="mono text-[11px]">
            {[
              { id: 'SKU-JET-A1', name: 'Jet Fuel A1 Bulk', stock: '142,000 L', conv: '1.2%', status: 'SYNCED' },
              { id: 'SKU-LPG-12', name: 'LPG Domestic 12kg', stock: '4,500 Units', conv: '4.8%', status: 'LOW_STOCK' },
            ].map(item => (
              <tr key={item.id} className="border-b border-black hover:bg-gray-50">
                <td className="p-3 border-r border-black font-bold uppercase">{item.id}</td>
                <td className="p-3 border-r border-black font-black uppercase underline cursor-pointer">{item.name}</td>
                <td className="p-3 border-r border-black">{item.stock}</td>
                <td className="p-3 border-r border-black">{item.conv}</td>
                <td className="p-3">
                   <span className={`px-2 py-0.5 border border-black font-bold text-[9px] ${item.status === 'LOW_STOCK' ? 'bg-red-500 text-white animate-pulse' : ''}`}>
                      {item.status}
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
