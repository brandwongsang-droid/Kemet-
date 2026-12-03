
import React, { useState, useEffect } from 'react';
import { securityFabric } from '../services/securityFabric';

interface CipherCellProps {
  value: string | number;
  className?: string;
  isSensitive?: boolean;
}

export const CipherCell: React.FC<CipherCellProps> = ({ value, className = "", isSensitive = true }) => {
  const [isDeciphered, setIsDeciphered] = useState(!isSensitive);
  const [displayValue, setDisplayValue] = useState("");

  useEffect(() => {
    if (isDeciphered) {
      setDisplayValue(String(value));
    } else {
      setDisplayValue(securityFabric.cipher(value));
    }
  }, [value, isDeciphered]);

  return (
    <div 
      onMouseEnter={() => isSensitive && setIsDeciphered(true)}
      onMouseLeave={() => isSensitive && setIsDeciphered(false)}
      className={`mono transition-all duration-300 cursor-help ${className} ${!isDeciphered ? 'opacity-40 font-normal italic' : 'font-bold'}`}
      title={!isDeciphered ? "KEYLESS_ENCRYPTED // HOVER_TO_DECIPHER" : "ZKP_VERIFIED_DATA"}
    >
      {!isDeciphered && (
        <span className="mr-1 text-[8px] border border-black/20 px-1 rounded-sm bg-gray-50">LOCKED</span>
      )}
      {displayValue}
    </div>
  );
};
