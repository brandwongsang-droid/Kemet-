
import React from 'react';
import { CustomDashboardConfig, CountryDAG, OperatorPlugin } from '../types';

const MOCK_DAGS: CountryDAG[] = [
  { id: 'DAG-US-01', country: 'USA', tasks: ['INGEST', 'VET', 'RECON', 'SUBMIT'], lastRun: '2024-05-20 12:00' },
  { id: 'DAG-KW-02', country: 'KUWAIT', tasks: ['INGEST', 'TAX_CALC', 'RECON', 'MINISTRY_REPORT'], lastRun: '2024-05-19 22:45' },
];

const MOCK_PLUGINS: OperatorPlugin[] = [
  { id: 'PLG-001', name: 'CARBON_FORECAST_V2', type: 'ANALYTIC', status: 'LOADED' },
  { id: 'PLG-002', name: 'MAP_CLUSTER_WIDGET', type: 'UI_WIDGET', status: 'LOADED' },
  { id: 'PLG-003', name: 'SAP_S4HANA_CONNECTOR', type: 'GATEWAY', status: 'PENDING' },
];

export const AppBuilder: React.FC = () => {
  return (
    <div className="grid grid-cols-12 gap-4 h-full animate-in fade-in duration-500 pb-20">
      {/* Low-Code Designer Header */}
      <div className="col-span-12">
        <div className="bg-white border-2 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center justify-between">
           <div className="flex items-center gap-8">
             <div className="w-16 h-16 border-4 border-black flex items-center justify-center bg-black text-white text-3xl font-black">
                LB
             </div>
             <div>
               <h2 className="text-2xl font-black uppercase tracking-widest">LogicBuilder // Low-Code Orchestrator</h2>
               <p className="text-[10px] font-bold opacity-50 uppercase tracking-[0.3em]">Extensible Hydrocarbon Operating System</p>
             </div>
           </div>
           <div className="flex gap-4">
              <button className="border-2 border-black px-6 py-2 text-[10px] font-black uppercase hover:bg-black hover:text-white transition-all">
                NEW_WORKSPACE
              </button>
              <button className="bg-black text-white px-6 py-2 text-[10px] font-black uppercase hover:bg-white hover:text-black border-2 border-black transition-all">
                DEPLOY_CHANGES
              </button>
           </div>
        </div>
      </div>

      {/* Workflow DAG Visualizer */}
      <div className="col-span-12 lg:col-span-8 bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex flex-col h-[500px]">
        <div className="flex justify-between items-center mb-6 border-b border-black pb-2">
          <span className="text-[10px] font-bold tracking-widest uppercase">Workflow DAG Designer // Country-Specific Logic</span>
          <div className="flex gap-2">
            <select className="bg-transparent border border-black px-2 py-1 text-[10px] font-bold uppercase focus:outline-none">
              <option>DAG-US-01 (ACTIVE)</option>
              <option>DAG-KW-02 (IDLE)</option>
            </select>
          </div>
        </div>
        
        <div className="flex-1 bg-gray-50 border-2 border-black border-dashed flex items-center justify-center p-8 relative">
           <div className="flex items-center gap-12">
             {MOCK_DAGS[0].tasks.map((task, idx) => (
               <React.Fragment key={idx}>
                 <div className="flex flex-col items-center">
                   <div className="w-24 h-24 border-4 border-black bg-white flex items-center justify-center text-center p-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 transition-all cursor-pointer group">
                      <span className="text-[9px] font-black group-hover:underline">{task}</span>
                   </div>
                   <span className="mt-2 text-[8px] mono opacity-40">STEP_{idx+1}</span>
                 </div>
                 {idx < MOCK_DAGS[0].tasks.length - 1 && (
                   <div className="w-12 h-0.5 bg-black relative">
                      <div className="absolute right-0 -top-1 w-2 h-2 border-t-2 border-r-2 border-black rotate-45"></div>
                   </div>
                 )}
               </React.Fragment>
             ))}
           </div>
           
           <div className="absolute top-4 right-4 bg-black text-white p-2 text-[8px] mono">
             AIRFLOW_COMPILER: OK <br/>
             LAST_SERIALIZATION: {MOCK_DAGS[0].lastRun}
           </div>
        </div>
      </div>

      {/* Plugin/Extension Registry */}
      <div className="col-span-12 lg:col-span-4 flex flex-col gap-4">
        <div className="bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex-1 overflow-hidden flex flex-col">
          <div className="flex justify-between items-center mb-4 border-b border-black pb-2">
            <span className="text-[10px] font-bold tracking-widest uppercase">Operator Extensions // Plugins</span>
            <span className="text-[8px] bg-black text-white px-1 font-bold">HOT_RELOAD</span>
          </div>
          <div className="flex-1 space-y-3 overflow-y-auto pr-2">
            {MOCK_PLUGINS.map(plugin => (
              <div key={plugin.id} className="border border-black p-3 hover:bg-gray-50 cursor-pointer group">
                <div className="flex justify-between items-center mb-2">
                   <span className="text-xs font-black uppercase group-hover:underline">{plugin.name}</span>
                   <span className={`text-[8px] px-1 font-bold ${plugin.status === 'LOADED' ? 'bg-black text-white' : 'border border-black'}`}>
                     {plugin.status}
                   </span>
                </div>
                <div className="flex justify-between text-[8px] mono opacity-60">
                   <span>TYPE: {plugin.type}</span>
                   <span>UID: {plugin.id}</span>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-4 py-3 border-2 border-black bg-black text-white text-[11px] font-black uppercase hover:bg-white hover:text-black transition-all">
            UPLOAD_EXTENSION_BUNDLE
          </button>
        </div>

        {/* Dynamic Code Output */}
        <div className="bg-black text-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] h-40 overflow-hidden flex flex-col">
           <span className="text-[10px] font-bold tracking-widest uppercase mb-2 opacity-60">Compiler Terminal</span>
           <div className="flex-1 mono text-[9px] opacity-80 overflow-y-auto leading-tight">
             <div>> GENERATING AIRFLOW DAG FOR US_REGION...</div>
             <div>> SERIALIZING WORKFLOW STEPS [4/4]</div>
             <div>> LINTING PLUGIN: CARBON_FORECAST_V2... [OK]</div>
             <div className="text-green-400 font-bold">> STATUS: ASYNC_DEPLOYMENT_READY</div>
             <div className="animate-pulse">> WAITING_FOR_SYNC_HANDSHAKE...</div>
           </div>
        </div>
      </div>
    </div>
  );
};
