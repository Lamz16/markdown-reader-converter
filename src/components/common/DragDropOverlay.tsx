import React from 'react';
import { Upload } from 'lucide-react';

interface DragDropOverlayProps {
  isDraggingOver: boolean;
}

export const DragDropOverlay: React.FC<DragDropOverlayProps> = ({ isDraggingOver }) => {
  if (!isDraggingOver) return null;

  return (
    <div className="fixed inset-0 z-50 bg-blue-600/90 backdrop-blur-xs flex flex-col items-center justify-center text-white p-6 no-print animate-in fade-in duration-100">
      <Upload className="w-16 h-16 animate-bounce mb-4" />
      <h2 className="text-2xl font-bold">Lepaskan File Markdown (.md) Di Sini</h2>
      <p className="text-sm opacity-90 mt-1">Dokumen akan langsung dimuat dan siap dibaca atau dikonversi.</p>
    </div>
  );
};
