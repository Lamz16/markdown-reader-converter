import React from 'react';

interface LineNumbersProps {
  lineCount: number;
  scrollRef?: React.RefObject<HTMLDivElement | null>;
}

export const LineNumbers: React.FC<LineNumbersProps> = ({ lineCount, scrollRef }) => {
  return (
    <div
      ref={scrollRef}
      className="w-11 py-4 pr-2.5 select-none text-right font-mono text-[13px] text-gray-600 bg-[#0F0F10] border-r border-[#2A2A2E] shrink-0 overflow-hidden pointer-events-none"
      style={{ lineHeight: '1.625' }}
    >
      {Array.from({ length: Math.max(lineCount, 1) }).map((_, i) => (
        <div key={i} className="h-[21.125px] leading-[21.125px] text-[12px] opacity-70">
          {i + 1}
        </div>
      ))}
    </div>
  );
};
