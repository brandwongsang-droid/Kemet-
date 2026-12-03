
import React from 'react';
import { Employee, LaborBurn, Asset } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { CipherCell } from './CipherCell';

const MOCK_EMPLOYEES: Employee[] = [
  { 
    id: 'EMP-001', orgId: 'ORG-002', name: 'ALICE ENGINEER', type: 'PERSON', position: 'SR. PETRO-PHYSICIST', 
    salary: 145000, hourlyBurn: 69.71, assignedAssetId: 'KM-001', clearanceLevel: 4, isActive: true, 
    performanceScore: 4.8, attributes: {}, 
    trainings: [{ id: 'T-01', name: 'H2S SAFETY', completedAt: '2023-10-12', expiryDate: '2024-10-12', status: 'VALID' }]
  },
  { 
    id: 'EMP-002', orgId: 'ORG-002', name: 'BOB OPERATOR', type: 'PERSON', position: 'DRILL FOREMAN', 
    salary: 92000, hourlyBurn: 44.23, assignedAssetId: 'KM-001', clearanceLevel: 2, isActive: true, 
    performanceScore: 3.9, attributes: {},
    trainings: [{ id: 'T-02', name: 'OFFSHORE SURVIVAL', completedAt: '2022-05-20', expiryDate: '2023-05-20', status: 'EXPIRED' }]
  },
  { 
    id: 'EMP-003', orgId: 'ORG-003', name: 'CHARLIE LOGISTICS', type: 'PERSON', position: 'SUPPLY CHAIN LEAD', 
    salary: 110000, hourlyBurn: 52.88, assignedAssetId: 'KM-003', clearanceLevel: 3, isActive: true, 
    performanceScore: 4.5, attributes: {},
    trainings: [{ id: 'T-01', name: 'H2S SAFETY', completedAt: '2024-01-15', expiryDate: '2025-01-15', status: 'VALID' }]
  },
];

const MOCK_LABOUR_BURN: LaborBurn[] = [
  { assetId: 'KM-001', fteBurn: 4200, contractorBurn: 8500, totalHours: 160 },
  { assetId: 'KM-002', fteBurn: 1200, contractorBurn: 3000, totalHours: 40 },
  { assetId: 'KM-003', fteBurn: 8500, contractorBurn: 12000, totalHours: 320 },
];

