
import React, { useState, useEffect, useRef } from 'react';
import { HILSignal, LatencyMetric } from '../types';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { getHILAnalysis } from '../services/hilService';
import { securityFabric } from '../services/securityFabric';
import { CipherCell } from './CipherCell';

export const HILManagement: React.FC = () => {
  const [gains, setGains] = useState({ Kp: 1.2, Ki: 0.5, Kd: 0.1 });
  const [waveform, setWaveform] = useState<HILSignal[]>([]);
  const [isTuning, setIsTuning] = useState(false);
  const [tuningData, setTuningData] = useState<any>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [entropySpike, setEntropySpike] = useState(false);
  const counterRef = useRef(0);

  // Core Simulation Engine: Calculates wave based on gains and latency
  useEffect(() => {
    const interval = setInterval(() => {
      counterRef.current += 1;
      const t = counterRef.current;
      
      const sim = Math.sin(t * 0.3) * 15 + 50;
      // Physical wave includes "Phase Lag" and "Gains" influence
      const lag = 0.2 + (1/gains.Kp * 0.1);
      const noise = entropySpike ? (Math.random() - 0.5) * 20 : (Math.random() - 0.5) * 2;
      const phys = Math.sin(t * 0.3 - lag) * (15 - gains.Kd) + (50 - gains.Ki) + noise;

      setWaveform(prev => {
        const next = [...prev, { timestamp: `T-${t}`, simulated: sim, physical: phys }];
        return next.slice(-30); // Keep window
      });
    }, 200);
    return () => clearInterval(interval);
  }, [gains, entropySpike]);

  const handleRunTuning = async () => {
    setIsTuning(true);
    const result = await getHILAnalysis(waveform, { rtt: 14.2, jitter: 1.1 }, gains);
    setTuningData(result);
    setIsTuning(false);
  };

  const handleHandshake = async () => {
    const verified = await securityFabric.verifyContext("PLC-01", "HIL_ACCESS");
    if (verified) setIsAuthenticated(true);
  };

  const applyGains = (newGains: typeof gains) => {
    setGains(newGains);
    setTuningData(null);
  };

  return (
    <div className="grid grid-cols-12 gap-4 h-full animate-in fade-in duration-500 pb-20">
      {/* Hardware Interface Header */}
      <div className="col-span-12 bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-xl font-black uppercase tracking-widest flex items-center gap-3">
            HIL_OSCILLOSCOPE // KERNEL_BUS_v1
            <span className={`text-[10px] px-2 py-0.5 border border-black font-bold ${isAuthenticated ? 'bg-green-500 text-black' : 'bg-red-500 text-white animate-pulse'}`}>
              {isAuthenticated ? 'NODE_AUTH_VALID' : 'SECURITY_LOCK_ACTIVE'}
            </span>
          </h2>
          <p className="text-[10px] font-bold opacity-50 uppercase tracking-widest">Target Node: PLC-ZAGROS-SEC4 // {securityFabric.getEntropyState()}</p>
        </div>
        <div className="flex gap-2">
          {!isAuthenticated ? (
            <button onClick={handleHandshake} className="bg-black text-white px-4 py-2 text-[10px] font-black uppercase hover:bg-white hover:text-black border-2 border-black transition-all">
              INITIALIZE_ZKP_HANDSHAKE
            </button>
          ) : (
             <button onClick={() => setEntropySpike(!entropySpike)} className={`px-4 py-2 text-[10px] font-black uppercase border-2 border-black transition-all ${entropySpike ? 'bg-red-500 text-white' : 'bg-white hover:bg-gray-100'}`}>
               {entropySpike ? 'DISCHARGE_ENTROPY' : 'INJECT_FAULT_SIGNAL'}
             </button>
          )}
        </div>
      </div>

      {/* Primary Scope */}
      <div className="col-span-12 lg:col-span-8 bg-black border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] h-96 relative">
        <div className="flex justify-between items-center mb-4 border-b border-white/20 pb-2">
          <span className="text-[10px] font-bold tracking-widest uppercase text-white">Time Domain // Closed-Loop Verification</span>
          <div className="flex gap-4 text-[9px] font-bold uppercase">
             <div className="flex items-center gap-1 text-[#00ff00]"><span className="w-2 h-0.5 bg-[#00ff00]"></span> SIM_TARGET</div>
             <div className="flex items-center gap-1 text-[#ff00ff]"><span className="w-2 h-0.5 bg-[#ff00ff]"></span> PHYS_FEEDBACK</div>
          </div>
        </div>

        {!isAuthenticated ? (
          <div className="absolute inset-0 flex items-center justify-center bg-black/80 z-10 backdrop-blur-sm">
            <div className="text-center space-y-4">
              <div className="text-white text-[12px] font-black uppercase tracking-widest animate-pulse">Waiting for Hardware Identity Proof...</div>
              <div className="mono text-[10px] text-green-500/40 max-w-xs mx-auto">
                ENCRYPTED_BUS: {securityFabric.cipher("STREAM_REDACTED_FOR_SECURITY_PROTOCOLS")}
              </div>
            </div>
          </div>
        ) : null}

        <ResponsiveContainer width="100%" height="90%">
          <LineChart data={waveform}>
            <CartesianGrid strokeDasharray="3 3" stroke="#222" vertical={false} />
            <XAxis dataKey="timestamp" hide />
            <YAxis stroke="#444" tick={{fontSize: 9, fontFamily: 'Space Mono'}} domain={[20, 80]} />
            <Tooltip contentStyle={{backgroundColor: '#000', border: '1px solid #fff', borderRadius: 0, fontSize: '10px'}} />
            <Line type="monotone" dataKey="simulated" stroke="#00ff00" strokeWidth={3} dot={false} isAnimationActive={false} />
            <Line type="monotone" dataKey="physical" stroke="#ff00ff" strokeWidth={3} dot={false} isAnimationActive={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Manual Controller Dashboard */}
      <div className="col-span-12 lg:col-span-4 flex flex-col gap-4">
        <div className="bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex-1">
          <span className="text-[10px] font-bold tracking-widest uppercase mb-4 block border-b border-black pb-2">Manual Tuning Workbench</span>
          <div className="space-y-6">
            {(['Kp', 'Ki', 'Kd'] as const).map(gain => (
              <div key={gain} className="space-y-2">
                <div className="flex justify-between text-[10px] font-black uppercase">
                  <span>{gain} (Gain)</span>
                  <span className="mono">{gains[gain].toFixed(2)}</span>
                </div>
                <input 
                  type="range" min="0" max="5" step="0.01" 
                  value={gains[gain]}
                  onChange={(e) => setGains({...gains, [gain]: parseFloat(e.target.value)})}
                  className="w-full h-2 bg-black accent-white border border-black rounded-none appearance-none"
                />
              </div>
            ))}
          </div>
          <div className="mt-8 pt-4 border-t border-black border-dashed flex justify-between items-center">
             <div className="text-[9px] font-bold opacity-60 uppercase leading-tight">Error_Delta: <br/> <span className="text-xs font-black text-black">{(waveform.length > 0 ? Math.abs(waveform[waveform.length-1].simulated - waveform[waveform.length-1].physical) : 0).toFixed(4)}</span></div>
             <button className="text-[9px] font-black bg-black text-white px-3 py-1 uppercase border border-black hover:bg-white hover:text-black transition-all">Reset_Controller</button>
          </div>
        </div>

        {/* AI Autotune Terminal */}
        <div className="bg-black text-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] h-48 overflow-hidden flex flex-col">
           <div className="flex justify-between items-center mb-2 border-b border-white/20 pb-1">
            <span className="text-[10px] font-bold tracking-widest uppercase">Foundry AI // Autotuner</span>
            <span className="text-[8px] bg-white text-black px-1 font-bold">L4_CALIBRATE</span>
          </div>
          <div className="flex-1 mono text-[9px] opacity-80 overflow-y-auto leading-tight space-y-1">
             <div>> SCANNING WAVEFORM FOR JITTER...</div>
             {isTuning ? (
               <div className="animate-pulse text-green-400">> SOLVING TRANS_FUNCTION...</div>
             ) : tuningData ? (
               <div className="space-y-1">
                 <div className="text-green-400 font-bold">> STABILITY: {tuningData.stabilityMargin}</div>
                 <div className="bg-white/10 p-1 border border-white/20">
                    SUGGESTED: Kp:{tuningData.pidProposal.Kp} Ki:{tuningData.pidProposal.Ki} Kd:{tuningData.pidProposal.Kd}
                 </div>
                 <button 
                  onClick={() => applyGains(tuningData.pidProposal)}
                  className="mt-1 text-[8px] font-black underline hover:text-green-400"
                 >
                   [APPLY_PROPOSED_GAINS]
                 </button>
               </div>
             ) : (
               <div className="opacity-40">> WAITING FOR STABILITY SCAN...</div>
             )}
          </div>
          <button 
            disabled={!isAuthenticated || isTuning}
            onClick={handleRunTuning}
            className="w-full mt-2 py-2 border border-white text-[9px] font-black uppercase hover:bg-white hover:text-black transition-all disabled:opacity-40"
          >
            EXECUTE_AI_AUTOTUNE
          </button>
        </div>
      </div>

      {/* Spectrogram / Harmonic Analysis */}
      <div className="col-span-12 lg:col-span-12 bg-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
        <div className="p-4 border-b-2 border-black bg-black text-white flex justify-between items-center">
          <span className="text-xs font-bold tracking-[0.2em] uppercase">Frequency Spectrogram // Harmonic Distortion Audit</span>
          <div className="flex gap-4 mono text-[9px] font-bold uppercase">
             <span>Protocol: PROFINET_v3</span>
             <span className="text-green-400">BUS_INTEGRITY: 100%</span>
          </div>
        </div>
        <div className="p-4 grid grid-cols-32 gap-1 h-32 bg-gray-50">
           {Array.from({ length: 64 }).map((_, i) => (
             <div key={i} className="flex flex-col-reverse h-full">
                {Array.from({ length: 8 }).map((__, j) => (
                   <div 
                    key={j} 
                    className={`w-full border-t border-black/5 ${
                      Math.random() > 0.7 - (j * 0.05) ? 'bg-black opacity-80' : 
                      (entropySpike && Math.random() > 0.5 ? 'bg-red-500' : 'bg-transparent')
                    }`}
                    style={{ height: '12%' }}
                   ></div>
                ))}
                <span className="text-[5px] mono opacity-20 mt-1 rotate-90">{i * 10}Hz</span>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
};
