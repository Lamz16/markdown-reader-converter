import React, { useEffect, useState } from 'react';
import { ListTree, X } from 'lucide-react';
import { TOCItem } from '../types';

interface TableOfContentsProps {
  items: TOCItem[];
  isOpen: boolean;
  onClose: () => void;
}

export const TableOfContents: React.FC<TableOfContentsProps> = ({
  items,
  isOpen,
  onClose,
}) => {
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const handleScroll = () => {
      const headings = items
        .map((item) => document.getElementById(item.id))
        .filter((el): el is HTMLElement => el !== null);

      const scrollPosition = window.scrollY + 120;

      for (let i = headings.length - 1; i >= 0; i--) {
        const heading = headings[i];
        if (heading && heading.offsetTop <= scrollPosition) {
          setActiveId(heading.id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [items]);

  const scrollToHeading = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveId(id);
    }
  };

  if (!isOpen) return null;

  return (
    <aside className="fixed top-14 right-6 w-80 max-h-[calc(100vh-5.5rem)] bg-[#161618] rounded border border-[#2A2A2E] p-4 shadow-2xl z-30 flex flex-col no-print transition-all">
      <div className="flex items-center justify-between pb-3 border-b border-[#2A2A2E]">
        <div className="flex items-center gap-2 text-white font-medium text-xs">
          <ListTree className="w-3.5 h-3.5 text-blue-400" />
          <span>Daftar Isi (Outline)</span>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="p-1 rounded text-gray-400 hover:text-white hover:bg-[#2A2A2E] transition-colors"
          title="Tutup Outline"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="overflow-y-auto mt-3 pr-1 space-y-0.5 text-xs">
        {items.length === 0 ? (
          <div className="py-8 text-center text-gray-500 text-xs italic">
            Belum ada heading (# Judul) di dokumen ini.
          </div>
        ) : (
          items.map((item) => {
            const isActive = activeId === item.id;
            const indentClass =
              item.level === 1
                ? 'pl-2 font-medium'
                : item.level === 2
                ? 'pl-4 text-gray-400'
                : item.level === 3
                ? 'pl-6 text-gray-400'
                : 'pl-8 text-gray-500';

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToHeading(item.id)}
                className={`w-full text-left py-1.5 px-2 rounded transition-colors truncate block ${indentClass} ${
                  isActive
                    ? 'bg-[#2A2A2E] text-blue-400 font-medium border-l-2 border-blue-500'
                    : 'text-gray-400 hover:text-[#E0E0E0] hover:bg-[#212124]'
                }`}
                title={item.text}
              >
                {item.text}
              </button>
            );
          })
        )}
      </div>
    </aside>
  );
};
