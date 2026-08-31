import React from 'react';
import { Loader2, Check } from 'lucide-react';

interface ExportProgressBarProps {
  isExporting: boolean;
  exportProgress: number;
  successMessage: string;
}

export const ExportProgressBar: React.FC<ExportProgressBarProps> = ({
  isExporting,
  exportProgress,
  successMessage,
}) => {
  if (isExporting) {
    return (
      <div className="p-3.5 rounded bg-[#121214] border border-blue-500/50 flex items-center gap-3">
        <Loader2 className="w-4 h-4 text-blue-400 animate-spin shrink-0" />
        <div className="flex-1 text-xs">
          <p className="font-medium text-blue-300">
            {successMessage || 'Memproses dokumen...'}
          </p>
          {exportProgress > 0 && (
            <div className="w-full bg-[#2A2A2E] rounded-full h-1 mt-1.5">
              <div
                className="bg-blue-500 h-1 rounded-full transition-all duration-200"
                style={{ width: `${exportProgress}%` }}
              />
            </div>
          )}
        </div>
      </div>
    );
  }

  if (successMessage) {
    return (
      <div className="p-3 rounded bg-[#121214] border border-emerald-500/50 text-xs text-emerald-300 flex items-center gap-2">
        <Check className="w-4 h-4 text-emerald-400 shrink-0" />
        <span>{successMessage}</span>
      </div>
    );
  }

  return null;
};
