
import React, { useState, useEffect } from 'react';
import { securityFabric } from '../services/securityFabric';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Radar, RadarChart, PolarGrid, PolarAngleAxis } from 'recharts';

const ENTROPY_FLOW = [
  { step: 'PUF_GEN', strength: 99, stability: 92 },
  { step: 'FIRMWARE_MEASURE', strength: 100, stability: 98 },
  { step: 'HARDWARE_HASH', strength: 94, stability: 85 },
  { step: 'KERNEL_MEASURE', strength: 98, stability: 99 },
  { step: 'EBE_GHOST_KEY', strength: 100, stability: 100 },
];

const ATTACK_SURFACE = [
  { subject: 'Forensics', val: 5, full: 100 },
  { subject: 'Brute_Force', val: 2, full: 100 },
  { subject: 'Supply_Chain', val: 8, full: 100 },
  { subject: 'Side_Channel', val: 12, full: 100 },
  { subject: 'Physical_Extraction', val: 4, full: 100 },
];

export const KeylessSecurityArchitecture: React.FC = () => {
  const [pulse, setPulse] = useState(0);
  const [entropy, setEntropy] = useState("");

  useEffect(() => {
    const timer = setInterval(() => {
      setPulse(p => (p + 1) % 100);
      setEntropy(securityFabric.getEntropyState());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="grid grid-cols-12 gap-4 h-full animate-in fade-in duration-700 pb-20">
      {/* OS Kernel Integrity Monitor */}
      <div className="col-span-12 bg-black text-white p-6 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <h2 className="text-3xl font-black italic tracking-tighter uppercase mb-2">Ghost-Kernel // EBE Monitor</h2>
            <div className="flex gap-4 items-center">
              <span className="text-[10px] font-black tracking-[0.3em] bg-green-500 text-black px-2 py-0.5 animate-pulse">SYSTEM_IS_GHOST_LOCKED</span>
              <span className="text-[10px] mono opacity-40 uppercase">Root_Entropy: {entropy}</span>
            </div>
          </div>
          <div className="text-right mono text-[10px] opacity-60 leading-tight border-l border-white/20 pl-6">
            VERSION: KEMET_SHIELD_v2.1<br/>
            PROTOCOL: ZERO_KNOWLEDGE_HARDWARE_BINDING<br/>
            STATUS: NOMINAL_EXECUTION
          </div>
        </div>
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-green-500 via-transparent to-transparent animate-pulse"></div>
      </div>

      {/* Key Reconstruction Visualization */}
      <div className="col-span-12 lg:col-span-8 bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] h-96 flex flex-col">
        <div className="flex justify-between items-center mb-6 border-b border-black pb-2">
          <span className="text-[10px] font-bold tracking-widest uppercase italic">Entropic Reconstruction Curve // Real-Time Binding</span>
          <div className="flex gap-4 text-[9px] font-black uppercase">
             <div className="flex items-center gap-1"><span className="w-2 h-2 bg-black"></span> ENTROPY_STRENGTH</div>
             <div className="flex items-center gap-1"><span className="w-2 h-2 border border-black"></span> MEASUREMENT_STABILITY</div>
          </div>
        </div>
        <div className="flex-1">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={ENTROPY_FLOW}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
              <XAxis dataKey="step" tick={{fontSize: 8, fontFamily: 'Space Mono'}} stroke="#000" />
              <YAxis hide domain={[0, 110]} />
              <Tooltip contentStyle={{backgroundColor: '#fff', border: '2px solid #000', borderRadius: 0, fontSize: '10px'}} />
              <Area type="stepAfter" dataKey="strength" stroke="#000" fill="#000" fillOpacity={0.1} strokeWidth={3} />
              <Area type="monotone" dataKey="stability" stroke="#999" fill="transparent" strokeWidth={1} strokeDasharray="5 5" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Security Threat Radar */}
      <div className="col-span-12 lg:col-span-4 bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] h-96 flex flex-col">
        <span className="text-[10px] font-bold tracking-widest uppercase mb-4 border-b border-black pb-2">Vulnerability Displacement Matrix</span>
        <div className="flex-1">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={ATTACK_SURFACE}>
              <PolarGrid stroke="#eee" />
              <PolarAngleAxis dataKey="subject" tick={{fontSize: 9, fontFamily: 'Space Mono'}} />
              <Radar name="Threat" dataKey="val" stroke="#000" fill="#000" fillOpacity={0.2} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
        <p className="mt-4 text-[9px] mono opacity-60 leading-tight">
          Calculated attack vectors are effectively neutralized by hardware-intrinsic binding. User-credential bypass risks are 0.0% by design.
        </p>
      </div>

      {/* Forensic Silence Terminal */}
      <div className="col-span-12 lg:col-span-6 bg-black text-green-500 p-4 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex flex-col h-80">
        <div className="flex justify-between items-center mb-4 border-b border-green-900 pb-2">
          <span className="text-[10px] font-bold tracking-widest uppercase">Kernel_Bus // Anti-Forensic Audit</span>
          <span className="text-[8px] bg-green-500 text-black px-1 font-bold">SILENT_ENCRYPTION_ACTIVE</span>
        </div>
        <div className="flex-1 mono text-[10px] space-y-2 overflow-y-auto opacity-80 leading-tight">
           <div className="text-white font-bold">> SYSTEM_BOOT_SEQUENCE_START</div>
           <div>> INGESTING_PUF_DNA... [MATCH_CONFIRMED]</div>
           <div>> MEASURING_HARDWARE_INTEGRITY: TPM_V3_EMU... [OK]</div>
           <div>> CALCULATING_GHOST_OFFSET: 0x8F22A1... [SUCCESS]</div>
           <div>> KERNEL_MOUNT_READONLY: SECTOR_ZERO -> DERIVED_ADDR</div>
           <div className="text-white font-bold">> DECRYPTION_MESH_ESTABLISHED: 0ms LATENCY</div>
           <div className="border border-green-900/40 p-2 mt-4 text-[9px]">
             ANTI-FORENSIC_STATUS: <br/>
             Disk Header: NULL / HIGH_ENTROPY <br/>
             Metadata: REDACTED_BY_DERIVATION <br/>
             Plausible Deniability: ACTIVE
           </div>
           <div className="animate-pulse">> POLLING_TAMPER_SENSORS...</div>
        </div>
      </div>

      {/* Technical Spec Panel */}
      <div className="col-span-12 lg:col-span-6 bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex flex-col h-80 overflow-y-auto">
        <span className="text-[10px] font-black uppercase tracking-[0.2em] mb-4 border-b border-black pb-2">Architectural Principles</span>
        <div className="space-y-4">
           <div>
              <span className="text-[11px] font-black block uppercase">Zero-Secret Authentication</span>
              <p className="text-[10px] leading-relaxed opacity-70 italic">
                Authentication is an intrinsic property of the hardware's atomic state. No passwords, tokens, or cloud-links. The machine exists only for the machine it was born into.
              </p>
           </div>
           <div>
              <span className="text-[11px] font-black block uppercase text-red-600">Brittle Integrity</span>
              <p className="text-[10px] leading-relaxed opacity-70 italic">
                If the chassis is opened, the entropy chain breaks. The key becomes mathematically unreachable. The system does not "lock"; it effectively ceases to exist.
              </p>
           </div>
           <div>
              <span className="text-[11px] font-black block uppercase">Static Entropy storage (None)</span>
              <p className="text-[10px] leading-relaxed opacity-70 italic">
                Disk storage appears as raw high-entropy ciphertext. There are no "headers" to target. Forensic analysis of the disk without the live CPU results in zero information gain.
              </p>
           </div>
        </div>
      </div>
    </div>
  );
};
