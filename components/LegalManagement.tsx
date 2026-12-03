
import React, { useState } from 'react';
import { LegalAgreement, SmartContract, Dispute, Vendor } from '../types';

const MOCK_AGREEMENTS: LegalAgreement[] = [
  { id: 'AGR-X99', vendorId: 'VEN-421', type: 'MSA', status: 'ACTIVE', blockchainHash: '0x8f2c...41e9', value: 12000000, signedDate: '2023-11-12' },
  { id: 'AGR-Y12', vendorId: 'VEN-882', type: 'SLA', status: 'ACTIVE', blockchainHash: '0x11a0...99bb', value: 450000, signedDate: '2024-01-05' },
  { id: 'AGR-Z04', vendorId: 'VEN-102', type: 'SUBCONTRACT', status: 'DRAFT', blockchainHash: 'PENDING', value: 850000, signedDate: '2024-05-18' },
];

const MOCK_SMART_CONTRACTS: SmartContract[] = [
  { id: 'SC-8821', agreementId: 'AGR-Y12', logic: 'IF uptime < 99.5% THEN penalty = 0.5% * monthly_fee', status: 'DEPLOYED', lastExecution: '2024-05-01' },
  { id: 'SC-9012', agreementId: 'AGR-X99', logic: 'IF output > 450 bbl/s THEN incentive = 2% * quarterly_dividend', status: 'TRIGGERED', lastExecution: '2024-05-20' },
];

const MOCK_DISPUTES: Dispute[] = [
  { id: 'DIS-001', agreementId: 'AGR-X99', description: 'OML-12 Well Head delivery lag beyond MSA grace period.', status: 'IN_ARBITRATION', probability: 0.64 },
];

