
import React, { useState, useEffect } from 'react';
import { Asset, TelemetryEvent, FailurePrediction } from '../types';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, Radar } from 'recharts';
import { getFailurePrediction } from '../services/maintenanceService';
import { securityFabric } from '../services/securityFabric';

const MOCK_PREDICTIONS: FailurePrediction[] = [
  { 
    assetId: 'KM-001', 
    failureProbability: 0.12, 
    remainingUsefulLifeDays: 442, 
    predictedFailureMode: 'BEARING_FATIGUE', 
    recommendedAction: 'SCHEDULE LUBRICATION CYCLE AT T+48H', 
    confidenceScore: 0.94,
    criticalSensors: ['VIB_NODE_A', 'TEMP_CORE']
  },
  { 
    assetId: 'KM-002', 
    failureProbability: 0.84, 
    remainingUsefulLifeDays: 14, 
    predictedFailureMode: 'STRUCTURAL_DRIFT', 
    recommendedAction: 'IMMEDIATE SEAL REPLACEMENT IN SECTOR 4', 
    confidenceScore: 0.88,
    criticalSensors: ['STRESS_GAUGE_X', 'FLOW_PSI']
  },
  { 
    assetId: 'KM-003', 
    failureProbability: 0.04, 
    remainingUsefulLifeDays: 1200, 
    predictedFailureMode: 'NOMINAL', 
    recommendedAction: 'CONTINUE REGULAR MONITORING', 
    confidenceScore: 0.99,
    criticalSensors: ['EMISSION_MON']
  }
];

