
import React, { useState } from 'react';
import { WorkerCheckIn, AssetTrackBlock, TrackingIncentive, Asset } from '../types';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { crossModuleSecurityAudit } from '../services/geminiService';

const MOCK_CHECKINS: WorkerCheckIn[] = [
  { id: 'CI-001', workerId: 'EMP-002', assetId: 'KM-001', timestamp: '10:15', lat: 32.4279, lon: 53.6880, isValid: true },
  { id: 'CI-002', workerId: 'EMP-004', assetId: 'KM-002', timestamp: '11:30', lat: 31.5000, lon: 48.0000, isValid: false },
];

const MOCK_BLOCKCHAIN: AssetTrackBlock[] = [
  { id: 'B-1042', assetId: 'KM-001', previousHash: '0x8a...21', currentHash: '0x12...ff', state: 'STATIONARY', timestamp: '12:00', verified: true },
  { id: 'B-1041', assetId: 'KM-001', previousHash: '0x7b...12', currentHash: '0x8a...21', state: 'IN_TRANSIT', timestamp: '10:00', verified: true },
  { id: 'B-998', assetId: 'KM-002', previousHash: '0x00...00', currentHash: '0x4f...91', state: 'MOVED_UNAUTHORIZED', timestamp: '11:45', verified: false },
];

export const FieldOperations: React.FC<{ assets: Asset[] }> = ({ assets }) => {
  const [activeView, setActiveView] = useState<'CHECKIN' | 'BLOCKCHAIN'>('CHECKIN');
  const [isAuditing, setIsAuditing] = useState<string | null>(null);
  const [auditResult, setAuditResult] = useState<any>(null);

  const getAssetName = (id: string) => assets.find(a => a.id === id)?.name || id;

  const runSentinelAudit = async (checkIn: WorkerCheckIn) => {
    setIsAuditing(checkIn.id);
    const asset = assets.find(a => a.id === checkIn.assetId);
    // Mock worker profile for context
    const worker = { id: checkIn.workerId, clearance: 2, training: ['DRILL_SAFETY'] };
    
    const result = await crossModuleSecurityAudit(checkIn, worker, asset);
    setAuditResult(result);
    setIsAuditing(null);
  };

  return (
    <div className="grid grid-cols-12 gap-4 h-full animate-in fade-in duration-500 pb-20">
      {/* View Toggle */}
      <div className="col-span-12">
        <div className="flex bg-white border-2 border-black p-1 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
          <button 
            onClick={() => setActiveView('CHECKIN')}
            className={`flex-1 py-2 text-[10px] font-black uppercase tracking-widest transition-all ${activeView === 'CHECKIN' ? 'bg-black text-white' : 'hover:bg-gray-100'}`}
          >
            Worker_Check-In_Logic
          </button>
          <button 
            onClick={() => setActiveView('BLOCKCHAIN')}
            className={`flex-1 py-2 text-[10px] font-black uppercase tracking-widest transition-all ${activeView === 'BLOCKCHAIN' ? 'bg-black text-white' : 'hover:bg-gray-100'}`}
          >
            Asset_Blockchain_Ledger
          </button>
        </div>
      </div>

      {activeView === 'CHECKIN' ? (
        <>
          {/* Check-In Ledger */}
          <div className="col-span-12 lg:col-span-8 bg-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
            <div className="p-4 border-b-2 border-black bg-black text-white flex justify-between items-center">
              <span className="text-xs font-bold tracking-[0.2em] uppercase">Field Personnel Attendance // Cross-Verify</span>
            </div>
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-black text-[10px] uppercase font-black tracking-widest">
                  <th className="p-3 border-r border-black">Worker_ID</th>
                  <th className="p-3 border-r border-black">Asset_Anchor</th>
                  <th className="p-3 border-r border-black">Status</th>
                  <th className="p-3">Audit_Action</th>
                </tr>
              </thead>
              <tbody className="mono text-[11px]">
                {MOCK_CHECKINS.map((ci) => (
                  <tr key={ci.id} className="border-b border-black hover:bg-gray-50">
                    <td className="p-3 border-r border-black font-bold uppercase">{ci.workerId}</td>
                    <td className="p-3 border-r border-black font-black uppercase">{getAssetName(ci.assetId)}</td>
                    <td className="p-3 border-r border-black">
                      <span className={`px-2 py-0.5 border border-black font-bold text-[9px] ${ci.isValid ? 'bg-white' : 'bg-red-500 text-white'}`}>
                        {ci.isValid ? 'GEOSPATIAL_OK' : 'SPOOF_DETECTED'}
                      </span>
                    </td>
                    <td className="p-3">
                      <button 
                        onClick={() => runSentinelAudit(ci)}
                        disabled={isAuditing !== null}
                        className="w-full py-1 text-[9px] font-black bg-black text-white uppercase border border-black hover:bg-white hover:text-black transition-all"
                      >
                        {isAuditing === ci.id ? 'VERIFYING...' : 'SENTINEL_SCAN'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Forensic Audit Panel */}
          <div className="col-span-12 lg:col-span-4 bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex flex-col h-full">
            <span className="text-[10px] font-bold tracking-widest uppercase mb-4 border-b border-black pb-2">Deep Logic Audit Result</span>
            {auditResult ? (
              <div className="flex-1 space-y-4 overflow-y-auto animate-in fade-in duration-300">
                <div className={`p-3 border-2 border-black ${auditResult.threatProbability > 0.5 ? 'bg-red-50' : 'bg-green-50'}`}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[9px] font-black uppercase">Threat_Level:</span>
                    <span className="text-xl font-black mono">{(auditResult.threatProbability * 100).toFixed(0)}%</span>
                  </div>
                  <div className="flex gap-1 mb-2">
                    {auditResult.flaggedModules.map((m: string) => (
                      <span key={m} className="text-[8px] px-1 bg-black text-white font-bold">{m}</span>
                    ))}
                  </div>
                  <p className="text-[10px] font-bold leading-tight opacity-80 mb-4">{auditResult.logicRationale}</p>
                </div>
                
                <div className="p-3 border border-black bg-black text-white">
                  <span className="text-[9px] font-black uppercase block mb-1">Recommended_Enforcement:</span>
                  <div className="mono text-[10px] leading-tight text-green-400">
                    > {auditResult.recommendedEnforcement}
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex-1 flex items-center justify-center border border-black border-dashed opacity-40">
                <span className="text-[10px] font-bold uppercase tracking-widest">Select check-in for Deep Scan</span>
              </div>
            )}
          </div>
        </>
      ) : (
        <div className="col-span-12 bg-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] p-8 text-center opacity-40">
           <span className="text-xl font-black uppercase tracking-widest italic">Blockchain_Ledger_View_Active</span>
        </div>
      )}
    </div>
  );
};
