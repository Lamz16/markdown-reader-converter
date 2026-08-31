import React from 'react';
import { X, Sliders, Type, Sun, Moon, Coffee, Sparkles } from 'lucide-react';
import { ReaderSettings, ReaderFontFamily, ReaderTheme, ContentWidth } from '../types';

interface ReaderSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: ReaderSettings;
  onUpdateSettings: (newSettings: Partial<ReaderSettings>) => void;
}

export const ReaderSettingsModal: React.FC<ReaderSettingsModalProps> = ({
  isOpen,
  onClose,
  settings,
  onUpdateSettings,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs no-print">
      <div
        className="w-full max-w-md bg-[#161618] rounded border border-[#2A2A2E] p-6 shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-4 border-b border-[#2A2A2E]">
          <div className="flex items-center gap-2 font-medium text-white text-sm">
            <Sliders className="w-4 h-4 text-blue-400" />
            <span>Pengaturan Tampilan & Pembaca</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded text-gray-400 hover:text-white hover:bg-[#2A2A2E] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="py-4 space-y-5 text-xs">
          {/* Theme Palette */}
          <div>
            <label className="block text-[11px] font-medium text-gray-400 uppercase tracking-wider mb-2">
              Tema Warna Pembaca
            </label>
            <div className="grid grid-cols-4 gap-2">
              {[
                { id: 'light', label: 'Terang', icon: <Sun className="w-4 h-4" />, bg: 'bg-white text-stone-900 border-stone-300' },
                { id: 'sepia', label: 'Sepia', icon: <Coffee className="w-4 h-4" />, bg: 'bg-[#fbf0d9] text-[#433422] border-amber-300' },
                { id: 'dark', label: 'Gelap', icon: <Moon className="w-4 h-4" />, bg: 'bg-[#161618] text-[#E0E0E0] border-[#2A2A2E]' },
                { id: 'midnight', label: 'Malam', icon: <Sparkles className="w-4 h-4" />, bg: 'bg-black text-[#E0E0E0] border-[#2A2A2E]' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => onUpdateSettings({ theme: t.id as ReaderTheme })}
                  className={`flex flex-col items-center justify-center p-2.5 rounded border transition-all gap-1 text-xs font-medium cursor-pointer ${t.bg} ${
                    settings.theme === t.id
                      ? 'border-blue-500 ring-2 ring-blue-500/30'
                      : 'opacity-70 hover:opacity-100'
                  }`}
                >
                  {t.icon}
                  <span>{t.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Font Family */}
          <div>
            <label className="block text-[11px] font-medium text-gray-400 uppercase tracking-wider mb-2">
              Jenis Huruf (Typography)
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'sans', label: 'Modern Sans', sample: 'Aa' },
                { id: 'serif', label: 'Book Serif', sample: 'Aa' },
                { id: 'mono', label: 'Code Mono', sample: 'Aa' },
              ].map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => onUpdateSettings({ fontFamily: f.id as ReaderFontFamily })}
                  className={`flex flex-col items-center justify-center p-3 rounded border text-center transition-all cursor-pointer ${
                    settings.fontFamily === f.id
                      ? 'border-blue-500 bg-[#121214] text-blue-400 font-medium'
                      : 'border-[#2A2A2E] hover:bg-[#121214] text-gray-400 hover:text-white'
                  }`}
                >
                  <span
                    className={`text-lg mb-0.5 ${
                      f.id === 'serif'
                        ? 'font-reader-serif'
                        : f.id === 'mono'
                        ? 'font-reader-mono'
                        : 'font-reader-sans'
                    }`}
                  >
                    {f.sample}
                  </span>
                  <span className="text-xs">{f.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Font Size */}
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-[11px] font-medium text-gray-400 uppercase tracking-wider">
                Ukuran Huruf
              </label>
              <span className="text-xs font-mono font-medium text-gray-200">
                {settings.fontSize}px
              </span>
            </div>
            <input
              type="range"
              min="13"
              max="24"
              step="1"
              value={settings.fontSize}
              onChange={(e) => onUpdateSettings({ fontSize: Number(e.target.value) })}
              className="w-full accent-blue-500 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-gray-500 mt-1">
              <span>Kecil (13px)</span>
              <span>Standar (17px)</span>
              <span>Besar (24px)</span>
            </div>
          </div>

          {/* Line Height */}
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-[11px] font-medium text-gray-400 uppercase tracking-wider">
                Jarak Baris (Line Spacing)
              </label>
              <span className="text-xs font-mono font-medium text-gray-200">
                {settings.lineHeight}
              </span>
            </div>
            <input
              type="range"
              min="1.3"
              max="2.2"
              step="0.1"
              value={settings.lineHeight}
              onChange={(e) => onUpdateSettings({ lineHeight: Number(e.target.value) })}
              className="w-full accent-blue-500 cursor-pointer"
            />
          </div>

          {/* Content Width */}
          <div>
            <label className="block text-[11px] font-medium text-gray-400 uppercase tracking-wider mb-2">
              Lebar Halaman Baca
            </label>
            <div className="grid grid-cols-4 gap-1.5 text-xs">
              {[
                { id: 'narrow', label: 'Ramping' },
                { id: 'medium', label: 'Ideal' },
                { id: 'wide', label: 'Lebar' },
                { id: 'full', label: 'Penuh' },
              ].map((w) => (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => onUpdateSettings({ contentWidth: w.id as ContentWidth })}
                  className={`py-2 px-2 text-center rounded border transition-all cursor-pointer font-medium ${
                    settings.contentWidth === w.id
                      ? 'border-blue-500 bg-[#121214] text-blue-400'
                      : 'border-[#2A2A2E] text-gray-400 hover:text-white hover:bg-[#121214]'
                  }`}
                >
                  {w.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-[#2A2A2E] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium rounded transition-colors cursor-pointer"
          >
            Selesai
          </button>
        </div>
      </div>
    </div>
  );
};
