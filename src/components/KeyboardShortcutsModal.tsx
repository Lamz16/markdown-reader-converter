import React from 'react';
import { X, Keyboard } from 'lucide-react';

interface KeyboardShortcutsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const KeyboardShortcutsModal: React.FC<KeyboardShortcutsModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  const shortcuts = [
    { key: 'Ctrl + P / ⌘ + P', desc: 'Cetak / Simpan sebagai PDF Vektor' },
    { key: 'Ctrl + E / ⌘ + E', desc: 'Buka Menu Ekspor DOCS & PDF' },
    { key: 'Ctrl + F / ⌘ + F', desc: 'Cari kata / teks dalam dokumen' },
    { key: 'Ctrl + 1', desc: 'Ganti ke Mode Pembaca (Reader)' },
    { key: 'Ctrl + 2', desc: 'Ganti ke Mode Bersisian (Split View)' },
    { key: 'Ctrl + 3', desc: 'Ganti ke Mode Editor' },
    { key: 'Ctrl + D / ⌘ + D', desc: 'Alihkan Mode Gelap / Terang' },
    { key: 'Ctrl + Shift + T', desc: 'Buka / Tutup Daftar Isi (Outline)' },
    { key: 'F11 / Esc', desc: 'Aktifkan / Keluar Zen Focus Mode' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs no-print">
      <div
        className="w-full max-w-md bg-[#161618] rounded border border-[#2A2A2E] p-6 shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-4 border-b border-[#2A2A2E]">
          <div className="flex items-center gap-2 font-medium text-white text-sm">
            <Keyboard className="w-4 h-4 text-blue-400" />
            <span>Pintasan Keyboard (Shortcuts)</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded text-gray-400 hover:text-white hover:bg-[#2A2A2E] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="py-3 space-y-1">
          {shortcuts.map((sc, i) => (
            <div
              key={i}
              className="flex items-center justify-between py-2 border-b border-[#2A2A2E]/60 last:border-0 text-xs"
            >
              <span className="text-gray-300">{sc.desc}</span>
              <kbd className="px-2 py-0.5 bg-[#121214] text-gray-300 font-mono text-[11px] rounded border border-[#2A2A2E]">
                {sc.key}
              </kbd>
            </div>
          ))}
        </div>

        <div className="pt-3 border-t border-[#2A2A2E] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs rounded transition-colors cursor-pointer"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};
