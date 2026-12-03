
import React, { useState, useEffect, useRef } from 'react';
import { WorldModelState, JEPAAnomaly, Asset } from '../types';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ScatterChart, Scatter, ZAxis, Cell } from 'recharts';
import { auditPhysicalCausality } from '../services/worldModelService';
import { securityFabric } from '../services/securityFabric';

const GENERATE_LATENT = () => Array.from({ length: 8 }).map(() => Math.random());

export const JEPAWorldModel: React.FC<{ assets: Asset[] }> = ({ assets }) => {
  const [activeAsset, setActiveAsset] = useState(assets[0]);
  const [latentStates, setLatentStates] = useState<WorldModelState[]>([]);
  const [isAuditing, setIsAuditing] = useState(false);
  const [jepaResult, setJepaResult] = useState<any>(null);
  const [maskActive, setMaskActive] = useState(false);
  const frameRef = useRef(0);

  useEffect(() => {
    const interval = setInterval(() => {
      frameRef.current++;
      const actual = GENERATE_LATENT();
      const predicted = actual.map(v => v + (Math.random() - 0.5) * 0.1);
      const delta = actual.reduce((acc, v, i) => acc + Math.abs(v - predicted[i]), 0);

      const newState: WorldModelState = {
        timestamp: new Date().toLocaleTimeString(),
        actualLatent: actual,
        predictedLatent: predicted,
        physicsDelta: delta,
        maskingRatio: 0.45,
        causalityScore: 1 - Math.min(1, delta)
      };

      setLatentStates(prev => [...prev.slice(-19), newState]);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleDeepAudit = async () => {
    setIsAuditing(true);
    setMaskActive(true);
    const result = await auditPhysicalCausality(latentStates.slice(-5), `Refinery Unit ${activeAsset.name}`);
    setJepaResult(result);
    setIsAuditing(false);
    setTimeout(() => setMaskActive(false), 2000);
  };

  return (
    <div className="grid grid-cols-12 gap-4 h-full animate-in fade-in duration-700 pb-20">
      {/* V-JEPA Core Header */}
      <div className="col-span-12 bg-black text-white p-6 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <h2 className="text-3xl font-black italic tracking-tighter uppercase mb-2 flex items-center gap-4">
              V-JEPA World Model // Industrial Common Sense
              <span className="text-[10px] font-black bg-white text-black px-2 py-0.5 mono tracking-widest animate-pulse">PREDICTIVE_ARCHITECTURE_ACTIVE</span>
            </h2>
            <p className="text-xs font-medium opacity-60 uppercase tracking-[0.3em]">Maintaining physical causality across the hydrocarbon lifecycle</p>
          </div>
          <button 
            onClick={handleDeepAudit}
            disabled={isAuditing}
            className={`px-8 py-3 border-4 border-white font-black uppercase tracking-widest transition-all shadow-[6px_6px_0px_0px_rgba(255,255,255,0.3)] active:shadow-none active:translate-x-1 active:translate-y-1 ${isAuditing ? 'bg-white text-black animate-pulse' : 'hover:bg-white hover:text-black'}`}
          >
            {isAuditing ? 'MASKING_AND_PREDICTING...' : 'EXECUTE_PHYSICS_AUDIT'}
          </button>
        </div>
        <div className="absolute top-0 right-0 w-64 h-full bg-white/5 skew-x-[-20deg] translate-x-32 pointer-events-none"></div>
      </div>

      {/* Latent Feature Space Visualizer */}
      <div className="col-span-12 lg:col-span-8 bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] h-[500px] flex flex-col relative overflow-hidden">
        <div className="flex justify-between items-center mb-6 border-b-2 border-black pb-2">
          <span className="text-[10px] font-black tracking-widest uppercase italic">Latent Projection // Feature-Space Embeddings</span>
          <div className="flex gap-4">
             <span className="text-[9px] font-bold uppercase flex items-center gap-2">
                <div className="w-2 h-2 bg-black"></div> ACTUAL_STATE
             </span>
             <span className="text-[9px] font-bold uppercase flex items-center gap-2">
                <div className="w-2 h-2 border-2 border-black"></div> PREDICTED_WORLD_MODEL
             </span>
          </div>
        </div>

        {maskActive && (
          <div className="absolute inset-0 bg-black/80 z-20 flex items-center justify-center backdrop-blur-sm transition-opacity duration-500">
             <div className="text-center space-y-4">
                <div className="grid grid-cols-4 gap-1 w-32 mx-auto">
                   {[...Array(16)].map((_, i) => (
                     <div key={i} className={`w-full h-8 border border-white/20 ${Math.random() > 0.5 ? 'bg-white' : ''} animate-pulse`}></div>
                   ))}
                </div>
                <div className="text-white text-[12px] font-black tracking-[0.5em] uppercase">Generating Masked Context...</div>
             </div>
          </div>
        )}

        <div className="flex-1 grid grid-cols-4 gap-4 p-4">
          {latentStates.length > 0 && latentStates[latentStates.length - 1].actualLatent.map((val, idx) => (
            <div key={idx} className="border-2 border-black p-4 flex flex-col items-center justify-center relative bg-gray-50 group">
               <span className="text-[8px] mono font-black absolute top-1 left-1 opacity-20 uppercase">Latent_{idx}</span>
               <div className="w-full h-32 flex items-end gap-2 px-2">
                  <div className="flex-1 bg-black transition-all duration-500" style={{ height: `${val * 100}%` }}></div>
                  <div className="flex-1 border-2 border-black border-dashed transition-all duration-500" style={{ height: `${latentStates[latentStates.length - 1].predictedLatent[idx] * 100}%` }}></div>
               </div>
               <div className="mt-4 text-[9px] mono font-bold">
                  {Math.abs(val - latentStates[latentStates.length - 1].predictedLatent[idx]).toFixed(4)}
               </div>
               <div className="absolute inset-0 bg-black text-white opacity-0 group-hover:opacity-100 flex items-center justify-center p-2 text-center text-[8px] mono uppercase pointer-events-none">
                 JEPA_ENCODER_OUT: <br/> {securityFabric.cipher(val)}
               </div>
            </div>
          ))}
        </div>
      </div>

      {/* Physics Anomaly Sidebar */}
      <div className="col-span-12 lg:col-span-4 flex flex-col gap-4">
        <div className="bg-black text-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex-1 overflow-hidden flex flex-col">
          <div className="flex justify-between items-center mb-4 border-b border-white/20 pb-2">
            <span className="text-[10px] font-bold tracking-widest uppercase">Causality Auditor // Logic Hub</span>
            <span className="text-[8px] bg-white text-black px-1 font-bold">FAIR_V_JEPA_v1</span>
          </div>
          
          <div className="flex-1 mono text-[9px] space-y-4 overflow-y-auto opacity-80 leading-tight pr-2">
             <div className="text-white font-bold">> SYNCING WORLD MODEL WITH {activeAsset.name}...</div>
             <div>> INGESTING UNLABELLED INDUSTRIAL FEED...</div>
             <div>> RESOLVING SPATIO-TEMPORAL BLOCKS (MASK_RATIO: 0.45)</div>
             
             {isAuditing ? (
               <div className="animate-pulse">> RUNNING_PREDICTOR_ITERATION_8821...</div>
             ) : jepaResult ? (
               <div className="space-y-3 animate-in slide-in-from-left duration-300">
                  <div className={`p-2 border-2 ${jepaResult.physicalAnomalyProbability > 0.5 ? 'border-red-500 bg-red-500/10' : 'border-green-500 bg-green-500/10'}`}>
                     <div className="flex justify-between items-center mb-1">
                        <span className="text-[10px] font-black uppercase">Anomaly_Prob:</span>
                        <span className="text-lg font-black italic">{(jepaResult.physicalAnomalyProbability * 100).toFixed(0)}%</span>
                     </div>
                     <div className="text-[8px] font-bold opacity-60 uppercase">Violated_Constraint:</div>
                     <div className="text-[10px] font-black mb-2">{jepaResult.violatedConstraint}</div>
                     <div className="text-[9px] leading-relaxed italic">{jepaResult.reasoning}</div>
                  </div>
                  <div className="text-green-400">> CAUSAL_CONFIDENCE: {(jepaResult.causalConfidence * 100).toFixed(1)}%</div>
               </div>
             ) : (
               <div className="opacity-40 italic">> AWAITING_PHYSICS_TRIGGER...</div>
             )}
             
             <div className="pt-4 border-t border-white/10">
                <span className="text-white font-black underline">PORTFOLIO_WORLD_MODELS:</span><br/>
                - SEAWAY: Structural integrity nominal<br/>
                - DRIVEWAY: Robotic causality synced<br/>
                - PARALLEL: Cleanroom fluid dynamics stable
             </div>
             <div className="animate-pulse">_POLLING_TRUTH_ANCHOR...</div>
          </div>

          <button className="w-full mt-4 py-3 border-2 border-white text-[11px] font-black uppercase hover:bg-white hover:text-black transition-all">
            SIGN_WORLD_STATE_ANCHOR
          </button>
        </div>
      </div>

      {/* Physics Delta Ledger */}
      <div className="col-span-12 bg-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
        <div className="p-4 border-b-2 border-black bg-black text-white flex justify-between items-center">
          <span className="text-xs font-bold tracking-[0.2em] uppercase italic">Physics Consistency Ledger // Temporal Auditor</span>
          <div className="flex gap-4 mono text-[9px] font-bold uppercase">
             <span>Model: V-JEPA_INDUSTRIAL</span>
             <span className="text-green-400">LATENT_STABILITY: 99.8%</span>
          </div>
        </div>
        <div className="h-48 overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-100 border-b-2 border-black text-[10px] uppercase font-black tracking-widest">
                <th className="p-3 border-r border-black">Temporal_Window</th>
                <th className="p-3 border-r border-black">Latent_Loss (Physics_Delta)</th>
                <th className="p-3 border-r border-black">Causality_Consistency</th>
                <th className="p-3">Reasoning_Audit</th>
              </tr>
            </thead>
            <tbody className="mono text-[11px]">
              {latentStates.map((state, idx) => (
                <tr key={idx} className="border-b border-black hover:bg-gray-50 transition-colors">
                  <td className="p-3 border-r border-black font-bold uppercase">{state.timestamp}</td>
                  <td className="p-3 border-r border-black">
                     <div className="flex items-center gap-2">
                        <div className="flex-1 h-1.5 border border-black p-[1px] bg-white">
                           <div className="h-full bg-black" style={{ width: `${Math.min(100, state.physicsDelta * 50)}%` }}></div>
                        </div>
                        {state.physicsDelta.toFixed(4)}
                     </div>
                  </td>
                  <td className="p-3 border-r border-black font-black">
                     <span className={`px-2 py-0.5 border border-black ${state.causalityScore < 0.8 ? 'bg-red-500 text-white' : ''}`}>
                        {(state.causalityScore * 100).toFixed(2)}%
                     </span>
                  </td>
                  <td className="p-3 italic opacity-60 truncate max-w-xs">
                     {state.causalityScore < 0.8 ? 'LATENT_DIVERGENCE_DETECTED' : 'PHYSICAL_CAUSALITY_CONFIRMED'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