export const PredictiveMaintenance: React.FC<{ assets: Asset[], telemetry: TelemetryEvent[] }> = ({ assets, telemetry }) => {
  const [selectedAsset, setSelectedAsset] = useState<string>(assets[0].id);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [prediction, setPrediction] = useState<FailurePrediction | null>(MOCK_PREDICTIONS[0]);

  const activeAsset = assets.find(a => a.id === selectedAsset) || assets[0];

  const handlePredict = async () => {
    setIsAnalyzing(true);
    const result = await getFailurePrediction(activeAsset, telemetry.filter(t => t.source.includes(activeAsset.id.slice(-3))));
    if (result) {
      setPrediction({ ...result, assetId: activeAsset.id });
    }
    setIsAnalyzing(false);
  };

  const radarData = prediction ? [
    { subject: 'FATIGUE', A: prediction.failureProbability * 100, full: 100 },
    { subject: 'HEAT', A: 45, full: 100 },
    { subject: 'STRESS', A: 65, full: 100 },
    { subject: 'VIB', A: 30, full: 100 },
    { subject: 'DRIFT', A: 15, full: 100 },
  ] : [];

  return (
    <div className="grid grid-cols-12 gap-4 h-full animate-in fade-in duration-500 pb-20">
      {/* Header Summary */}
      <div className="col-span-12 bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex justify-between items-center">
        <div>
          <h2 className="text-xl font-black uppercase tracking-widest italic">Reliability_Software // Predictive Maintenance</h2>
          <p className="text-[10px] font-bold opacity-50 uppercase tracking-widest">Forecasting Structural Integrity & Failure Vectors</p>
        </div>
        <div className="flex gap-2">
          <select 
            value={selectedAsset}
            onChange={(e) => setSelectedAsset(e.target.value)}
            className="border-2 border-black px-4 py-1 text-[10px] font-black uppercase focus:outline-none"
          >
            {assets.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
          </select>
          <button 
            onClick={handlePredict}
            disabled={isAnalyzing}
            className="bg-black text-white px-6 py-1 text-[10px] font-black uppercase hover:bg-white hover:text-black border-2 border-black transition-all"
          >
            {isAnalyzing ? 'RUNNING_MODELS...' : 'EXECUTE_FAILURE_FORECAST'}
          </button>
        </div>
      </div>

      {/* Main Prediction Details */}
      <div className="col-span-12 lg:col-span-8 bg-white border-2 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex flex-col">
        <div className="flex justify-between items-center mb-6 border-b-2 border-black pb-2">
          <span className="text-[11px] font-black uppercase tracking-widest">Active Forecast // {activeAsset.name}</span>
          <span className={`text-[9px] font-black px-2 py-0.5 border-2 border-black ${(prediction?.failureProbability || 0) > 0.5 ? 'bg-red-500 text-white animate-pulse' : 'bg-green-500 text-black'}`}>
            RISK: {prediction ? (prediction.failureProbability * 100).toFixed(1) : '0.0'}%
          </span>
        </div>

        {prediction ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 flex-1">
            <div className="space-y-6">
              <div>
                <span className="text-[10px] font-bold opacity-40 uppercase block">Remaining Useful Life (RUL)</span>
                <div className="text-4xl font-black italic">{prediction.remainingUsefulLifeDays} DAYS</div>
                <div className="w-full h-2 bg-gray-100 border border-black/10 mt-2 overflow-hidden">
                  <div className="h-full bg-black" style={{ width: `${Math.min(100, (prediction.remainingUsefulLifeDays / 500) * 100)}%` }}></div>
                </div>
              </div>

              <div>
                <span className="text-[10px] font-bold opacity-40 uppercase block">Predicted Failure Mode</span>
                <div className="text-lg font-black border-l-4 border-black pl-3 bg-gray-50 py-1 uppercase">{prediction.predictedFailureMode}</div>
              </div>

              <div className="p-4 bg-black text-white border-2 border-black">
                <span className="text-[9px] font-black tracking-widest uppercase mb-1 block">Foundry_Proactive_Recommendation</span>
                <p className="text-xs font-bold leading-tight">{prediction.recommendedAction}</p>
              </div>
            </div>

            <div className="flex flex-col items-center justify-center border-l-2 border-black/5 pl-8">
              <span className="text-[10px] font-bold opacity-40 uppercase mb-4">Failure Vector Contribution</span>
              <div className="w-full h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                    <PolarGrid stroke="#eee" />
                    <PolarAngleAxis dataKey="subject" tick={{fontSize: 9, fontFamily: 'Space Mono'}} />
                    <Radar name="Risk" dataKey="A" stroke="#000" fill="#000" fillOpacity={0.2} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center border-2 border-black border-dashed opacity-40">
            <span className="text-sm font-black uppercase tracking-widest">Execute Forecast to View Results</span>
          </div>
        )}
      </div>

      {/* AI Reasoning Terminal */}
      <div className="col-span-12 lg:col-span-4 bg-black text-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] h-full flex flex-col">
        <div className="flex justify-between items-center mb-4 border-b border-white/20 pb-2">
          <span className="text-[10px] font-bold tracking-widest uppercase">Reliability AI // Logic Hub</span>
          <span className="text-[8px] bg-white text-black px-1 font-bold">ZKP_ANALYSIS</span>
        </div>
        <div className="flex-1 mono text-[9px] space-y-3 overflow-y-auto pr-2 opacity-80 leading-tight">
          <div>> FETCHING_TELEMETRY: {activeAsset.id}</div>
          <div>> ANALYZING HARMONIC DISTORTION: {prediction?.criticalSensors[0] || 'VIB_NODE_A'}</div>
          <div>> DETECTING THERMODYNAMIC ANOMALIES... [CONFIRMED]</div>
          {isAnalyzing ? (
            <div className="animate-pulse">> RUNNING_STOCHASTIC_SIMULATION_ITER_4402...</div>
          ) : prediction ? (
            <div className="space-y-2">
              <div className="text-green-400">> CONFIDENCE_INTERVAL: {(prediction.confidenceScore * 100).toFixed(1)}%</div>
              <div className="border border-white/20 p-2 bg-white/5">
                 CROSS_REF: BOM_TRACEABILITY <br/>
                 Part Ref: {activeAsset.id === 'KM-001' ? 'PDC_BIT_X8' : 'SEAL_V4'} <br/>
                 Install_Age: 142 Days <br/>
                 Logic: Exponential Decay Model
              </div>
              <div className="text-yellow-400">> ACTION: Triggering Maintenance Request via Ledger.</div>
            </div>
          ) : (
            <div className="opacity-40">> AWAITING_SENSOR_STREAM...</div>
          )}
          <div className="animate-pulse">_POLLING_TRUTH_ANCHOR...</div>
        </div>
      </div>

      {/* Fleet Health Ledger */}
      <div className="col-span-12 bg-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
        <div className="p-4 border-b-2 border-black bg-black text-white flex justify-between items-center">
          <span className="text-xs font-bold tracking-[0.2em] uppercase italic">Fleet Reliability Matrix // RUL Ledger</span>
        </div>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-black text-[10px] uppercase font-black tracking-widest">
              <th className="p-3 border-r border-black">Asset_ID</th>
              <th className="p-3 border-r border-black">Type</th>
              <th className="p-3 border-r border-black">Predicted_RUL</th>
              <th className="p-3 border-r border-black">Failure_Probability</th>
              <th className="p-3">Proactive_Status</th>
            </tr>
          </thead>
          <tbody className="mono text-[11px]">
            {MOCK_PREDICTIONS.map((pred) => (
              <tr key={pred.assetId} className="border-b border-black hover:bg-gray-50 transition-colors">
                <td className="p-3 border-r border-black font-black uppercase underline cursor-pointer">{pred.assetId}</td>
                <td className="p-3 border-r border-black uppercase text-[9px] font-bold">{assets.find(a => a.id === pred.assetId)?.type}</td>
                <td className="p-3 border-r border-black font-black">{pred.remainingUsefulLifeDays} DAYS</td>
                <td className="p-3 border-r border-black">
                   <div className="flex items-center gap-2">
                    <div className="flex-1 h-1.5 border border-black p-[1px]">
                      <div className={`h-full ${pred.failureProbability > 0.5 ? 'bg-red-500 animate-pulse' : 'bg-black'}`} style={{ width: `${pred.failureProbability * 100}%` }}></div>
                    </div>
                    {(pred.failureProbability * 100).toFixed(0)}%
                  </div>
                </td>
                <td className="p-3">
                   <span className={`px-2 py-0.5 border border-black font-bold text-[9px] ${pred.failureProbability > 0.5 ? 'bg-red-500 text-white' : 'bg-white'}`}>
                      {pred.failureProbability > 0.5 ? 'ACTION_REQUIRED' : 'MONITORING'}
                   </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
