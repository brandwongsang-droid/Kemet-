
import React, { useState, useEffect } from 'react';
import { DigitalTwin, Asset } from '../types';
import { ScatterChart, Scatter, XAxis, YAxis, ZAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { securityFabric } from '../services/securityFabric';

const MOCK_TWINS: DigitalTwin[] = [
  { id: 'TWIN-KM-001', type: 'ASSET', assetId: 'KM-001', modelComplexity: 8, lastSync: '2024-05-20 12:44', drift: 0.02 },
  { id: 'TWIN-KM-002', type: 'FLOW', assetId: 'KM-002', modelComplexity: 5, lastSync: '2024-05-20 12:45', drift: 0.14 },
  { id: 'TWIN-KM-003', type: 'ASSET', assetId: 'KM-003', modelComplexity: 9, lastSync: '2024-05-20 12:43', drift: 0.01 },
];

const GRAPH_NODES = [
  { x: 10, y: 30, z: 200, name: 'DRILL-A', type: 'PHYSICAL' },
  { x: 30, y: 70, z: 150, name: 'REFINERY-04', type: 'PHYSICAL' },
  { x: 50, y: 20, z: 100, name: 'MAINLINE-X1', type: 'PHYSICAL' },
  { x: 20, y: 50, z: 300, name: 'TWIN-001', type: 'VIRTUAL' },
  { x: 60, y: 60, z: 300, name: 'TWIN-003', type: 'VIRTUAL' },
  { x: 80, y: 40, z: 50, name: 'ERP_CORE', type: 'FABRIC' },
];

export const DataFabric: React.FC<{ assets: Asset[] }> = ({ assets }) => {
  const [activeTwin, setActiveTwin] = useState<string | null>(MOCK_TWINS[0].id);
  const [entropySeed, setEntropySeed] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      setEntropySeed(securityFabric.getEntropyState());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="grid grid-cols-12 gap-4 h-full animate-in fade-in duration-500">
      {/* Topology Map */}
      <div className="col-span-12 lg:col-span-8 bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] h-[500px] overflow-hidden relative">
        <div className="flex justify-between items-center mb-4 border-b border-black pb-2">
          <span className="text-[10px] font-bold tracking-widest uppercase italic">Keyless Security Mesh // Molecular Entropy Topology</span>
          <span className="text-[10px] font-black mono text-green-600 animate-pulse underline decoration-dotted">ENCRYPTION: ACTIVE [{entropySeed}]</span>
        </div>
        
        <ResponsiveContainer width="100%" height="90%">
          <ScatterChart>
            <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
            <XAxis type="number" dataKey="x" hide />
            <YAxis type="number" dataKey="y" hide />
            <ZAxis type="number" dataKey="z" range={[50, 400]} />
            <Tooltip 
               cursor={{strokeDasharray: '3 3'}} 
               contentStyle={{backgroundColor: '#fff', border: '2px solid #000', borderRadius: '0', fontSize: '10px'}}
            />
            <Scatter data={GRAPH_NODES} fill="#000">
              {GRAPH_NODES.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={entry.type === 'VIRTUAL' ? '#fff' : '#000'} 
                  stroke="#000" 
                  strokeWidth={2}
                  className={entry.type === 'FABRIC' ? 'animate-pulse' : ''}
                />
              ))}
            </Scatter>
          </ScatterChart>
        </ResponsiveContainer>
        
        <div className="absolute bottom-6 left-6 space-y-2 bg-white/80 backdrop-blur p-2 border border-black text-[9px] font-bold uppercase mono">
          <div className="flex items-center gap-2"><span className="w-2 h-2 bg-black border border-black"></span> Physical Node (EBE_WRAPPED)</div>
          <div className="flex items-center gap-2"><span className="w-2 h-2 bg-white border border-black"></span> Virtual Twin (ZKP_ENABLED)</div>
          <div className="flex items-center gap-2"><span className="w-2 h-2 border border-black border-dashed animate-pulse"></span> Entropy Relay</div>
        </div>
      </div>

      {/* Digital Twin Control Panel */}
      <div className="col-span-12 lg:col-span-4 flex flex-col gap-4">
        <div className="bg-black text-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex-1 overflow-hidden flex flex-col">
          <div className="flex justify-between items-center mb-4 border-b border-white/20 pb-2">
            <span className="text-[10px] font-bold tracking-widest uppercase">Twin Auditor // Security Kernel</span>
            <span className="text-[8px] bg-white text-black px-1 font-bold italic">ZERO_KEY_ENVELOPE</span>
          </div>
          
          <div className="flex-1 space-y-4 overflow-y-auto pr-2">
            {MOCK_TWINS.map(twin => (
              <div 
                key={twin.id}
                onClick={() => setActiveTwin(twin.id)}
                className={`border p-3 cursor-pointer transition-all ${activeTwin === twin.id ? 'border-white bg-white/10' : 'border-white/20'}`}
              >
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[11px] font-black uppercase flex items-center gap-2">
                    <svg className="w-2 h-2 text-green-400" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" /></svg>
                    {twin.id}
                  </span>
                  <span className="text-[8px] mono opacity-60">DRIFT: {(twin.drift * 100).toFixed(1)}%</span>
                </div>
                <div className="space-y-2">
                   <div className="flex justify-between text-[9px] opacity-60 font-bold">
                     <span>ENCRYPTION_STRENGTH:</span>
                     <span>FIPS_140-3_SIM</span>
                   </div>
                   <div className="w-full h-1 bg-white/10 overflow-hidden">
                     <div className="h-full bg-white" style={{ width: `${(1 - twin.drift) * 100}%` }}></div>
                   </div>
                   <div className="text-[8px] mono opacity-40">TRUTH_ANCHOR: {Math.random().toString(36).substr(2, 10).toUpperCase()}</div>
                </div>
              </div>
            ))}
          </div>

          <button className="w-full mt-4 py-3 border-2 border-white text-[11px] font-black uppercase hover:bg-white hover:text-black transition-all">
            ROTATE_ENTROPY_SALT
          </button>
        </div>

        {/* Fabric Optimization terminal */}
        <div className="bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex flex-col h-40">
           <span className="text-[10px] font-bold tracking-widest uppercase mb-2 border-b border-black pb-1 italic">Molecular Cryptography Terminal</span>
           <div className="flex-1 mono text-[9px] opacity-60 overflow-y-auto leading-tight">
             <div>> SCANNING_MOLECULE_PACKETS...</div>
             <div>> ENCRYPTING_STREAM: KM-001 -> TWIN-001</div>
             <div>> ZKP_PROOF_GENERATED: [0x42...F1]</div>
             <div>> KEY_MANAGEMENT: DEPRECATED_IN_FAVOR_OF_ENTROPY</div>
             <div className="text-black font-black mt-2 underline">> STATUS: FULL_MESH_ENCRYPTION_NOMINAL</div>
           </div>
        </div>
      </div>
    </div>
  );
};
