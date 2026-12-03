
import React, { useState } from 'react';
import { Organization, Principal, AccessPolicy } from '../types';

const MOCK_ORGS: Organization[] = [
  { id: 'ORG-001', name: 'KEMET GLOBAL HOLDINGS', type: 'COMPANY', jurisdiction: 'DELAWARE' },
  { id: 'ORG-002', name: 'ZAGROS ENERGY GROUP', type: 'SUBSIDIARY', parentId: 'ORG-001', jurisdiction: 'KUWAIT' },
  { id: 'ORG-003', name: 'EXXON-KEMET JV', type: 'JOINT_VENTURE', parentId: 'ORG-002', jurisdiction: 'IRAQ' },
  { id: 'ORG-004', name: 'TECH-LOGISTICS LTD', type: 'CONTRACTOR', parentId: 'ORG-001', jurisdiction: 'GLOBAL' },
];

const MOCK_PRINCIPALS: Principal[] = [
  { id: 'P-8821', orgId: 'ORG-002', name: 'A. VALENTINA', type: 'PERSON', attributes: { license_type: 'CLASS_A', clearance: 'TS' }, isActive: true, clearanceLevel: 4 },
  { id: 'V-091', orgId: 'ORG-003', name: 'TANKER-XJ9', type: 'VEHICLE', attributes: { fuel_type: 'LNG', autonomous: true }, isActive: true, clearanceLevel: 2 },
  { id: 'E-442', orgId: 'ORG-002', name: 'DRILL-MASTER 4000', type: 'EQUIPMENT', attributes: { firmware: 'v4.2.1', status: 'ACTIVE' }, isActive: true, clearanceLevel: 1 },
];

const MOCK_POLICIES: AccessPolicy[] = [
  { id: 'POL-001', subjectType: 'PERSON', action: 'OPERATE', resourceType: 'heavy_machinery', conditions: ['subject.license == "CLASS_A"', 'org.is_active == true'] },
  { id: 'POL-002', subjectType: 'EQUIPMENT', action: 'READ', resourceType: 'molecule_telemetry', conditions: ['resource.orgId == subject.orgId'] },
];

export const OrgManagement: React.FC = () => {
  const [selectedOrg, setSelectedOrg] = useState<string | null>('ORG-001');

  return (
    <div className="grid grid-cols-12 gap-4 h-full animate-in fade-in duration-500">
      {/* Organization Graph (Visual Hierarchy) */}
      <div className="col-span-12 lg:col-span-5 flex flex-col gap-4">
        <div className="bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex-1">
          <div className="flex justify-between items-center mb-4 border-b border-black pb-2">
            <span className="text-[10px] font-bold tracking-widest uppercase">Organization DAG // Graph View</span>
            <span className="text-[10px] mono">Nodes: {MOCK_ORGS.length}</span>
          </div>
          <div className="space-y-2">
            {MOCK_ORGS.map((org) => (
              <div 
                key={org.id}
                onClick={() => setSelectedOrg(org.id)}
                className={`p-3 border-2 border-black cursor-pointer transition-all flex items-center justify-between
                  ${selectedOrg === org.id ? 'bg-black text-white translate-x-1' : 'bg-white text-black hover:bg-gray-50'}
                  ${org.parentId ? 'ml-8' : ''}`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 border border-current ${org.type === 'JOINT_VENTURE' ? 'rotate-45' : ''}`}></div>
                  <div>
                    <div className="text-xs font-black uppercase tracking-tight">{org.name}</div>
                    <div className={`text-[8px] mono uppercase ${selectedOrg === org.id ? 'text-white/60' : 'text-black/40'}`}>
                      {org.id} // {org.type} // {org.jurisdiction}
                    </div>
                  </div>
                </div>
                {selectedOrg === org.id && <div className="w-1.5 h-1.5 bg-white animate-pulse"></div>}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-black text-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
           <span className="text-[10px] font-bold tracking-widest uppercase mb-4 block">Formal Ontology Registry</span>
           <div className="mono text-[9px] leading-relaxed opacity-80">
             DEFINING PRINCIPAL {`{p}`} IN {`{G}`}: <br/>
             ∀p ∈ S, ∃o ∈ Org | Tenancy(p, o) ∧ Clearance(p) ≥ Req(R) <br/>
             --- <br/>
             Status: Formal verification active. <br/>
             Nodes synchronized across 4 nodes.
           </div>
        </div>
      </div>

      {/* Principals and Policies */}
      <div className="col-span-12 lg:col-span-7 flex flex-col gap-4">
        {/* Principals List */}
        <div className="bg-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
          <div className="p-4 border-b-2 border-black flex justify-between items-center bg-black text-white">
            <span className="text-xs font-bold tracking-[0.2em] uppercase">Principal Registry // Identity Graph</span>
            <button className="text-[9px] border border-white px-2 py-1 font-bold hover:bg-white hover:text-black transition-all">
              ENROLL_NEW_SUBJECT
            </button>
          </div>
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-black text-[10px] uppercase font-black tracking-widest">
                <th className="p-3 border-r border-black">Identity_ID</th>
                <th className="p-3 border-r border-black">Subject_Type</th>
                <th className="p-3 border-r border-black">Clearance</th>
                <th className="p-3">Dynamic_Attributes</th>
              </tr>
            </thead>
            <tbody className="mono text-[11px]">
              {MOCK_PRINCIPALS.filter(p => !selectedOrg || p.orgId === selectedOrg || MOCK_ORGS.find(o => o.id === selectedOrg)?.id === 'ORG-001').map((p) => (
                <tr key={p.id} className="border-b border-black hover:bg-gray-50">
                  <td className="p-3 border-r border-black font-bold">
                    <div className="flex items-center gap-2">
                      <span className={`w-2 h-2 ${p.isActive ? 'bg-black' : 'bg-red-500'}`}></span>
                      {p.name} <span className="text-[9px] opacity-40">[{p.id}]</span>
                    </div>
                  </td>
                  <td className="p-3 border-r border-black">{p.type}</td>
                  <td className="p-3 border-r border-black">Lvl_{p.clearanceLevel}</td>
                  <td className="p-3 text-[9px]">
                    {Object.entries(p.attributes).map(([k, v]) => (
                      <span key={k} className="inline-block border border-black px-1 mr-1 mb-1">{k}:{v}</span>
                    ))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* ABAC Policies */}
        <div className="bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex-1 overflow-y-auto">
          <div className="flex justify-between items-center mb-4 border-b border-black pb-2">
             <span className="text-[10px] font-bold tracking-widest uppercase">ABAC Engine // Active Policies</span>
             <span className="text-[10px] px-2 py-0.5 border border-black font-bold bg-white">RE_EVALUATING</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {MOCK_POLICIES.map((pol) => (
              <div key={pol.id} className="border border-black p-3 bg-[#fafafa]">
                <div className="flex justify-between mb-2">
                  <span className="text-[10px] font-black uppercase tracking-tight">{pol.id}</span>
                  <span className="text-[9px] font-bold px-1 bg-black text-white uppercase">{pol.action}</span>
                </div>
                <div className="text-[10px] mb-2 font-bold opacity-60">FOR: {pol.subjectType} ➔ {pol.resourceType}</div>
                <div className="space-y-1">
                  {pol.conditions.map((cond, i) => (
                    <div key={i} className="text-[9px] mono p-1 bg-white border border-black/10">IF: {cond}</div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
