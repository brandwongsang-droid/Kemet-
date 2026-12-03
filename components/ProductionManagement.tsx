
import React from 'react';
import { FlowMeter, FieldWorkflow, Asset } from '../types';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const MOCK_METERS: FlowMeter[] = [
  { id: 'M-101', assetId: 'KM-001', type: 'OIL', reading: 450, timestamp: '12:00' },
  { id: 'M-102', assetId: 'KM-001', type: 'GAS', reading: 8500, timestamp: '12:00' },
  { id: 'M-301', assetId: 'KM-003', type: 'OIL', reading: 1200, timestamp: '12:00' },
];

const MOCK_WORKFLOWS: FieldWorkflow[] = [
  { id: 'WF-001', assetId: 'KM-002', description: 'Leakage investigation: Pipeline Sector 4', status: 'IN_PROGRESS', assignedToId: 'EMP-002' },
  { id: 'WF-002', assetId: 'KM-005', description: 'Pump calibration: Retail Outlet 902', status: 'PENDING' },
];

const FLOW_TREND = [
  { time: '08:00', oil: 420, gas: 7800 },
  { time: '10:00', oil: 450, gas: 8200 },
  { time: '12:00', oil: 320, gas: 6100 },
  { time: '14:00', oil: 510, gas: 9000 },
  { time: '16:00', oil: 490, gas: 8800 },
];

