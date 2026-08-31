import React, { useRef } from 'react';
import { Plus, Upload, FileText, X, Sparkles } from 'lucide-react';
import { DocumentItem } from '../types';

interface DocumentTabsProps {
  documents: DocumentItem[];
  activeDocId: string;
  onSelectDoc: (id: string) => void;
  onCloseDoc: (id: string) => void;
  onNewDoc: () => void;
  onUploadDoc: (title: string, content: string) => void;
  onOpenSampleModal: () => void;
}

export const DocumentTabs: React.FC<DocumentTabsProps> = ({
  documents,
  activeDocId,
  onSelectDoc,
  onCloseDoc,
  onNewDoc,
  onUploadDoc,
  onOpenSampleModal,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const reader = new FileReader();
      reader.onload = (event) => {
        const content = event.target?.result as string;
        const cleanTitle = file.name.replace(/\.(md|markdown|txt)$/i, '');
        onUploadDoc(cleanTitle, content);
      };
      reader.readAsText(file);
    }

    // Reset input
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="flex items-center gap-2 px-4 sm:px-6 py-2 bg-[#121214] border-b border-[#2A2A2E] overflow-x-auto no-print select-none text-xs">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept=".md,.markdown,.txt"
        multiple
        className="hidden"
      />

      {/* Tabs */}
      <div className="flex items-center gap-1.5 flex-1 min-w-0">
        {documents.map((doc) => {
          const isActive = doc.id === activeDocId;
          return (
            <div
              key={doc.id}
              onClick={() => onSelectDoc(doc.id)}
              className={`group flex items-center gap-2 px-3 py-1.5 rounded transition-colors cursor-pointer max-w-[220px] border ${
                isActive
                  ? 'bg-[#2A2A2E] border-[#3A3A40] text-white font-medium'
                  : 'bg-transparent border-transparent hover:bg-[#1A1A1C] hover:text-[#E0E0E0] text-gray-400 font-normal'
              }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${isActive ? 'bg-blue-500' : 'bg-gray-600'}`} />
              <span className="truncate">{doc.title || 'Untitled'}</span>

              {documents.length > 1 && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onCloseDoc(doc.id);
                  }}
                  className="p-0.5 rounded opacity-0 group-hover:opacity-100 hover:bg-[#35353A] text-gray-400 hover:text-white transition-opacity"
                  title="Tutup tab"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>
          );
        })}

        {/* New Doc Button */}
        <button
          type="button"
          onClick={onNewDoc}
          className="flex items-center justify-center p-1.5 rounded hover:bg-[#2A2A2E] text-gray-400 hover:text-white transition-colors"
          title="Dokumen Baru"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={onOpenSampleModal}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#1A1A1C] hover:bg-[#2A2A2E] text-gray-300 hover:text-white border border-[#2A2A2E] font-medium transition-colors"
        >
          <Sparkles className="w-3.5 h-3.5 text-blue-400" />
          <span>Contoh Dokumen</span>
        </button>

        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded bg-[#2A2A2E] hover:bg-[#35353A] text-[#E0E0E0] border border-[#3A3A40] font-medium transition-colors cursor-pointer"
          title="Buka file Markdown dari laptop"
        >
          <Upload className="w-3.5 h-3.5" />
          <span>Impor File</span>
        </button>
      </div>
    </div>
  );
};
