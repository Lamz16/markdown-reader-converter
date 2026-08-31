import React from 'react';
import { X, BookOpen, Sparkles, ArrowRight } from 'lucide-react';
import { SAMPLE_DOCUMENTS } from '../utils/markdownParser';
import { DocumentItem } from '../types';

interface SampleDocsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectSample: (doc: DocumentItem) => void;
}

export const SampleDocsModal: React.FC<SampleDocsModalProps> = ({
  isOpen,
  onClose,
  onSelectSample,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs no-print">
      <div
        className="w-full max-w-xl bg-[#161618] rounded border border-[#2A2A2E] p-6 shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-4 border-b border-[#2A2A2E]">
          <div className="flex items-center gap-2 font-medium text-white text-sm">
            <Sparkles className="w-4 h-4 text-blue-400" />
            <span>Pilih Contoh Dokumen Markdown</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded text-gray-400 hover:text-white hover:bg-[#2A2A2E] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="py-4 space-y-3">
          <p className="text-xs text-gray-400">
            Pilih dokumen contoh di bawah ini untuk langsung mencoba fitur membaca dan konversi DOCS / PDF:
          </p>

          <div className="space-y-2">
            {SAMPLE_DOCUMENTS.map((sample) => (
              <button
                key={sample.id}
                type="button"
                onClick={() => {
                  onSelectSample(sample);
                  onClose();
                }}
                className="w-full p-3.5 rounded border border-[#2A2A2E] hover:border-blue-500/60 bg-[#121214] text-left transition-all group flex items-center justify-between cursor-pointer"
              >
                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded bg-[#1A1A1C] border border-[#2A2A2E] flex items-center justify-center text-blue-400 shrink-0 mt-0.5">
                    <BookOpen className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h4 className="font-medium text-white text-xs group-hover:text-blue-400 transition-colors">
                      {sample.title}
                    </h4>
                    <p className="text-[11px] text-gray-500 mt-0.5 line-clamp-1 font-mono">
                      {sample.content.replace(/[#*`_]/g, '').slice(0, 100)}...
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-gray-500 group-hover:text-blue-400 group-hover:translate-x-0.5 transition-all shrink-0 ml-2" />
              </button>
            ))}
          </div>
        </div>

        <div className="pt-3 border-t border-[#2A2A2E] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-3.5 py-1.5 bg-[#2A2A2E] hover:bg-[#35353A] text-gray-300 hover:text-white font-medium text-xs rounded border border-[#3A3A40] transition-colors cursor-pointer"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};
