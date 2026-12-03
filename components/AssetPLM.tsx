
import React, { useState } from 'react';
import { BOMComponent, Asset } from '../types';

const MOCK_BOM: BOMComponent[] = [
  { id: 'COMP-001', name: 'MAIN_DRILL_BIT_PDC', partNumber: 'PN-882-X', manufacturer: 'GLOBAL_DRILLING', installDate: '2024-01-10', expectedLifespanDays: 180, status: 'OPERATIONAL' },
  { id: 'COMP-002', name: 'HYDRAULIC_SEAL_V4', partNumber: 'HS-10-A', manufacturer: 'PETRO_TECH', installDate: '2024-03-05', expectedLifespanDays: 90, status: 'DEGRADED' },
  { id: 'COMP-003', name: 'PRESSURE_SENSOR_QT', partNumber: 'PS-Q-12', manufacturer: 'SENSOR_CORE', installDate: '2024-04-12', expectedLifespanDays: 365, status: 'OPERATIONAL' },
];

export const AssetPLM: React.FC<{ assets: Asset[] }> = ({ assets }) => {
  return (
    <div className="grid grid-cols-12 gap-4 h-full animate-in fade-in duration-500 pb-20">
      <div className="col-span-12 lg:col-span-4 space-y-4">
        <div className="bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <span className="text-[10px] font-bold tracking-widest uppercase mb-4 block border-b border-black pb-2">Asset Lifecycle Configurator</span>
          <div className="space-y-4">
            {assets.slice(0, 3).map(asset => (
              <div key={asset.id} className="border border-black p-2 hover:bg-gray-50 cursor-pointer">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-black uppercase">{asset.name}</span>
                  <span className="text-[8px] bg-black text-white px-1 uppercase">{asset.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-black text-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
           <span className="text-[10px] font-bold tracking-widest uppercase mb-2 block">Decommissioning Strategy AI</span>
           <div className="mono text-[9px] opacity-70">
             > ASSET: KM-001 (DRILL) <br/>
             > REMAINING_LIFE: 442 DAYS <br/>
             > EST_DECOMMISSION_COST: $2.4M <br/>
             > STRATEGY: COMPONENT_SALVAGE (84% YIELD)
           </div>
        </div>
      </div>

      <div className="col-span-12 lg:col-span-8 bg-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
        <div className="p-4 border-b-2 border-black bg-black text-white flex justify-between items-center">
          <span className="text-xs font-bold tracking-[0.2em] uppercase">Bill of Materials (BOM) // Component Traceability</span>
        </div>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-black text-[10px] uppercase font-black tracking-widest">
              <th className="p-3 border-r border-black">Part_Name</th>
              <th className="p-3 border-r border-black">Part_Number</th>
              <th className="p-3 border-r border-black">Manufacturer</th>
              <th className="p-3 border-r border-black">Lifecycle</th>
              <th className="p-3">Health</th>
            </tr>
          </thead>
          <tbody className="mono text-[11px]">
            {MOCK_BOM.map(comp => (
              <tr key={comp.id} className="border-b border-black hover:bg-gray-50">
                <td className="p-3 border-r border-black font-black uppercase">{comp.name}</td>
                <td className="p-3 border-r border-black">{comp.partNumber}</td>
                <td className="p-3 border-r border-black">{comp.manufacturer}</td>
                <td className="p-3 border-r border-black">
                   <div className="text-[8px] opacity-60">INSTALLED: {comp.installDate}</div>
                   <div className="text-[8px] opacity-60 font-bold">EXP: {comp.expectedLifespanDays}D</div>
                </td>
                <td className="p-3">
                   <span className={`px-1 font-black text-[9px] border border-black ${comp.status === 'CRITICAL' ? 'bg-red-500 text-white animate-pulse' : ''}`}>
                      {comp.status}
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
