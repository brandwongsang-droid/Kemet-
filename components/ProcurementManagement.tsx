
import React, { useState } from 'react';
import { Vendor, ProcurementContract, PurchaseOrder, Asset } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, Radar } from 'recharts';

const MOCK_VENDORS: Vendor[] = [
  { id: 'VEN-421', name: 'GLOBAL_DRILLING_SYSTEMS', status: 'ACTIVE', vettingScore: 94, complianceRating: 98, category: 'DRILLING' },
  { id: 'VEN-882', name: 'ZAGROS_LOGISTICS_HUB', status: 'VETTED', vettingScore: 82, complianceRating: 91, category: 'LOGISTICS' },
  { id: 'VEN-102', name: 'FOUNDATION_CONSTRUCT_CO', status: 'ACTIVE', vettingScore: 88, complianceRating: 85, category: 'CONSTRUCTION' },
  { id: 'VEN-099', name: 'PETRO_PIPE_MAINTENANCE', status: 'SUSPENDED', vettingScore: 64, complianceRating: 42, category: 'DRILLING' },
];

const MOCK_CONTRACTS: ProcurementContract[] = [
  { id: 'CON-X001', vendorId: 'VEN-421', assetId: 'KM-001', value: 2450000, status: 'ACTIVE', area: 'DRILLING' },
  { id: 'CON-X002', vendorId: 'VEN-102', assetId: 'KM-003', value: 850000, status: 'ACTIVE', area: 'CONSTRUCTION' },
];

const MOCK_PO: PurchaseOrder[] = [
  { id: 'PO-88210', vendorId: 'VEN-421', amount: 45000, status: 'APPROVED', date: '2024-05-18' },
  { id: 'PO-88211', vendorId: 'VEN-102', amount: 12500, status: 'PENDING', date: '2024-05-20' },
];

const PERFORMANCE_DATA = [
  { subject: 'QUALITY', A: 92, full: 100 },
  { subject: 'SAFETY', A: 98, full: 100 },
  { subject: 'TIMELINESS', A: 85, full: 100 },
  { subject: 'COST', A: 78, full: 100 },
  { subject: 'COMPLIANCE', A: 96, full: 100 },
];

