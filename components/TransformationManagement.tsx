
import React, { useState } from 'react';
import { BatchTransformation, ProductType } from '../types';
import { ResponsiveContainer, ScatterChart, Scatter, XAxis, YAxis, ZAxis, CartesianGrid, Tooltip, Cell, Sankey } from 'recharts';

const MOCK_TRANSFORMATIONS: BatchTransformation[] = [
  { id: 'TX-901', yieldId: 'Y-001', inputBatchId: 'B-882', outputType: 'GASOLINE', outputVolume: 22000, timestamp: '2024-05-20 14:00', qualityCertified: true, blockchainHash: '0xabc...123' },
  { id: 'TX-902', yieldId: 'Y-001', inputBatchId: 'B-882', outputType: 'DIESEL', outputVolume: 14000, timestamp: '2024-05-20 14:05', qualityCertified: true, blockchainHash: '0xdef...456' },
];

const SANKEY_DATA = {
  nodes: [
    { name: 'Basra_Crude' },
    { name: 'Distillation_Unit' },
    { name: 'Gasoline' },
    { name: 'Diesel' },
    { name: 'Jet_Fuel' },
    { name: 'Loss/Residue' },
  ],
  links: [
    { source: 0, target: 1, value: 45000 },
    { source: 1, target: 2, value: 20000 },
    { source: 1, target: 3, value: 12000 },
    { source: 1, target: 4, value: 8000 },
    { source: 1, target: 5, value: 5000 },
  ],
};

export const TransformationManagement: React.FC = () => {
  const [selectedBatch, setSelectedBatch] = useState<string | null>(MOCK_TRANSFORMATIONS[0].id);

  return (
    <div className="grid grid-cols-12 gap-4 h-full animate-in fade-in duration-500">
      {/* Transformation Flow */}
      <div className="col-span-12 lg:col-span-8 bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] h-96 flex flex-col">
        <div className="flex justify-between items-center mb-4 border-b border-black pb-2">
          <span className="text-[10px] font-bold tracking-widest uppercase">Molecule Transformation Lineage // Sankey Graph</span>
          <span className="text-[8px] bg-black text-white px-1 font-bold">L1_TRUTH_ANCHOR</span>
        </div>
        <div className="flex-1 min-h-0">
          <ResponsiveContainer width="100%" height="100%">
            <Sankey
              data={SANKEY_DATA}
              node={{ stroke: '#000', strokeWidth: 2, fill: '#fff' }}
              link={{ stroke: '#000', strokeOpacity: 0.1 }}
              margin={{ top: 20, left: 20, right: 20, bottom: 20 }}
            >
              <Tooltip contentStyle={{ backgroundColor: '#fff', border: '2px solid #000', borderRadius: 0, fontSize: '10px' }} />
            </Sankey>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Forensic Intelligence */}
      <div className="col-span-12 lg:col-span-4 flex flex-col gap-4">
        <div className="bg-black text-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex-1 flex flex-col">
          <div className="flex justify-between items-center mb-4 border-b border-white/20 pb-2">
            <span className="text-[10px] font-bold tracking-widest uppercase">Lineage Auditor // AI Core</span>
            <span className="text-[8px] bg-white text-black px-1 font-bold">NEURAL_GRAPH_v2</span>
          </div>
          <div className="flex-1 mono text-[9px] space-y-3 overflow-y-auto pr-2 opacity-80">
            <div>> TRACING BATCH B-882...</div>
            <div>> INPUT: BASRA_LIGHT (API: 34.2)</div>
            <div>> CATALYTIC_EFFICIENCY: 98.4%</div>
            <div className="text-green-400">> STATUS: LINEAGE_VERIFIED</div>
            <div className="border border-white/20 p-2 text-[8px] mt-4">
               BLOCKCHAIN_PROOF: <br/>
               ROOT: 0x8a2...F42 <br/>
               CONSENSUS: 100% VALID
            </div>
            <div className="animate-pulse">> MONITORING THERMODYNAMIC_DRIFT...</div>
          </div>
          <button className="w-full mt-4 py-3 border-2 border-white text-[11px] font-black uppercase hover:bg-white hover:text-black transition-all shadow-[2px_2px_0px_0px_rgba(255,255,255,1)]">
            CERTIFY_BATCH_QUALITY
          </button>
        </div>
      </div>

      {/* Transformation Ledger */}
      <div className="col-span-12 bg-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
        <div className="p-4 border-b-2 border-black bg-black text-white flex justify-between items-center">
          <span className="text-xs font-bold tracking-[0.2em] uppercase">Transformation & Lineage Ledger</span>
          <div className="mono text-[9px] font-bold uppercase opacity-60">
             Batches_Processed: 4,102
          </div>
        </div>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-black text-[10px] uppercase font-black tracking-widest">
              <th className="p-3 border-r border-black">Batch_ID</th>
              <th className="p-3 border-r border-black">Input_Batch</th>
              <th className="p-3 border-r border-black">Output_Type</th>
              <th className="p-3 border-r border-black">Volume (BBL)</th>
              <th className="p-3 border-r border-black">Quality_Cert</th>
              <th className="p-3">Blockchain_Hash</th>
            </tr>
          </thead>
          <tbody className="mono text-[11px]">
            {MOCK_TRANSFORMATIONS.map((tx) => (
              <tr 
                key={tx.id} 
                className={`border-b border-black hover:bg-gray-50 transition-colors ${selectedBatch === tx.id ? 'bg-gray-100' : ''}`}
                onClick={() => setSelectedBatch(tx.id)}
              >
                <td className="p-3 border-r border-black font-bold">{tx.id}</td>
                <td className="p-3 border-r border-black font-bold">{tx.inputBatchId}</td>
                <td className="p-3 border-r border-black font-black uppercase">{tx.outputType}</td>
                <td className="p-3 border-r border-black">{tx.outputVolume.toLocaleString()}</td>
                <td className="p-3 border-r border-black">
                  <span className={`px-1 border border-black font-bold text-[9px] ${tx.qualityCertified ? 'bg-black text-white' : ''}`}>
                    {tx.qualityCertified ? 'CERTIFIED' : 'PENDING'}
                  </span>
                </td>
                <td className="p-3 opacity-40 truncate max-w-[120px]">{tx.blockchainHash}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
