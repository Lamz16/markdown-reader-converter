import React from 'react';
import {
  BookOpen,
  Columns2,
  Edit3,
  ListTree,
  Search,
  Sliders,
  Moon,
  Sun,
  Maximize2,
  Minimize2,
  FileDown,
  HelpCircle,
  FileText,
} from 'lucide-react';
import { ViewMode, ReaderSettings } from '../types';

interface HeaderProps {
  documentTitle: string;
  onUpdateTitle: (newTitle: string) => void;
  viewMode: ViewMode;
  onChangeViewMode: (mode: ViewMode) => void;
  settings: ReaderSettings;
  onUpdateSettings: (newSettings: Partial<ReaderSettings>) => void;
  onOpenSettingsModal: () => void;
  onOpenExportModal: () => void;
  onOpenSearch: () => void;
  onOpenShortcuts: () => void;
  isZenMode: boolean;
  onToggleZenMode: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  documentTitle,
  onUpdateTitle,
  viewMode,
  onChangeViewMode,
  settings,
  onUpdateSettings,
  onOpenSettingsModal,
  onOpenExportModal,
  onOpenSearch,
  onOpenShortcuts,
  isZenMode,
  onToggleZenMode,
}) => {
  const isDarkTheme = settings.theme === 'dark' || settings.theme === 'midnight';

  const toggleDarkMode = () => {
    onUpdateSettings({
      theme: isDarkTheme ? 'light' : 'dark',
    });
  };

  return (
    <header className="sticky top-0 z-40 bg-[#161618] dark:bg-[#161618] border-b border-[#2A2A2E] px-4 sm:px-6 h-14 flex items-center justify-between no-print select-none shrink-0">
      {/* Left: Brand & Document Title */}
      <div className="flex items-center gap-3 min-w-0 flex-1 mr-4">
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center font-bold text-white italic shadow-xs">
            M
          </div>
          <span className="hidden sm:inline font-semibold tracking-tight text-[#E0E0E0] text-sm">
            MARKDOWN<span className="text-blue-500">FLOW</span>
          </span>
        </div>

        <div className="h-4 w-px bg-[#2A2A2E] hidden sm:block" />

        {/* Editable Title */}
        <div className="flex items-center min-w-0 max-w-sm flex-1">
          <input
            type="text"
            value={documentTitle}
            onChange={(e) => onUpdateTitle(e.target.value)}
            placeholder="Judul Dokumen"
            className="w-full text-xs sm:text-sm font-medium text-[#E0E0E0] bg-transparent hover:bg-[#212124] focus:bg-[#212124] px-2.5 py-1 rounded transition-colors border border-transparent focus:border-[#3A3A40] outline-hidden truncate"
          />
        </div>
      </div>

      {/* Center: View Mode Switcher */}
      <div className="flex items-center bg-[#121214] p-0.5 rounded border border-[#2A2A2E] text-xs font-medium shrink-0">
        <button
          type="button"
          onClick={() => onChangeViewMode('reader')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded transition-all ${
            viewMode === 'reader'
              ? 'bg-[#2A2A2E] text-blue-400 font-semibold border border-[#3A3A40]'
              : 'text-gray-400 hover:text-[#E0E0E0] hover:bg-[#1C1C1F] border border-transparent'
          }`}
          title="Tampilan Pembaca Bersih"
        >
          <BookOpen className="w-3.5 h-3.5" />
          <span className="hidden md:inline">Baca</span>
        </button>

        <button
          type="button"
          onClick={() => onChangeViewMode('split')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded transition-all ${
            viewMode === 'split'
              ? 'bg-[#2A2A2E] text-blue-400 font-semibold border border-[#3A3A40]'
              : 'text-gray-400 hover:text-[#E0E0E0] hover:bg-[#1C1C1F] border border-transparent'
          }`}
          title="Tampilan Bersisian (Split View)"
        >
          <Columns2 className="w-3.5 h-3.5" />
          <span className="hidden md:inline">Split</span>
        </button>

        <button
          type="button"
          onClick={() => onChangeViewMode('editor')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded transition-all ${
            viewMode === 'editor'
              ? 'bg-[#2A2A2E] text-blue-400 font-semibold border border-[#3A3A40]'
              : 'text-gray-400 hover:text-[#E0E0E0] hover:bg-[#1C1C1F] border border-transparent'
          }`}
          title="Tampilan Editor Markdown"
        >
          <Edit3 className="w-3.5 h-3.5" />
          <span className="hidden md:inline">Edit</span>
        </button>
      </div>

      {/* Right: Tools & Export Action */}
      <div className="flex items-center gap-1 sm:gap-1.5 ml-3 shrink-0">
        {/* Table of Contents Toggle */}
        <button
          type="button"
          onClick={() => onUpdateSettings({ showTOC: !settings.showTOC })}
          className={`p-2 rounded transition-colors ${
            settings.showTOC
              ? 'bg-blue-950/60 text-blue-400 border border-blue-800/60'
              : 'hover:bg-[#2A2A2E] text-gray-400 hover:text-[#E0E0E0]'
          }`}
          title="Daftar Isi / Outline"
        >
          <ListTree className="w-4 h-4" />
        </button>

        {/* Search */}
        <button
          type="button"
          onClick={onOpenSearch}
          className="p-2 rounded hover:bg-[#2A2A2E] text-gray-400 hover:text-[#E0E0E0] transition-colors"
          title="Cari dalam Dokumen (Ctrl+F)"
        >
          <Search className="w-4 h-4" />
        </button>

        {/* Reader Typography & Layout Settings */}
        <button
          type="button"
          onClick={onOpenSettingsModal}
          className="p-2 rounded hover:bg-[#2A2A2E] text-gray-400 hover:text-[#E0E0E0] transition-colors"
          title="Pengaturan Tipografi & Tampilan"
        >
          <Sliders className="w-4 h-4" />
        </button>

        {/* Dark Mode Toggle */}
        <button
          type="button"
          onClick={toggleDarkMode}
          className="p-2 rounded hover:bg-[#2A2A2E] text-gray-400 hover:text-[#E0E0E0] transition-colors"
          title={isDarkTheme ? 'Ganti ke Mode Terang' : 'Ganti ke Mode Gelap'}
        >
          {isDarkTheme ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-gray-300" />}
        </button>

        {/* Zen Mode */}
        <button
          type="button"
          onClick={onToggleZenMode}
          className="p-2 rounded hover:bg-[#2A2A2E] text-gray-400 hover:text-[#E0E0E0] transition-colors hidden sm:block"
          title={isZenMode ? 'Keluar Zen Mode' : 'Zen Focus Mode (F11)'}
        >
          {isZenMode ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
        </button>

        {/* Shortcuts Help */}
        <button
          type="button"
          onClick={onOpenShortcuts}
          className="p-2 rounded hover:bg-[#2A2A2E] text-gray-400 hover:text-[#E0E0E0] transition-colors hidden lg:block"
          title="Pintasan Keyboard (?)"
        >
          <HelpCircle className="w-4 h-4" />
        </button>

        <div className="h-4 w-px bg-[#2A2A2E] mx-1" />

        {/* PRIMARY EXPORT BUTTON */}
        <button
          type="button"
          onClick={onOpenExportModal}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white font-medium text-xs shadow-xs transition-colors cursor-pointer"
        >
          <FileDown className="w-4 h-4" />
          <span>Ekspor DOCS / PDF</span>
        </button>
      </div>
    </header>
  );
};
