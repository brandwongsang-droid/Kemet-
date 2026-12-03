
import React, { useRef, useEffect, memo } from 'react';
import { TelemetryEvent } from '../types';
import { securityFabric } from '../services/securityFabric';

interface TerminalProps {
  telemetry: TelemetryEvent[];
}

export const Terminal: React.FC<TerminalProps> = memo(({ telemetry }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current && telemetry.length < 100) {
      scrollRef.current.scrollTop = 0;
    }
  }, [telemetry]);

  return (
    <div className="bg-black text-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex flex-col h-[400px]">
      <div className="bg-white text-black p-2 flex justify-between items-center border-b border-black">
        <span className="text-[10px] font-bold tracking-widest uppercase flex items-center gap-2">
          <span className="w-2 h-2 bg-black rounded-full animate-ping"></span>
          Keyless Stream // CIPHERED_TELEMETRY
        </span>
        <span className="text-[9px] mono font-black">ENTROPY: {securityFabric.getEntropyState()}</span>
      </div>
      
      <div 
        ref={scrollRef}
        className="flex-1 p-4 mono text-[10px] overflow-y-auto space-y-1 selection:bg-white selection:text-black scroll-smooth"
      >
        {telemetry.map((event) => (
          <div key={event.id} className={`flex flex-col leading-tight mb-2 p-1 ${event.type === 'ALERT' ? 'bg-white/10' : ''}`}>
            <div className="flex gap-3 opacity-60">
              <span className="shrink-0 text-[8px]">[{event.timestamp}]</span>
              <span className={`shrink-0 uppercase font-black text-[8px] ${event.type === 'ALERT' ? 'text-red-500' : 'text-gray-400'}`}>
                {event.source}
              </span>
              <span className="text-[8px] mono font-bold text-green-500">PAYLOAD: {securityFabric.cipher(event.message)}</span>
            </div>
            <div className={`pl-4 flex-1 border-l border-white/10 ml-1 py-1 ${event.type === 'ALERT' ? 'text-white font-bold' : 'opacity-80'}`}>
              {event.type === 'ALERT' && '!! '}
              {event.message}
            </div>
          </div>
        ))}
      </div>

      <div className="p-2 border-t border-white/10 bg-black/50 backdrop-blur flex items-center gap-2">
        <span className="text-white opacity-50 text-[10px] font-bold">$</span>
        <input 
          type="text" 
          disabled
          placeholder="CONSTRUCTING_TRUTH_ANCHOR..."
          className="bg-transparent text-[10px] w-full focus:outline-none uppercase tracking-widest text-white/80"
        />
      </div>
    </div>
  );
});