export const ProductionManagement: React.FC<{ assets: Asset[] }> = ({ assets }) => {
  return (
    <div className="grid grid-cols-12 gap-4 h-full animate-in fade-in duration-500">
      {/* Production KPIs */}
      <div className="col-span-12 grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'DAILY_OIL_TOTAL', value: '1,840 BBL', delta: '+4.2%' },
          { label: 'DAILY_GAS_TOTAL', value: '12.4M SCF', delta: 'STABLE' },
          { label: 'OP_DOWNTIME', value: '1.2H', delta: 'KM-002' },
          { label: 'FIELD_COMPLIANCE', value: '98.4%', delta: 'VALID' },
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

      {/* Molecule Flow Trends */}
      <div className="col-span-12 lg:col-span-8 bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] h-80">
        <div className="flex justify-between items-center mb-6">
          <span className="text-[10px] font-bold tracking-widest uppercase">Integrated Flow Dashboard // Molecule Telemetry</span>
          <div className="flex gap-4 text-[9px] font-bold uppercase">
            <div className="flex items-center gap-1"><span className="w-2 h-0.5 bg-black"></span> OIL (BBL)</div>
            <div className="flex items-center gap-1"><span className="w-2 h-2 bg-gray-200"></span> GAS (SCF)</div>
          </div>
        </div>
        <ResponsiveContainer width="100%" height="80%">
          <AreaChart data={FLOW_TREND}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
            <XAxis dataKey="time" tick={{fontSize: 9, fontFamily: 'Space Mono'}} stroke="#000" />
            <YAxis tick={{fontSize: 9, fontFamily: 'Space Mono'}} stroke="#000" />
            <Tooltip 
              contentStyle={{backgroundColor: '#fff', border: '2px solid #000', borderRadius: '0', fontSize: '10px'}}
            />
            <Area type="monotone" dataKey="oil" stroke="#000" fill="#000" fillOpacity={0.1} strokeWidth={3} />
            <Area type="monotone" dataKey="gas" stroke="#999" fill="#f0f0f0" fillOpacity={0.5} strokeWidth={1} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Field Workflows Panel */}
      <div className="col-span-12 lg:col-span-4 flex flex-col gap-4">
        <div className="bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex-1 overflow-y-auto">
          <span className="text-[10px] font-bold tracking-widest uppercase mb-4 block border-b border-black pb-2">Active Field Workflows</span>
          <div className="space-y-4">
            {MOCK_WORKFLOWS.map(wf => (
              <div key={wf.id} className="border border-black p-3">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[11px] font-black uppercase">{wf.id}</span>
                  <span className={`text-[8px] font-bold px-1 border border-black ${wf.status === 'IN_PROGRESS' ? 'bg-black text-white' : ''}`}>
                    {wf.status}
                  </span>
                </div>
                <p className="text-[10px] leading-tight mb-2 opacity-80">{wf.description}</p>
                <div className="flex justify-between text-[9px] font-bold mono uppercase opacity-60">
                  <span>Asset: {assets.find(a => a.id === wf.assetId)?.name}</span>
                  <span>Op: {wf.assignedToId || 'UNASSIGNED'}</span>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-4 py-2 border-2 border-black text-[10px] font-black uppercase hover:bg-black hover:text-white transition-all">
            NEW_FIELD_TICKET
          </button>
        </div>
      </div>

      {/* Production Allocation Ledger */}
      <div className="col-span-12 bg-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
        <div className="p-4 border-b-2 border-black bg-black text-white flex justify-between items-center">
          <span className="text-xs font-bold tracking-[0.2em] uppercase">Production Allocation // Custody Transfer Truth</span>
          <div className="mono text-[9px] font-bold uppercase opacity-60">
             SYNC_LEVEL: L1_IMMUTABLE
          </div>
        </div>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-black text-[10px] uppercase font-black tracking-widest">
              <th className="p-3 border-r border-black">Meter_ID</th>
              <th className="p-3 border-r border-black">Source_Asset</th>
              <th className="p-3 border-r border-black">Molecule_Type</th>
              <th className="p-3 border-r border-black">Gross_Reading</th>
              <th className="p-3 border-r border-black">Net_Allocated</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>
          <tbody className="mono text-[11px]">
            {MOCK_METERS.map((meter) => (
              <tr key={meter.id} className="border-b border-black hover:bg-gray-50">
                <td className="p-3 border-r border-black font-bold">{meter.id}</td>
                <td className="p-3 border-r border-black font-bold uppercase">{assets.find(a => a.id === meter.assetId)?.name}</td>
                <td className="p-3 border-r border-black">{meter.type}</td>
                <td className="p-3 border-r border-black">{meter.reading} {meter.type === 'GAS' ? 'SCF' : 'BBL'}</td>
                <td className="p-3 border-r border-black font-black">
                  {(meter.reading * 0.98).toFixed(1)} {meter.type === 'GAS' ? 'SCF' : 'BBL'}
                </td>
                <td className="p-3">
                  <span className="text-[9px] font-bold px-1 border border-black uppercase">Verified</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Performance Analytics terminal */}
      <div className="col-span-12 bg-black text-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <div className="flex justify-between items-center mb-4 border-b border-white/20 pb-2">
            <span className="text-[10px] font-bold tracking-widest uppercase">Foundry AI // Performance Engine</span>
            <span className="text-[8px] bg-white text-black px-1 font-bold">OPERATIONAL_ANALYST</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
             <div className="mono text-[10px] opacity-80 space-y-2">
                <div>> RUNNING REGRESSION: PRODUCTION_DECLINE (KM-001)</div>
                <div>> DATA_SOURCE: FLOW_METER_M-101 (24H_HISTORY)</div>
                <div>> RESULT: TREND_STABLE (-0.2% VARIANCE)</div>
                <div className="text-white font-black">> ADVISORY: SCHEDULE CLEANOUT FOR SECTOR 4 PIPELINE TO OPTIMIZE PRESSURE.</div>
             </div>
             <div className="border border-white/20 p-3 text-[9px] mono space-y-2">
                <div className="font-black underline uppercase">Field_Ops_Tasking:</div>
                <div>∀task ∈ Workflows, Maximize Operator_Utilization</div>
                <div>Current_Constraint: EMP-002 Assigned to KM-002</div>
                <div className="animate-pulse">> OPTIMIZING_WORKFORCE_DISPATCH...</div>
             </div>
          </div>
      </div>
    </div>
  );
};
