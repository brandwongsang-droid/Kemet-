
import React from 'react';
import { SensorNode, APIGatewayStatus } from '../types';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

const MOCK_SENSORS: SensorNode[] = [
  { id: 'SN-001', assetId: 'KM-001', type: 'FLOW', protocol: 'MQTT', lastValue: 450.2, status: 'ONLINE' },
  { id: 'SN-002', assetId: 'KM-002', type: 'PRESSURE', protocol: 'MQTT', lastValue: 124.5, status: 'ONLINE' },
  { id: 'SN-003', assetId: 'KM-003', type: 'EMISSION', protocol: 'GRPC', lastValue: 0.12, status: 'ONLINE' },
  { id: 'SN-004', assetId: 'KM-004', type: 'TEMP', protocol: 'AMQP', lastValue: 38.4, status: 'OFFLINE' },
];

const API_STATUS: APIGatewayStatus[] = [
  { endpoint: '/hr/employees', latency: 42, requestCount: 1420, errorRate: 0.01 },
  { endpoint: '/finance/ledger', latency: 120, requestCount: 8402, errorRate: 0.05 },
  { endpoint: '/regulatory/submit', latency: 240, requestCount: 120, errorRate: 0.0 },
];

const MQTT_STREAM = [
  { time: '12:00', load: 450 }, { time: '12:01', load: 452 }, { time: '12:02', load: 448 },
  { time: '12:03', load: 455 }, { time: '12:04', load: 460 }, { time: '12:05', load: 450 },
];

export const IntegrationHub: React.FC = () => {
  return (
    <div className="grid grid-cols-12 gap-4 h-full animate-in fade-in duration-500 pb-20">
      {/* Network Status Grid */}
      <div className="col-span-12 grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'MQTT_NODES', value: '1,402', status: 'ACTIVE' },
          { label: 'API_THROUGHPUT', value: '12.4 GB/H', status: 'STABLE' },
          { label: 'INGESTION_LATENCY', value: '12ms', status: 'OPTIMAL' },
          { label: 'SECURITY_CRYPTO', value: 'AES-256', status: 'LOCKED' },
        ].map((kpi, idx) => (
          <div key={idx} className="bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <span className="text-[10px] font-bold tracking-widest uppercase opacity-60 block mb-2">{kpi.label}</span>
            <div className="flex items-baseline justify-between">
              <span className="text-xl font-black mono">{kpi.value}</span>
              <span className="text-[8px] font-bold px-1 py-0.5 border border-black bg-black text-white">{kpi.status}</span>
            </div>
          </div>
        ))}
      </div>

      {/* MQTT Real-time Stream */}
      <div className="col-span-12 lg:col-span-8 bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] h-80">
        <div className="flex justify-between items-center mb-6 border-b border-black pb-2">
          <span className="text-[10px] font-bold tracking-widest uppercase">MQTT Live Ingestion Stream // Asset_Cluster_A</span>
          <div className="flex gap-4">
            <span className="text-[10px] font-black mono text-green-600 animate-pulse">SUBSCRIBED: kemet/sensors/#</span>
          </div>
        </div>
        <ResponsiveContainer width="100%" height="80%">
          <AreaChart data={MQTT_STREAM}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
            <XAxis dataKey="time" tick={{fontSize: 9, fontFamily: 'Space Mono'}} stroke="#000" />
            <YAxis tick={{fontSize: 9, fontFamily: 'Space Mono'}} stroke="#000" />
            <Tooltip contentStyle={{backgroundColor: '#fff', border: '2px solid #000', borderRadius: 0, fontSize: '10px'}} />
            <Area type="stepAfter" dataKey="load" stroke="#000" fill="#000" fillOpacity={0.1} strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Integration Terminal */}
      <div className="col-span-12 lg:col-span-4 flex flex-col gap-4">
        <div className="bg-black text-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex-1 overflow-hidden flex flex-col">
          <div className="flex justify-between items-center mb-4 border-b border-white/20 pb-2">
            <span className="text-[10px] font-bold tracking-widest uppercase">Gateway Auditor // Integration Hub</span>
            <span className="text-[8px] bg-white text-black px-1 font-bold">FERNET_ACTIVE</span>
          </div>
          <div className="flex-1 mono text-[9px] space-y-2 overflow-y-auto opacity-80 leading-tight">
            <div>> POLLING MQTT BROKER: mqtt.kemet.internal...</div>
            <div className="text-green-400">> CONNECTION_ESTABLISHED</div>
            <div>> INGESTING BATCH: 42 SENSORS</div>
            <div>> ENCRYPTING REGULATORY_SUBMIT: AGR-X99</div>
            <div className="text-yellow-400 font-bold">> ALERT: HIGH_LATENCY ON /finance/ledger</div>
            <div className="animate-pulse">> BROADCASTING_HEARTBEAT...</div>
          </div>
          <button className="w-full mt-4 py-3 border-2 border-white text-[11px] font-black uppercase hover:bg-white hover:text-black transition-all shadow-[2px_2px_0px_0px_rgba(255,255,255,1)]">
            RE-KEY_GATEWAY_AUTH
          </button>
        </div>
      </div>

      {/* API Gateway Ledger */}
      <div className="col-span-12 bg-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
        <div className="p-4 border-b-2 border-black bg-black text-white flex justify-between items-center">
          <span className="text-xs font-bold tracking-[0.2em] uppercase">API Connector Performance Ledger</span>
        </div>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-black text-[10px] uppercase font-black tracking-widest">
              <th className="p-3 border-r border-black">Endpoint_Path</th>
              <th className="p-3 border-r border-black">Mean_Latency</th>
              <th className="p-3 border-r border-black">Total_Requests</th>
              <th className="p-3 border-r border-black">Error_Rate</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>
          <tbody className="mono text-[11px]">
            {API_STATUS.map((api, idx) => (
              <tr key={idx} className="border-b border-black hover:bg-gray-50">
                <td className="p-3 border-r border-black font-bold uppercase">{api.endpoint}</td>
                <td className="p-3 border-r border-black font-bold">{api.latency}ms</td>
                <td className="p-3 border-r border-black">{api.requestCount.toLocaleString()}</td>
                <td className="p-3 border-r border-black">{(api.errorRate * 100).toFixed(2)}%</td>
                <td className="p-3 uppercase font-black">
                  <span className={`px-1 ${api.errorRate > 0.02 ? 'bg-black text-white' : 'border border-black'}`}>
                    {api.errorRate > 0.02 ? 'ATTENTION' : 'NOMINAL'}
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