export const ProcurementManagement: React.FC<{ assets: Asset[] }> = ({ assets }) => {
  const [selectedVendor, setSelectedVendor] = useState<string | null>(MOCK_VENDORS[0].id);

  const activeVendor = MOCK_VENDORS.find(v => v.id === selectedVendor);

  return (
    <div className="grid grid-cols-12 gap-4 h-full animate-in fade-in duration-500">
      {/* KPI Stats */}
      <div className="col-span-12 grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'ACTIVE_VENDORS', value: '142', delta: '+4' },
          { label: 'PENDING_POs', value: '28', delta: '$1.2M' },
          { label: 'CONTRACT_UTILIZATION', value: '84.2%', delta: 'OPTIMAL' },
          { label: 'AVERAGE_VET_SCORE', value: '88.1', delta: 'STABLE' },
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

      {/* Vendor Registry */}
      <div className="col-span-12 lg:col-span-8 bg-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] overflow-hidden flex flex-col">
        <div className="p-4 border-b-2 border-black bg-black text-white flex justify-between items-center">
          <span className="text-xs font-bold tracking-[0.2em] uppercase">Vendor & Subcontractor Registry</span>
          <button className="text-[9px] border border-white px-2 py-1 font-bold hover:bg-white hover:text-black transition-all">
            ONBOARD_NEW_VENDOR
          </button>
        </div>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-black text-[10px] uppercase font-black tracking-widest">
              <th className="p-3 border-r border-black">Vendor_ID</th>
              <th className="p-3 border-r border-black">Name // Category</th>
              <th className="p-3 border-r border-black">Status</th>
              <th className="p-3 border-r border-black">Vetting</th>
              <th className="p-3">Compliance</th>
            </tr>
          </thead>
          <tbody className="mono text-[11px]">
            {MOCK_VENDORS.map((vendor) => (
              <tr 
                key={vendor.id} 
                className={`border-b border-black cursor-pointer transition-colors ${selectedVendor === vendor.id ? 'bg-gray-100' : 'hover:bg-gray-50'}`}
                onClick={() => setSelectedVendor(vendor.id)}
              >
                <td className="p-3 border-r border-black font-bold">{vendor.id}</td>
                <td className="p-3 border-r border-black">
                  <div className="font-bold">{vendor.name}</div>
                  <div className="text-[8px] opacity-60 tracking-widest uppercase">{vendor.category}</div>
                </td>
                <td className="p-3 border-r border-black">
                  <span className={`px-2 py-0.5 text-[9px] font-bold border border-black ${vendor.status === 'SUSPENDED' ? 'bg-black text-white' : ''}`}>
                    {vendor.status}
                  </span>
                </td>
                <td className="p-3 border-r border-black">
                   <div className="flex items-center gap-2">
                    <div className="flex-1 h-1.5 border border-black p-[1px]">
                      <div className="h-full bg-black" style={{ width: `${vendor.vettingScore}%` }}></div>
                    </div>
                    {vendor.vettingScore}
                  </div>
                </td>
                <td className="p-3">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-1.5 border border-black p-[1px]">
                      <div className="h-full bg-black" style={{ width: `${vendor.complianceRating}%` }}></div>
                    </div>
                    {vendor.complianceRating}%
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Performance Radar & Details */}
      <div className="col-span-12 lg:col-span-4 flex flex-col gap-4">
        <div className="bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex-1">
          <span className="text-[10px] font-bold tracking-widest uppercase mb-4 block border-b border-black pb-2">
            Selected Performance Matrix // {activeVendor?.name}
          </span>
          <div className="h-64 mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={PERFORMANCE_DATA}>
                <PolarGrid stroke="#eee" />
                <PolarAngleAxis dataKey="subject" tick={{fontSize: 9, fontFamily: 'Space Mono'}} />
                <Radar name="Vendor" dataKey="A" stroke="#000" fill="#000" fillOpacity={0.1} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 space-y-2">
            <div className="flex justify-between text-[10px] font-bold">
              <span className="opacity-60">CONTRACT_VALUE:</span>
              <span className="mono">$2.45M</span>
            </div>
            <div className="flex justify-between text-[10px] font-bold">
              <span className="opacity-60">ACTIVE_POs:</span>
              <span className="mono">3</span>
            </div>
            <div className="flex justify-between text-[10px] font-bold">
              <span className="opacity-60">NEXT_REVIEW:</span>
              <span className="mono">2024-06-12</span>
            </div>
          </div>
        </div>

        {/* AI Supply Chain Insights */}
        <div className="bg-black text-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
           <div className="flex justify-between items-center mb-4">
            <span className="text-[10px] font-bold tracking-widest uppercase">Foundry AI // Vendor Optimizer</span>
            <span className="text-[8px] bg-white text-black px-1 font-bold">SIMULATOR_V2</span>
          </div>
          <div className="mono text-[9px] leading-relaxed opacity-80 space-y-1">
            <div>> SOLVING MIXED-INTEGER-PROGRAM FOR DRILLING_POOL</div>
            <div>> OBJECTIVE: MIN(COST) SUBJECT_TO COMPLIANCE >= 90%</div>
            <div>> CANDIDATES: 12 | ACTIVE_CONSTRAINTS: 4</div>
            <div className="text-white font-bold">> RECOMMENDATION: SWAP VEN-099 FOR VEN-421 IN SECTOR 4</div>
            <div className="text-white font-bold">> RATIONALE: COMPLIANCE LAG DETECTED (42% vs 90% REQUIRED)</div>
          </div>
          <button className="w-full mt-4 py-2 border border-white text-[10px] font-bold uppercase hover:bg-white hover:text-black transition-all">
            RUN_VENDOR_REALLOCATION
          </button>
        </div>
      </div>

      {/* Contracts & POs Grid */}
      <div className="col-span-12 lg:col-span-8 bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
        <span className="text-[10px] font-bold tracking-widest uppercase mb-4 block">Active Purchase Orders // Real-Time Ledger</span>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {MOCK_PO.map(po => (
            <div key={po.id} className="border border-black p-3 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-[11px] font-black">{po.id}</span>
                  <span className={`text-[8px] font-bold px-1 border border-black ${po.status === 'APPROVED' ? 'bg-black text-white' : ''}`}>{po.status}</span>
                </div>
                <div className="text-[9px] font-bold opacity-40 uppercase tracking-widest">Vendor: {MOCK_VENDORS.find(v => v.id === po.vendorId)?.name}</div>
              </div>
              <div className="flex justify-between items-end mt-4">
                <div className="text-[10px] mono opacity-60">{po.date}</div>
                <div className="text-lg font-black mono tracking-tighter">${po.amount.toLocaleString()}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="col-span-12 lg:col-span-4 bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] overflow-y-auto max-h-80">
        <span className="text-[10px] font-bold tracking-widest uppercase mb-4 block border-b border-black pb-2">Supply Chain Risk Assessment</span>
        <div className="space-y-4">
          <div className="p-2 border border-black bg-black text-white">
            <div className="text-[9px] font-bold uppercase mb-1">Critical Shortage: Drills_X-Series</div>
            <div className="text-[8px] opacity-80 leading-tight">Global lead times increased by 14 days. Suggest alternative sourcing from VEN-882.</div>
          </div>
          <div className="p-2 border border-black">
            <div className="text-[9px] font-bold uppercase mb-1">Contract Compliance Gap</div>
            <div className="text-[8px] opacity-60 leading-tight">VEN-099 insurance certification expired. Automatic hold placed on all pending POs.</div>
          </div>
        </div>
      </div>
    </div>
  );
};
