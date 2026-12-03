
import React, { useState, useEffect } from 'react';
import { securityFabric } from '../services/securityFabric';
import { CipherCell } from './CipherCell';
import { Asset } from '../types';

interface LandingPageProps {
  assets: Asset[];
}

export const LandingPage: React.FC<LandingPageProps> = ({ assets }) => {
  const [bootProgress, setBootProgress] = useState(0);
  const [entropy, setEntropy] = useState("0x0000");

  useEffect(() => {
    const timer = setInterval(() => {
      setBootProgress(prev => (prev < 100 ? prev + 1 : 100));
      setEntropy(securityFabric.getEntropyState());
    }, 50);
    return () => clearInterval(timer);
  }, []);

  const verticals = [
    { title: 'CRUDE_INTAKE', count: '650K', unit: 'BPD (PEAK)', hash: '0xNG25' },
    { title: 'CNG_LOGISTICS', count: '4,000', unit: 'ACTIVE_TANKERS', hash: '0xFF42' },
    { title: 'MARKET_STATIONS', count: '142', unit: 'DIRECT_OFFTAKE', hash: '0xCC88' },
    { title: 'NGN_RESERVES', count: '14.2B', unit: 'SETTLEMENT_CAP', hash: '0x00D1' },
  ];

  return (
    <div className="h-full flex flex-col gap-6 animate-in fade-in zoom-in duration-700">
      {/* Hero OS Header // Dangote Branding */}
      <div className="bg-black text-white p-8 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 mono text-[10px] opacity-30 text-right leading-tight">
          KERNEL: FOUNDRY_v1.4.2_DANGOTE<br/>
          ZONE: LEKKI_FREE_TRADE_SEC_1<br/>
          DISTRO: PAN-AFRICA_ENERGY
        </div>
        <div className="relative z-10">
          <h1 className="text-6xl md:text-8xl font-black italic tracking-tighter leading-none mb-2">
            KEMET FOUNDRY // GIANT
          </h1>
          <div className="flex flex-col md:flex-row md:items-center gap-6">
            <div className="text-xl font-bold tracking-[0.4em] uppercase border-r-4 border-white pr-6">
              Industrial OS // 1.4M BPD
            </div>
            <div className="flex-1 max-w-xl text-sm font-medium opacity-80 leading-relaxed uppercase">
              Managing Africa's single-train powerhouse. From crude ingestion to ₦739 nationwide gasoline distribution via AI-orchestrated keyless logistics.
            </div>
          </div>
        </div>
        <div className="absolute inset-0 pointer-events-none opacity-10 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]"></div>
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Dangote Ecosystem Stats */}
        <div className="col-span-12 lg:col-span-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {verticals.map((v, idx) => (
              <div key={idx} className="bg-white border-4 border-black p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 transition-all group">
                <div className="flex justify-between items-start mb-4">
                  <span className="text-xs font-black tracking-widest uppercase opacity-40 group-hover:opacity-100 transition-opacity">{v.title}</span>
                  <span className="text-[10px] mono bg-black text-white px-2 py-0.5">{v.hash}</span>
                </div>
                <div className="flex items-baseline gap-4">
                  <div className="text-4xl font-black mono tracking-tighter">{v.count}</div>
                  <div className="text-xs font-bold uppercase opacity-60">{v.unit}</div>
                </div>
                <div className="mt-4 pt-4 border-t-2 border-black border-dotted">
                   <div className="h-1.5 w-full bg-gray-100 border border-black/20 overflow-hidden">
                    <div className="h-full bg-black animate-pulse" style={{ width: `${60 + Math.random() * 40}%` }}></div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white border-4 border-black p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
             <div className="flex justify-between items-center mb-6 border-b-4 border-black pb-2">
                <h3 className="text-xl font-black uppercase tracking-widest italic">Nationwide Truth-in-Pricing Loop</h3>
                <div className="text-[10px] font-black mono bg-black text-white px-3 py-1 animate-pulse">
                  PMS_ANCHOR: ₦739/L
                </div>
             </div>
             <div className="grid grid-cols-8 md:grid-cols-16 gap-2 h-32">
                {Array.from({ length: 64 }).map((_, i) => (
                  <div 
                    key={i} 
                    className={`border border-black/10 flex items-center justify-center mono text-[8px] font-bold ${Math.random() > 0.9 ? 'bg-red-500 text-white' : 'bg-transparent'}`}
                  >
                    {Math.random() > 0.5 ? 'CNG' : 'NGN'}
                  </div>
                ))}
             </div>
             <div className="mt-6 flex justify-between items-end">
                <div className="space-y-1 text-[10px] font-black uppercase">
                   <div>Diversion_Shield: ACTIVE (4,000 NODES)</div>
                   <div className="opacity-40 italic">ZKP Proof: 0xLEKKI...F42</div>
                </div>
                <button className="bg-black text-white px-8 py-3 text-sm font-black uppercase hover:bg-white hover:text-black border-4 border-black transition-all">
                  INITIALIZE_IPO_AUDIT_MESH
                </button>
             </div>
          </div>
        </div>

        {/* Access Terminal */}
        <div className="col-span-12 lg:col-span-4 space-y-6">
          <div className="bg-black text-green-500 p-6 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] h-full min-h-[400px] flex flex-col">
            <div className="flex justify-between items-center mb-4 border-b border-green-900 pb-2">
              <span className="text-[10px] font-black tracking-widest uppercase">Refinery_Control_Kernel</span>
              <div className="w-2 h-2 bg-green-500 rounded-full animate-ping"></div>
            </div>
            <div className="flex-1 mono text-[10px] leading-tight space-y-2 overflow-hidden">
               <div>[ OK ] SYNCING_RFCC_MAINTENANCE_LOG</div>
               <div>[ OK ] ESTABLISHING_NAIRA_SETTLEMENT_ESCROW</div>
               <div>[ OK ] GPS_HANDSHAKE_4000_TANKERS</div>
               <div className="text-white font-bold">> DETECTING_RETAIL_SITES... 142 ONLINE</div>
               <div className="pt-4 border-t border-green-900/30">
                  <span className="text-white font-black underline">MARKET_ALERTS:</span><br/>
                  - SOUTH_WEST: PRICE_ANCHOR_VERIFIED<br/>
                  - LEKKI: CDU_EXPANSION_PHASE_1_INIT
               </div>
               <div className="pt-8 text-center animate-pulse">
                  AFRICA_ENERGY_INDEPENDENCE_v2.0<br/>
                  READY_FOR_COMMISSIONING
               </div>
            </div>
            <div className="mt-auto pt-6 border-t-2 border-green-900 flex flex-col gap-3">
               <div className="text-[10px] font-black text-white uppercase">Primary_Principal:</div>
               <CipherCell value="ALIKO_DANGOTE" className="text-xl text-green-400" />
               <div className="h-1 bg-green-900/30 w-full overflow-hidden">
                  <div className="h-full bg-green-500" style={{ width: `${bootProgress}%` }}></div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