export const HRManagement: React.FC<{ assets: Asset[] }> = ({ assets }) => {
  const getAssetName = (id: string) => assets.find(a => a.id === id)?.name || id;

  const chartData = MOCK_LABOUR_BURN.map(b => ({
    name: getAssetName(b.assetId),
    fte: b.fteBurn,
    contractor: b.contractorBurn,
    total: b.fteBurn + b.contractorBurn
  }));

  return (
    <div className="grid grid-cols-12 gap-4 h-full animate-in fade-in slide-in-from-bottom-2 duration-500">
      {/* Workforce KPIs */}
      <div className="col-span-12 grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'TOTAL_BURN_MTD', value: '$342.1K', status: 'ON_BUDGET' },
          { label: 'COMPLIANCE_RATE', value: '88.4%', status: 'ATTENTION' },
          { label: 'OPTIMIZATION_INDEX', value: '0.92', status: 'OPTIMAL' },
          { label: 'CONTRACTOR_RATIO', value: '62%', status: 'HIGH' },
        ].map((kpi, idx) => (
          <div key={idx} className="bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <span className="text-[10px] font-bold tracking-widest uppercase opacity-60 block mb-2">{kpi.label}</span>
            <div className="flex items-baseline justify-between">
              <span className="text-xl font-black mono">{kpi.value}</span>
              <span className={`text-[8px] font-bold px-1 py-0.5 border border-black ${kpi.status === 'ATTENTION' ? 'bg-black text-white' : ''}`}>
                {kpi.status}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Labor Burn Chart */}
      <div className="col-span-12 lg:col-span-7 bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] h-80">
        <div className="flex justify-between items-center mb-6">
          <span className="text-[10px] font-bold tracking-widest uppercase">Labour Burn per Asset // USD</span>
          <div className="flex gap-4 text-[9px] font-bold uppercase">
            <div className="flex items-center gap-1"><span className="w-2 h-2 bg-black"></span> FTE</div>
            <div className="flex items-center gap-1"><span className="w-2 h-2 border border-black"></span> CONTRACTOR</div>
          </div>
        </div>
        <ResponsiveContainer width="100%" height="80%">
          <BarChart data={chartData} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#eee" />
            <XAxis type="number" hide />
            <YAxis dataKey="name" type="category" tick={{fontSize: 9, fontFamily: 'Space Mono', width: 100}} stroke="#000" width={120} />
            <Tooltip 
              cursor={{fill: '#f0f0f0'}}
              contentStyle={{backgroundColor: '#fff', border: '2px solid #000', borderRadius: '0', fontSize: '10px'}}
            />
            <Bar dataKey="fte" stackId="a" fill="#000" barSize={20} />
            <Bar dataKey="contractor" stackId="a" fill="transparent" stroke="#000" strokeWidth={1} barSize={20} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Optimization Terminal */}
      <div className="col-span-12 lg:col-span-5 flex flex-col gap-4">
        <div className="bg-black text-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex-1">
          <div className="flex justify-between items-center mb-4 border-b border-white/20 pb-2">
            <span className="text-[10px] font-bold tracking-widest uppercase">Workforce Optimizer // PuLP Core</span>
            <span className="text-[8px] bg-white text-black px-1 font-bold">ZKP_ENCRYPTED</span>
          </div>
          <div className="mono text-[10px] space-y-2 opacity-80 leading-tight">
            <div>&gt; INITIALIZING LP_MINIMIZE: COST_FUNCTION</div>
            <div>&gt; CONSTRAINTS: MIN_STAFF(ASSET_KM-001) = 4</div>
            <div>&gt; ANALYSIS: ALICE_E ASSIGNED TO KM-001 [OPTIMAL]</div>
            <div className="text-white font-bold">&gt; RECOMMENDATION: SHIFT 2 CONTRACTORS FROM KM-003 TO KM-002.</div>
            <div className="animate-pulse">_WAITING_FOR_ENTROPY_SYNC...</div>
          </div>
          <button className="w-full mt-4 py-2 border border-white text-[10px] font-bold uppercase hover:bg-white hover:text-black transition-all">
            SIGN_WITH_TRUTH_ANCHOR
          </button>
        </div>
      </div>

      {/* Workforce Registry */}
      <div className="col-span-12 bg-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
        <div className="p-4 border-b-2 border-black bg-black text-white flex justify-between items-center">
          <span className="text-xs font-bold tracking-[0.2em] uppercase">Encrypted Human Asset Registry</span>
          <div className="flex gap-4">
            <span className="text-[9px] font-bold text-green-400 uppercase tracking-tighter">Keyless_Active</span>
          </div>
        </div>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-black text-[10px] uppercase font-black tracking-widest">
              <th className="p-3 border-r border-black">Staff_ID</th>
              <th className="p-3 border-r border-black">Position // Certification</th>
              <th className="p-3 border-r border-black">Asset_Anchor</th>
              <th className="p-3 border-r border-black">Hourly_Burn (Encrypted)</th>
              <th className="p-3 border-r border-black">Compliance</th>
              <th className="p-3">Performance</th>
            </tr>
          </thead>
          <tbody className="mono text-[11px]">
            {MOCK_EMPLOYEES.map((emp) => (
              <tr key={emp.id} className="border-b border-black hover:bg-gray-50">
                <td className="p-3 border-r border-black font-bold">
                  <div>{emp.name}</div>
                  <div className="text-[9px] opacity-40">{emp.id}</div>
                </td>
                <td className="p-3 border-r border-black">
                  <div className="font-bold">{emp.position}</div>
                  <div className="flex gap-1 mt-1">
                    {emp.trainings.map(t => (
                      <span key={t.id} className={`text-[8px] px-1 border ${t.status === 'EXPIRED' ? 'bg-red-500 text-white border-red-500' : 'border-black'}`}>
                        {t.name}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="p-3 border-r border-black font-bold">{getAssetName(emp.assignedAssetId || '')}</td>
                <td className="p-3 border-r border-black">
                  <CipherCell value={`$${emp.hourlyBurn}/hr`} />
                </td>
                <td className="p-3 border-r border-black">
                  <span className={`px-2 py-0.5 text-[9px] font-bold border border-black ${emp.trainings.every(t => t.status === 'VALID') ? 'bg-white' : 'bg-black text-white'}`}>
                    {emp.trainings.every(t => t.status === 'VALID') ? 'COMPLIANT' : 'ACTION_REQ'}
                  </span>
                </td>
                <td className="p-3">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-1.5 border border-black">
                      <div className="h-full bg-black" style={{ width: `${(emp.performanceScore / 5) * 100}%` }}></div>
                    </div>
                    {emp.performanceScore.toFixed(1)}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
