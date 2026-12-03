
import React, { useState, useEffect } from 'react';
import { BlockchainTransaction, Asset } from '../types';
import { securityFabric } from '../services/securityFabric';
import { auditLedgerForTheft } from '../services/blockchainService';

const INITIAL_LEDGER: BlockchainTransaction[] = [
  { hash: '0x8f22551A142', blockNumber: 14201, timestamp: '12:00:01', assetId: 'KM-001', fromId: 'REFINERY_01', toId: 'TANKER_44', volume: 45000, type: 'TRANSFER', anomalyScore: 0.02 },
  { hash: '0x11a099889BB', blockNumber: 14202, timestamp: '12:15:22', assetId: 'KM-001', fromId: 'TANKER_44', toId: 'DEPOT_LAGOS', volume: 44950, type: 'TRANSFER', anomalyScore: 0.05 },
  { hash: '0x99aa888F421', blockNumber: 14203, timestamp: '13:45:10', assetId: 'KM-002', fromId: 'PUMP_902', toId: 'UNKNOWN_WALLET', volume: 500, type: 'TRANSFER', anomalyScore: 0.94 },
];

export const BlockchainAudit: React.FC<{ assets: Asset[] }> = ({ assets }) => {
  const [ledger, setLedger] = useState<BlockchainTransaction[]>(INITIAL_LEDGER);
  const [isAuditing, setIsAuditing] = useState(false);
  const [isMining, setIsMining] = useState(false);
  const [auditResults, setAuditResults] = useState<any>(null);
  const [entropy, setEntropy] = useState("");
  
  const [newMove, setNewMove] = useState({
    assetId: assets[0]?.id || '',
    fromId: 'TERMINAL_A',
    toId: 'TANKER_88',
    volume: 1000
  });

  useEffect(() => {
    const timer = setInterval(() => setEntropy(securityFabric.getEntropyState()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleRecordMovement = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsMining(true);
    
    // Simulate mining delay
    await new Promise(r => setTimeout(r, 1500));
    
    const tx: BlockchainTransaction = {
      hash: securityFabric.cipher(`${newMove.assetId}${Date.now()}`),
      blockNumber: ledger[0].blockNumber + 1,
      timestamp: new Date().toLocaleTimeString('en-GB'),
      assetId: newMove.assetId,
      fromId: newMove.fromId,
      toId: newMove.toId,
      volume: newMove.volume,
      type: 'TRANSFER',
      anomalyScore: Math.random() * 0.1 // Initially low
    };

    setLedger(prev => [tx, ...prev]);
    setIsMining(false);
  };

  const runDeepAudit = async () => {
    setIsAuditing(true);
    const result = await auditLedgerForTheft(ledger);
    setAuditResults(result);
    setIsAuditing(false);
  };

  return (
    <div className="grid grid-cols-12 gap-4 h-full animate-in fade-in duration-500 pb-20">
      {/* Blockchain Header */}
      <div className="col-span-12 bg-black text-white p-6 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <h2 className="text-3xl font-black italic tracking-tighter uppercase mb-1">L1_TRUTH_ANCHOR // Audit Hub</h2>
            <p className="text-[10px] font-bold opacity-50 uppercase tracking-[0.4em]">Immutable Molecule Custody & Movement Proofs</p>
          </div>
          <div className="flex gap-4">
             <div className="text-right border-r border-white/20 pr-6">
                <div className="text-[9px] font-bold opacity-50 uppercase">Chain_Height</div>
                <div className="text-2xl font-black mono">{ledger[0]?.blockNumber || 0}</div>
             </div>
             <button 
              onClick={runDeepAudit}
              disabled={isAuditing || isMining}
              className={`px-8 py-3 border-4 border-white font-black uppercase tracking-widest transition-all shadow-[6px_6px_0px_0px_rgba(255,255,255,0.3)] ${isAuditing ? 'bg-white text-black animate-pulse' : 'hover:bg-white hover:text-black'}`}
             >
                {isAuditing ? 'FORENSIC_SCAN_ACTIVE...' : 'EXECUTE_PHYSICS_AUDIT'}
             </button>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-1/3 h-full bg-white/5 -skew-x-12 translate-x-12 pointer-events-none"></div>
      </div>

      {/* Movement Entry Form */}
      <div className="col-span-12 lg:col-span-4 flex flex-col gap-4">
        <form onSubmit={handleRecordMovement} className="bg-white border-4 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] space-y-4">
          <span className="text-[10px] font-black uppercase tracking-widest block border-b-2 border-black pb-2 italic">Digitize Molecule Movement</span>
          <div className="space-y-1">
            <label className="text-[9px] font-bold uppercase opacity-60">Asset_UID</label>
            <select 
              className="w-full border-2 border-black p-2 text-xs font-black uppercase"
              value={newMove.assetId}
              onChange={e => setNewMove({...newMove, assetId: e.target.value})}
            >
              {assets.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1">
              <label className="text-[9px] font-bold uppercase opacity-60">From_Principal</label>
              <input 
                className="w-full border-2 border-black p-2 text-xs font-bold uppercase"
                value={newMove.fromId}
                onChange={e => setNewMove({...newMove, fromId: e.target.value})}
              />
            </div>
            <div className="space-y-1">
              <label className="text-[9px] font-bold uppercase opacity-60">To_Principal</label>
              <input 
                className="w-full border-2 border-black p-2 text-xs font-bold uppercase"
                value={newMove.toId}
                onChange={e => setNewMove({...newMove, toId: e.target.value})}
              />
            </div>
          </div>
          <div className="space-y-1">
            <label className="text-[9px] font-bold uppercase opacity-60">Volume (BBL)</label>
            <input 
              type="number"
              className="w-full border-2 border-black p-2 text-xs font-black mono"
              value={newMove.volume}
              onChange={e => setNewMove({...newMove, volume: parseInt(e.target.value)})}
            />
          </div>
          <button 
            type="submit"
            disabled={isMining}
            className={`w-full py-3 bg-black text-white text-[11px] font-black uppercase border-4 border-black hover:bg-white hover:text-black transition-all ${isMining ? 'animate-pulse' : ''}`}
          >
            {isMining ? 'MINING_BLOCK_0x...' : 'SIGN_MOVEMENT_TO_LEDGER'}
          </button>
        </form>

        <div className="bg-black text-white border-4 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex-1 flex flex-col overflow-hidden">
          <div className="flex justify-between items-center mb-4 border-b-2 border-white/20 pb-2">
            <span className="text-[10px] font-black tracking-widest uppercase">AI Forensic Conclusion</span>
            <span className={`text-[8px] px-2 py-0.5 font-bold ${auditResults?.flaggedHashes?.length > 0 ? 'bg-red-600 text-white' : 'bg-green-500 text-black'}`}>
              {auditResults ? (auditResults.flaggedHashes.length > 0 ? 'ANOMALY_SIGHTED' : 'LEDGER_CONSISTENT') : 'AWAITING_SCAN'}
            </span>
          </div>
          <div className="flex-1 mono text-[10px] space-y-4 overflow-y-auto pr-2 custom-scrollbar">
            {auditResults ? (
              <div className="space-y-4 animate-in slide-in-from-top-2">
                <div className="p-3 border-2 border-white/20 bg-white/5 italic leading-relaxed text-blue-300">
                  "{auditResults.forensicConclusion}"
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-[8px] opacity-40 block uppercase">Leakage_Volume</span>
                    <span className="text-xl font-black text-red-500">{auditResults.totalVolumeLeaked} BBL</span>
                  </div>
                  <div>
                    <span className="text-[8px] opacity-40 block uppercase">Causal_Confidence</span>
                    <span className="text-xl font-black text-green-400">{(auditResults.confidenceLevel * 100).toFixed(0)}%</span>
                  </div>
                </div>
                <div className="p-3 bg-red-900/30 text-white border border-red-500/50">
                   <span className="text-[9px] font-black uppercase block mb-1 text-red-400">Enforcement_Directive:</span>
                   <div className="text-[10px] leading-tight">> {auditResults.recommendedEnforcement}</div>
                </div>
              </div>
            ) : (
              <div className="h-full flex items-center justify-center border-2 border-white/10 border-dashed opacity-30 text-center p-8">
                 <span className="text-[10px] font-black uppercase tracking-widest leading-loose">
                   Awaiting Chain Validation... <br/>
                   Verify Mass-Balance... <br/>
                   Check Spatial Continuity...
                 </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Ledger Block Explorer */}
      <div className="col-span-12 lg:col-span-8 bg-white border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] overflow-hidden flex flex-col h-[650px]">
        <div className="p-4 border-b-4 border-black bg-black text-white flex justify-between items-center">
          <span className="text-xs font-bold tracking-[0.2em] uppercase">Immutable Movement Ledger // Hydrocarbon DNA</span>
          <div className="mono text-[9px] font-bold uppercase flex gap-4">
             <span className="text-green-400">Ledger_Sync: NOMINAL</span>
             <span className="opacity-40">ENTROPY: {entropy}</span>
          </div>
        </div>
        <div className="flex-1 overflow-auto custom-scrollbar">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-gray-100 border-b-2 border-black text-[10px] font-black uppercase tracking-widest sticky top-0 z-10">
                <th className="p-4 border-r-2 border-black">Block // Temporal_Hash</th>
                <th className="p-4 border-r-2 border-black">Asset_Source</th>
                <th className="p-4 border-r-2 border-black">From -> To Principal</th>
                <th className="p-4 border-r-2 border-black text-center">Volume (BBL)</th>
                <th className="p-4 text-center">Trust_Index</th>
              </tr>
            </thead>
            <tbody className="mono text-[11px]">
              {ledger.map((tx) => {
                const isFlagged = auditResults?.flaggedHashes?.includes(tx.hash);
                return (
                  <tr key={tx.hash} className={`border-b-2 border-black hover:bg-gray-50 transition-colors ${isFlagged ? 'bg-red-50' : ''}`}>
                    <td className="p-4 border-r-2 border-black relative">
                       {isFlagged && <div className="absolute left-0 top-0 bottom-0 w-1 bg-red-600"></div>}
                       <div className={`font-black tracking-tighter ${isFlagged ? 'text-red-600 underline decoration-2' : 'text-black'}`}>{tx.hash}</div>
                       <div className="text-[8px] opacity-40">BLK_{tx.blockNumber} // {tx.timestamp}</div>
                    </td>
                    <td className="p-4 border-r-2 border-black">
                       <div className="font-black uppercase">{assets.find(a => a.id === tx.assetId)?.name || tx.assetId}</div>
                       <div className="text-[8px] opacity-40 mono">{tx.assetId}</div>
                    </td>
                    <td className="p-4 border-r-2 border-black">
                       <div className="flex items-center gap-2">
                          <span className="font-bold uppercase truncate max-w-[100px]">{tx.fromId}</span>
                          <span className="opacity-30">➔</span>
                          <span className="font-bold uppercase truncate max-w-[100px]">{tx.toId}</span>
                       </div>
                    </td>
                    <td className="p-4 border-r-2 border-black font-black text-center text-lg tracking-tighter">
                       {tx.volume.toLocaleString()}
                    </td>
                    <td className="p-4">
                       <div className="flex items-center gap-3">
                          <div className="flex-1 h-3 border-2 border-black p-[2px] bg-white">
                             <div 
                              className={`h-full transition-all duration-1000 ${isFlagged || tx.anomalyScore > 0.5 ? 'bg-red-500 animate-pulse' : 'bg-black'}`} 
                              style={{ width: `${(1 - tx.anomalyScore) * 100}%` }}
                             ></div>
                          </div>
                          <span className="text-[10px] font-black w-8">{(100 - (tx.anomalyScore * 100)).toFixed(0)}</span>
                       </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="p-4 bg-gray-50 border-t-2 border-black shrink-0 flex justify-between items-center">
           <div className="flex items-center gap-4">
              <span className="text-[9px] font-black uppercase flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div> CONSENSUS_REACHED
              </span>
              <span className="text-[9px] font-black uppercase opacity-40">Nodes: 1,421 (Lekki_Cluster)</span>
           </div>
           <div className="flex gap-2">
              <button className="text-[9px] font-black uppercase underline hover:bg-black hover:text-white px-2 py-1 transition-all">Export_Merkle_Tree</button>
              <button className="text-[9px] font-black uppercase underline hover:bg-black hover:text-white px-2 py-1 transition-all">Verify_ZKP_Root</button>
           </div>
        </div>
      </div>
    </div>
  );
};
