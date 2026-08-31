import React from 'react';
import {
  Bold,
  Italic,
  Strikethrough,
  Heading1,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  CheckSquare,
  Quote,
  Code,
  Table as TableIcon,
  Link as LinkIcon,
  Minus,
  Sigma,
} from 'lucide-react';

interface EditorToolbarProps {
  onInsertText: (before: string, after?: string, defaultSelection?: string) => void;
  onInsertTable: () => void;
  onInsertMath: () => void;
}

export const EditorToolbar: React.FC<EditorToolbarProps> = ({
  onInsertText,
  onInsertTable,
  onInsertMath,
}) => {
  return (
    <div className="flex flex-wrap items-center gap-1 p-2 bg-[#161618] border-b border-[#2A2A2E] text-gray-400">
      {/* Inline styles */}
      <button
        type="button"
        onClick={() => onInsertText('**', '**', 'teks tebal')}
        className="p-1.5 rounded hover:bg-[#2A2A2E] hover:text-[#E0E0E0] transition-colors cursor-pointer"
        title="Tebal (Bold) - Ctrl+B"
      >
        <Bold className="w-4 h-4" />
      </button>
      <button
        type="button"
        onClick={() => onInsertText('*', '*', 'teks miring')}
        className="p-1.5 rounded hover:bg-[#2A2A2E] hover:text-[#E0E0E0] transition-colors cursor-pointer"
        title="Miring (Italic) - Ctrl+I"
      >
        <Italic className="w-4 h-4" />
      </button>
      <button
        type="button"
        onClick={() => onInsertText('~~', '~~', 'teks dicoret')}
        className="p-1.5 rounded hover:bg-[#2A2A2E] hover:text-[#E0E0E0] transition-colors cursor-pointer"
        title="Coret (Strikethrough)"
      >
        <Strikethrough className="w-4 h-4" />
      </button>

      <div className="w-px h-4 bg-[#2A2A2E] mx-1" />

      {/* Headings */}
      <button
        type="button"
        onClick={() => onInsertText('# ', '', 'Judul H1')}
        className="p-1.5 rounded hover:bg-[#2A2A2E] hover:text-[#E0E0E0] transition-colors cursor-pointer"
        title="Heading 1"
      >
        <Heading1 className="w-4 h-4" />
      </button>
      <button
        type="button"
        onClick={() => onInsertText('## ', '', 'Judul H2')}
        className="p-1.5 rounded hover:bg-[#2A2A2E] hover:text-[#E0E0E0] transition-colors cursor-pointer"
        title="Heading 2"
      >
        <Heading2 className="w-4 h-4" />
      </button>
      <button
        type="button"
        onClick={() => onInsertText('### ', '', 'Judul H3')}
        className="p-1.5 rounded hover:bg-[#2A2A2E] hover:text-[#E0E0E0] transition-colors cursor-pointer"
        title="Heading 3"
      >
        <Heading3 className="w-4 h-4" />
      </button>

      <div className="w-px h-4 bg-[#2A2A2E] mx-1" />

      {/* Lists */}
      <button
        type="button"
        onClick={() => onInsertText('- ', '', 'Item daftar')}
        className="p-1.5 rounded hover:bg-[#2A2A2E] hover:text-[#E0E0E0] transition-colors cursor-pointer"
        title="Daftar Bullet"
      >
        <List className="w-4 h-4" />
      </button>
      <button
        type="button"
        onClick={() => onInsertText('1. ', '', 'Item berurutan')}
        className="p-1.5 rounded hover:bg-[#2A2A2E] hover:text-[#E0E0E0] transition-colors cursor-pointer"
        title="Daftar Angka"
      >
        <ListOrdered className="w-4 h-4" />
      </button>
      <button
        type="button"
        onClick={() => onInsertText('- [ ] ', '', 'Tugas baru')}
        className="p-1.5 rounded hover:bg-[#2A2A2E] hover:text-[#E0E0E0] transition-colors cursor-pointer"
        title="Task List"
      >
        <CheckSquare className="w-4 h-4" />
      </button>

      <div className="w-px h-4 bg-[#2A2A2E] mx-1" />

      {/* Blocks and Embeds */}
      <button
        type="button"
        onClick={() => onInsertText('> ', '', 'Kutipan')}
        className="p-1.5 rounded hover:bg-[#2A2A2E] hover:text-[#E0E0E0] transition-colors cursor-pointer"
        title="Blockquote"
      >
        <Quote className="w-4 h-4" />
      </button>
      <button
        type="button"
        onClick={() => onInsertText('```javascript\n', '\n```', '// Tulis kode disini')}
        className="p-1.5 rounded hover:bg-[#2A2A2E] hover:text-[#E0E0E0] transition-colors cursor-pointer"
        title="Blok Kode (Code Block)"
      >
        <Code className="w-4 h-4" />
      </button>
      <button
        type="button"
        onClick={onInsertTable}
        className="p-1.5 rounded hover:bg-[#2A2A2E] hover:text-[#E0E0E0] transition-colors cursor-pointer"
        title="Tabel Markdown"
      >
        <TableIcon className="w-4 h-4" />
      </button>
      <button
        type="button"
        onClick={onInsertMath}
        className="p-1.5 rounded hover:bg-[#2A2A2E] hover:text-[#E0E0E0] transition-colors cursor-pointer"
        title="Formula Matematika (KaTeX / LaTeX)"
      >
        <Sigma className="w-4 h-4" />
      </button>
      <button
        type="button"
        onClick={() => onInsertText('[', '](https://example.com)', 'Tautan')}
        className="p-1.5 rounded hover:bg-[#2A2A2E] hover:text-[#E0E0E0] transition-colors cursor-pointer"
        title="Sisipkan Tautan (Link)"
      >
        <LinkIcon className="w-4 h-4" />
      </button>
      <button
        type="button"
        onClick={() => onInsertText('\n---\n', '')}
        className="p-1.5 rounded hover:bg-[#2A2A2E] hover:text-[#E0E0E0] transition-colors cursor-pointer"
        title="Garis Pemisah (Horizontal Rule)"
      >
        <Minus className="w-4 h-4" />
      </button>
    </div>
  );
};
