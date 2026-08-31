import React from 'react';
import { Clock, FileText, Hash, Heading, ZoomIn, ZoomOut } from 'lucide-react';
import { DocumentStats, ReaderSettings } from '../types';

interface StatsBarProps {
  stats: DocumentStats;
  settings: ReaderSettings;
  onUpdateSettings: (newSettings: Partial<ReaderSettings>) => void;
}

export const StatsBar: React.FC<StatsBarProps> = ({
  stats,
  settings,
  onUpdateSettings,
}) => {
  const increaseFontSize = () => {
    onUpdateSettings({ fontSize: Math.min(settings.fontSize + 1, 24) });
  };

  const decreaseFontSize = () => {
    onUpdateSettings({ fontSize: Math.max(settings.fontSize - 1, 13) });
  };

  return (
    <footer className="h-8 bg-[#161618] border-t border-[#2A2A2E] flex items-center justify-between px-4 sm:px-6 shrink-0 text-[10px] text-gray-500 uppercase tracking-tighter no-print select-none">
      {/* Stats Left */}
      <div className="flex items-center gap-4 overflow-x-auto">
        <div>
          Status: <span className="text-emerald-400 font-medium lowercase">tersimpan lokal</span>
        </div>

        <div className="flex items-center gap-1">
          <span>Kata:</span>
          <span className="text-gray-300 font-mono font-medium">{stats.words.toLocaleString('id-ID')}</span>
        </div>

        <div className="hidden sm:flex items-center gap-1">
          <span>Karakter:</span>
          <span className="text-gray-300 font-mono font-medium">{stats.characters.toLocaleString('id-ID')}</span>
        </div>

        <div className="hidden md:flex items-center gap-1">
          <span>Estimasi:</span>
          <span className="text-gray-300 font-mono font-medium">~{stats.readingTimeMinutes} mnt</span>
        </div>

        <div className="hidden lg:flex items-center gap-1">
          <span>Struktur:</span>
          <span className="text-gray-300 font-mono font-medium">{stats.headingsCount} bab</span>
        </div>
      </div>

      {/* Quick Font Sizer Right */}
      <div className="flex items-center gap-2">
        <span className="text-gray-500 hidden sm:inline">Ukuran Font:</span>
        <div className="flex items-center gap-1 bg-[#121214] px-1 py-0.5 rounded border border-[#2A2A2E]">
          <button
            type="button"
            onClick={decreaseFontSize}
            className="p-0.5 rounded hover:bg-[#2A2A2E] text-gray-400 hover:text-white transition-colors"
            title="Kecilkan Font"
          >
            <ZoomOut className="w-3 h-3" />
          </button>
          <span className="text-[10px] font-mono text-gray-300 min-w-[2rem] text-center font-semibold">
            {settings.fontSize}px
          </span>
          <button
            type="button"
            onClick={increaseFontSize}
            className="p-0.5 rounded hover:bg-[#2A2A2E] text-gray-400 hover:text-white transition-colors"
            title="Besarkan Font"
          >
            <ZoomIn className="w-3 h-3" />
          </button>
        </div>
      </div>
    </footer>
  );
};
