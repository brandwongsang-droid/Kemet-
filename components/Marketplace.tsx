
import React from 'react';
import { CloudModule } from '../types';

const MOCK_MODULES: CloudModule[] = [
  { id: 'M-001', name: 'ZAGROS_TAX_ENGINE', version: '2.1.0', developer: 'KEMET_CORE', category: 'COMPLIANCE', priceModel: 'SUBSCRIPTION' },
  { id: 'M-002', name: 'FLOW_FORECAST_AI', version: '4.4.2', developer: 'FOUNDRY_ALGO', category: 'ANALYTICS', priceModel: 'PER_BARREL' },
  { id: 'M-003', name: 'OPC_UA_CONNECTOR', version: '1.0.5', developer: 'EDGE_NET', category: 'AUTOMATION', priceModel: 'OPEN_SOURCE' },
  { id: 'M-004', name: 'CARBON_CREDIT_MINT', version: '0.9.1', developer: 'ESG_LABS', category: 'LOGIC', priceModel: 'SUBSCRIPTION' },
];

export const Marketplace: React.FC = () => {
  return (
    <div className="grid grid-cols-12 gap-4 h-full animate-in fade-in duration-500 pb-20">
      <div className="col-span-12 bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex justify-between items-center">
        <div>
          <h2 className="text-xl font-black uppercase tracking-widest">Foundry Marketplace // Composable PaaS</h2>
          <p className="text-[10px] font-bold opacity-50 uppercase tracking-widest">Extend your Industrial Logic via Multi-Tenant Modules</p>
        </div>
        <div className="flex gap-2">
           <input type="text" placeholder="SEARCH_MODULES..." className="border border-black px-3 py-1 text-[10px] uppercase font-bold focus:outline-none" />
           <button className="bg-black text-white px-4 py-1 text-[10px] font-black uppercase">UPLOAD_SDK</button>
        </div>
      </div>

      {MOCK_MODULES.map(module => (
        <div key={module.id} className="col-span-12 md:col-span-4 lg:col-span-3 bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex flex-col group hover:-translate-y-1 transition-all">
          <div className="flex justify-between items-start mb-4">
            <span className="text-[8px] font-black bg-black text-white px-1">{module.category}</span>
            <span className="text-[8px] mono opacity-40">v{module.version}</span>
          </div>
          <h3 className="text-lg font-black uppercase tracking-tight group-hover:underline cursor-pointer">{module.name}</h3>
          <p className="text-[10px] font-bold opacity-60 mb-6 uppercase">Dev: {module.developer}</p>
          <div className="mt-auto pt-4 border-t border-black/10 flex justify-between items-center">
             <span className="text-[9px] font-black mono">{module.priceModel}</span>
             <button className="text-[9px] font-black border border-black px-3 py-1 hover:bg-black hover:text-white transition-all">INSTANTIATE</button>
          </div>
        </div>
      ))}

      <div className="col-span-12 bg-black text-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
         <span className="text-[10px] font-bold tracking-widest uppercase mb-4 block">System Blueprint Compiler</span>
         <div className="mono text-[9px] opacity-70 leading-relaxed">
            > BUILDING BLUEPRINT: BASRA_SITE_OPTIMIZER <br/>
            > RESOLVING_DEPENDENCIES: M-001, M-002, M-004 <br/>
            > CONFLICT_DETECTED: M-002 requires API_V4, Sandbox has API_V3. <br/>
            <div className="text-white font-black">> ACTION: AUTO-UPGRADING SANDBOX ENVIRONMENT.</div>
         </div>
      </div>
    </div>
  );
};