export const LegalManagement: React.FC = () => {
  const [selectedAgreement, setSelectedAgreement] = useState<string | null>(MOCK_AGREEMENTS[0].id);

  return (
    <div className="grid grid-cols-12 gap-4 h-full animate-in fade-in duration-500">
      {/* Blockchain Integrity Bar */}
      <div className="col-span-12 bg-white border-2 border-black p-3 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center justify-between">
        <div className="flex items-center gap-4">
          <span className="text-[10px] font-black uppercase tracking-widest">KEMET_BLOCKCHAIN_ANCHOR // STATUS</span>
          <div className="flex gap-1">
            {[...Array(12)].map((_, i) => (
              <div key={i} className="w-4 h-4 border border-black bg-black flex items-center justify-center">
                <div className="w-1 h-1 bg-white"></div>
              </div>
            ))}
          </div>
        </div>
        <div className="mono text-[10px] font-bold">HASH_CHAIN_INTEGRITY: 100%_VALIDATED</div>
      </div>

      {/* Agreements Registry */}
      <div className="col-span-12 lg:col-span-7 bg-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex flex-col">
        <div className="p-4 border-b-2 border-black bg-black text-white flex justify-between items-center">
          <span className="text-xs font-bold tracking-[0.2em] uppercase">Formal Agreement Ledger</span>
          <button className="text-[9px] border border-white px-2 py-1 font-bold hover:bg-white hover:text-black transition-all">
            INITIATE_NEW_DEAL
          </button>
        </div>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-black text-[10px] uppercase font-black tracking-widest">
              <th className="p-3 border-r border-black">AGR_ID</th>
              <th className="p-3 border-r border-black">Type // Status</th>
              <th className="p-3 border-r border-black">Value</th>
              <th className="p-3 border-r border-black">Blockchain_Anchor</th>
              <th className="p-3">Signed</th>
            </tr>
          </thead>
          <tbody className="mono text-[11px]">
            {MOCK_AGREEMENTS.map((agr) => (
              <tr 
                key={agr.id} 
                className={`border-b border-black cursor-pointer transition-colors ${selectedAgreement === agr.id ? 'bg-gray-100' : 'hover:bg-gray-50'}`}
                onClick={() => setSelectedAgreement(agr.id)}
              >
                <td className="p-3 border-r border-black font-bold">{agr.id}</td>
                <td className="p-3 border-r border-black">
                   <div className="font-bold">{agr.type}</div>
                   <div className={`text-[8px] font-bold uppercase ${agr.status === 'TERMINATED' ? 'text-red-600' : 'text-black'}`}>{agr.status}</div>
                </td>
                <td className="p-3 border-r border-black font-bold">${(agr.value / 1000000).toFixed(1)}M</td>
                <td className="p-3 border-r border-black opacity-60 text-[9px] truncate max-w-[120px]">{agr.blockchainHash}</td>
                <td className="p-3">{agr.signedDate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Smart Contract Terminal */}
      <div className="col-span-12 lg:col-span-5 flex flex-col gap-4">
        <div className="bg-black text-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex-1 overflow-hidden flex flex-col">
          <div className="flex justify-between items-center mb-4 border-b border-white/20 pb-2">
            <span className="text-[10px] font-bold tracking-widest uppercase">Smart Agreement Core // Logic Exec</span>
            <span className="text-[8px] bg-white text-black px-1 font-bold">ORACLE_CONNECTED</span>
          </div>
          <div className="flex-1 mono text-[10px] space-y-4 opacity-80 overflow-y-auto leading-tight">
            {MOCK_SMART_CONTRACTS.filter(sc => sc.agreementId === selectedAgreement).map(sc => (
              <div key={sc.id} className="border border-white/20 p-3">
                <div className="flex justify-between mb-2">
                  <span className="font-black underline">{sc.id} // {sc.status}</span>
                  <span className="text-[8px]">LAST: {sc.lastExecution}</span>
                </div>
                <div className="bg-white/5 p-2 font-light italic">
                  {sc.logic}
                </div>
                <div className="mt-2 text-[9px] text-green-400">
                  > AUTOMATIC_RECONCILIATION_ACTIVE <br/>
                  > SETTLEMENT_TRIGGERED via FINANCE_ERP
                </div>
              </div>
            ))}
            {MOCK_SMART_CONTRACTS.filter(sc => sc.agreementId === selectedAgreement).length === 0 && (
              <div className="text-center opacity-40 py-8">NO_SMART_LOGIC_DEPLOYED_FOR_SELECTED_AGR</div>
            )}
          </div>
          <button className="w-full mt-4 py-3 border-2 border-white text-[11px] font-black uppercase hover:bg-white hover:text-black transition-all shadow-[2px_2px_0px_0px_rgba(255,255,255,1)]">
            DEPLOY_SMART_CLAUSE
          </button>
        </div>
      </div>

      {/* Disputes & Incentive Optimization */}
      <div className="col-span-12 lg:col-span-7 bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
        <div className="flex justify-between items-center mb-4 border-b border-black pb-2">
          <span className="text-[10px] font-bold tracking-widest uppercase">Dispute Ledger & Predicted Resolutions</span>
          <span className="text-[10px] font-bold px-2 py-0.5 border border-black bg-black text-white">ARBITRATOR_v4.2</span>
        </div>
        <div className="space-y-4">
          {MOCK_DISPUTES.map(dis => (
            <div key={dis.id} className="border border-black p-4 flex flex-col md:flex-row gap-6">
              <div className="flex-1">
                <div className="flex justify-between items-center mb-2">
                   <span className="text-xs font-black">{dis.id}</span>
                   <span className="text-[9px] px-1 bg-black text-white font-bold">{dis.status}</span>
                </div>
                <p className="text-[11px] leading-tight opacity-80">{dis.description}</p>
                <div className="mt-4 flex items-center gap-2">
                  <span className="text-[10px] font-bold opacity-60">AGR_REF:</span>
                  <span className="text-[10px] font-black underline">{dis.agreementId}</span>
                </div>
              </div>
              <div className="w-full md:w-32 flex flex-col items-center justify-center border-l-0 md:border-l border-black pl-0 md:pl-6">
                 <div className="text-[10px] font-black mb-1">PROBABILITY</div>
                 <div className="text-2xl font-black mono">{(dis.probability * 100).toFixed(0)}%</div>
                 <div className="text-[8px] opacity-60 text-center leading-tight mt-1 uppercase tracking-tighter">Likelihood of Favorable Settlement</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Legal Insights Terminal */}
      <div className="col-span-12 lg:col-span-5 flex flex-col gap-4">
        <div className="bg-black text-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex-1 overflow-hidden">
          <div className="flex justify-between items-center mb-4 border-b border-white/20 pb-2">
            <span className="text-[10px] font-bold tracking-widest uppercase">Foundry AI // Legal Analytics</span>
            <span className="text-[8px] bg-white text-black px-1 font-bold">NLP_PARSING</span>
          </div>
          <div className="mono text-[9px] leading-relaxed opacity-80 space-y-2">
            <div>> ANALYZING DISPUTE DIS-001 (LOGISTIC_REGRESSION)</div>
            <div>> HISTORICAL_PRECEDENTS: 4,102 CASES</div>
            <div>> RESULT: SETTLEMENT_LIKELY_OUT_OF_COURT</div>
            <div className="text-yellow-400 font-bold">> ADVISORY: ADJUST INCENTIVE_MATRIX FOR AGR-X99</div>
            <div className="border border-white/20 p-2 text-[8px] leading-tight">
              GAME_THEORETIC_MODEL: <br/>
              Max U(Incentive) Subject To Budget <= $10k <br/>
              Optimizing performance bonus to reduce dispute risk by 12%.
            </div>
            <div className="animate-pulse">_WAITING_FOR_LEGAL_COUNSEL_SIGN_OFF...</div>
          </div>
        </div>
      </div>
    </div>
  );
};
