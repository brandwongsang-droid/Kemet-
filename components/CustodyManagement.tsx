
import React, { useState } from 'react';
import { CustodyEvent, Reconciliation } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';
import { attributeVariance } from '../services/logisticsService';

const MOCK_EVENTS: CustodyEvent[] = [
  { id: 'EV-001', scheduleId: 'SCH-882', type: 'LOAD', volume: 1000, timestamp: '10:00', qualityMetrics: { api: 35 } },
  { id: 'EV-002', scheduleId: 'SCH-882', type: 'UNLOAD', volume: 950, timestamp: '14:00', qualityMetrics: { api: 35 } },
];

const MOCK_REC: Reconciliation = {
  id: 'REC-901',
  expected: 1000,
  actual: 950,
  variance: 50,
  isAnomalous: true,
  attribution: { 'EVAPORATION': 10, 'METER_ERROR': 5, 'THEFT': 35 }
};

export const CustodyManagement: React.FC = () => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState<any>(null);

  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    try {
      const result = await attributeVariance(MOCK_REC.expected, MOCK_REC.actual, "Transport via Truck KM-901 through Zone 4.");
      setAiAnalysis(result);
    } catch (e) {
      console.error(e);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const attributionData = Object.entries(MOCK_REC.attribution).map(([key, value]) => ({ name: key, value }));

  return (
    <div className="grid grid-cols-12 gap-4 h-full animate-in fade-in duration-500">
      {/* Reconciliation KPI */}
      <div className="col-span-12 grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { label: 'EXPECTED_VOLUME', value: `${MOCK_REC.expected} BBL`, status: 'STABLE' },
          { label: 'ACTUAL_RECEIVED', value: `${MOCK_REC.actual} BBL`, status: 'LOSS_DETECTED' },
          { label: 'VARIANCE_DELTA', value: `-${MOCK_REC.variance} BBL`, status: 'CRITICAL' },
        ].map((kpi, idx) => (
          <div key={idx} className="bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <span className="text-[10px] font-bold tracking-widest uppercase opacity-60 block mb-2">{kpi.label}</span>
            <div className="flex items-baseline justify-between">
              <span className="text-xl font-black mono">{kpi.value}</span>
              <span className={`text-[8px] font-bold px-1 py-0.5 border border-black ${kpi.status === 'CRITICAL' ? 'bg-black text-white' : ''}`}>
                {kpi.status}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Variance Attribution Chart */}
      <div className="col-span-12 lg:col-span-7 bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] h-80">
        <div className="flex justify-between items-center mb-6 border-b border-black pb-2">
          <span className="text-[10px] font-bold tracking-widest uppercase">Variance Attribution Analysis // BBL LOSS</span>
          <span className="text-[10px] mono font-bold">REC_REF: {MOCK_REC.id}</span>
        </div>
        <ResponsiveContainer width="100%" height="80%">
          <BarChart data={attributionData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
            <XAxis dataKey="name" tick={{ fontSize: 9, fontFamily: 'Space Mono' }} stroke="#000" />
            <YAxis tick={{ fontSize: 9, fontFamily: 'Space Mono' }} stroke="#000" />
            <Tooltip contentStyle={{ backgroundColor: '#fff', border: '2px solid #000', borderRadius: 0, fontSize: '10px' }} />
            <Bar dataKey="value" fill="#000">
              {attributionData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.name === 'THEFT' ? '#000' : '#888'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* AI Forensic Terminal */}
      <div className="col-span-12 lg:col-span-5 flex flex-col gap-4">
        <div className="bg-black text-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex-1 overflow-hidden flex flex-col">
          <div className="flex justify-between items-center mb-4 border-b border-white/20 pb-2">
            <span className="text-[10px] font-bold tracking-widest uppercase">Forensic Analyzer // AI-Attribution</span>
            <span className="text-[8px] bg-white text-black px-1 font-bold">ISOLATION_FOREST_V2</span>
          </div>
          <div className="flex-1 mono text-[9px] space-y-4 overflow-y-auto opacity-80 leading-tight">
            <div>> AUDITING CUSTODY_CHAIN SCH-882...</div>
            <div>> DETECTING VOLUMETRIC_ANOMALIES...</div>
            <div>> CROSS_REF: METER_TOLERANCE (+/- 0.05%)</div>
            {isAnalyzing ? (
              <div className="animate-pulse">> RUNNING_STATISTICAL_INFERENCE...</div>
            ) : aiAnalysis ? (
              <div className="space-y-2">
                <div className={aiAnalysis.isTheftLikely ? "text-red-500 font-bold" : "text-green-400"}>
                  > THEFT_PROBABILITY: {aiAnalysis.isTheftLikely ? 'HIGH (84%)' : 'LOW'}
                </div>
                <div className="border border-white/20 p-2 text-[8px]">
                   RECOMMENDATION: <br/>
                   {aiAnalysis.recommendation}
                </div>
              </div>
            ) : (
              <div className="opacity-40">> WAITING_FOR_FORENSIC_TRIGGER</div>
            )}
          </div>
          <button 
            onClick={handleAnalyze}
            disabled={isAnalyzing}
            className="w-full mt-4 py-3 border-2 border-white text-[11px] font-black uppercase hover:bg-white hover:text-black transition-all"
          >
            {isAnalyzing ? 'ANALYZING...' : 'EXECUTE_THEFT_SCAN'}
          </button>
        </div>
      </div>

      {/* Custody Transfer Ledger */}
      <div className="col-span-12 bg-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
        <div className="p-4 border-b-2 border-black bg-black text-white flex justify-between items-center">
          <span className="text-xs font-bold tracking-[0.2em] uppercase">Custody Transfer Ledger // Chain of Truth</span>
          <div className="mono text-[9px] font-bold uppercase opacity-60">
             BLOCKCHAIN_ANCHORED: {MOCK_EVENTS.length} EVENTS
          </div>
        </div>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-black text-[10px] uppercase font-black tracking-widest">
              <th className="p-3 border-r border-black">Event_ID</th>
              <th className="p-3 border-r border-black">Schedule_Ref</th>
              <th className="p-3 border-r border-black">Action</th>
              <th className="p-3 border-r border-black">Volume (BBL)</th>
              <th className="p-3 border-r border-black">Quality_API</th>
              <th className="p-3">Timestamp_UTC</th>
            </tr>
          </thead>
          <tbody className="mono text-[11px]">
            {MOCK_EVENTS.map((ev) => (
              <tr key={ev.id} className="border-b border-black hover:bg-gray-50">
                <td className="p-3 border-r border-black font-bold">{ev.id}</td>
                <td className="p-3 border-r border-black">{ev.scheduleId}</td>
                <td className="p-3 border-r border-black font-black uppercase">
                  <span className={`px-1 ${ev.type === 'LOAD' ? 'bg-black text-white' : 'border border-black'}`}>
                    {ev.type}
                  </span>
                </td>
                <td className="p-3 border-r border-black font-bold">{ev.volume.toLocaleString()}</td>
                <td className="p-3 border-r border-black">{ev.qualityMetrics.api}</td>
                <td className="p-3">{ev.timestamp}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
