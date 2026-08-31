import React, { useState, useEffect } from 'react';
import { Search, X, ChevronUp, ChevronDown } from 'lucide-react';

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SearchOverlay: React.FC<SearchOverlayProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const [matchCount, setMatchCount] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      setMatchCount(0);
      setCurrentIndex(0);
    }
  }, [isOpen]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    if (typeof (window as any).find === 'function') {
      const found = (window as any).find(query, false, false, true, false, true, false);
      if (found) {
        setMatchCount((prev) => Math.max(prev, 1));
      }
    }
  };

  const findNext = (backward: boolean = false) => {
    if (!query.trim()) return;
    if (typeof (window as any).find === 'function') {
      (window as any).find(query, false, backward, true, false, true, false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed top-14 right-6 z-50 bg-[#161618] border border-[#2A2A2E] shadow-2xl rounded p-2 flex items-center gap-2 no-print animate-in fade-in slide-in-from-top-3 duration-150">
      <Search className="w-3.5 h-3.5 text-gray-500 ml-1.5 shrink-0" />
      <form onSubmit={handleSearch} className="flex items-center">
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            if (e.target.value) {
              if (typeof (window as any).find === 'function') {
                (window as any).find(e.target.value, false, false, true, false, true, false);
              }
            }
          }}
          placeholder="Cari kata atau teks..."
          autoFocus
          className="w-48 text-xs bg-transparent text-[#E0E0E0] placeholder:text-gray-600 outline-hidden px-1 py-0.5"
        />
      </form>

      <div className="flex items-center gap-0.5 border-l border-[#2A2A2E] pl-1.5">
        <button
          type="button"
          onClick={() => findNext(true)}
          className="p-1 rounded hover:bg-[#2A2A2E] text-gray-400 hover:text-white transition-colors cursor-pointer"
          title="Sebelumnya"
        >
          <ChevronUp className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={() => findNext(false)}
          className="p-1 rounded hover:bg-[#2A2A2E] text-gray-400 hover:text-white transition-colors cursor-pointer"
          title="Berikutnya"
        >
          <ChevronDown className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={onClose}
          className="p-1 rounded hover:bg-[#2A2A2E] text-gray-400 hover:text-white ml-0.5 transition-colors cursor-pointer"
          title="Tutup Pencarian (Esc)"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
