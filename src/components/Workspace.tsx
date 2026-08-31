import React from 'react';
import { ViewMode, ReaderSettings, TOCItem } from '../types';
import { MarkdownRenderer } from './MarkdownRenderer';
import { MarkdownEditor } from './MarkdownEditor';
import { TableOfContents } from './TableOfContents';

interface WorkspaceProps {
  viewMode: ViewMode;
  content: string;
  settings: ReaderSettings;
  tocItems: TOCItem[];
  onContentChange: (newContent: string) => void;
  onCloseTOC: () => void;
}

export const Workspace: React.FC<WorkspaceProps> = ({
  viewMode,
  content,
  settings,
  tocItems,
  onContentChange,
  onCloseTOC,
}) => {
  const getWorkspaceBg = () => {
    switch (settings.theme) {
      case 'sepia':
        return 'bg-[#EDE3CD]';
      case 'midnight':
        return 'bg-[#09090B]';
      case 'dark':
        return 'bg-[#0F0F10]';
      case 'light':
      default:
        return 'bg-[#F1F3F5]';
    }
  };

  return (
    <main className={`flex-1 min-h-0 h-full flex overflow-hidden relative ${getWorkspaceBg()}`}>
      {/* VIEW MODE: READER ONLY */}
      {viewMode === 'reader' && (
        <div className="flex-1 min-h-0 h-full overflow-y-auto p-4 sm:p-6 md:p-8 lg:p-10 flex justify-center">
          <MarkdownRenderer
            content={content}
            settings={settings}
            elementId="printable-document"
          />
        </div>
      )}

      {/* VIEW MODE: SPLIT (EDITOR & PREVIEW) */}
      {viewMode === 'split' && (
        <div className="flex-1 min-h-0 h-full flex flex-col lg:flex-row overflow-hidden divide-y lg:divide-y-0 lg:divide-x divide-[#2A2A2E]">
          {/* Editor Pane */}
          <div className="flex-1 min-h-0 h-full p-2 sm:p-3 overflow-hidden no-print bg-[#0F0F10] flex flex-col">
            <MarkdownEditor
              content={content}
              onChange={onContentChange}
              showLineNumbers={settings.showLineNumbers}
            />
          </div>

          {/* Preview Pane */}
          <div className={`flex-1 min-h-0 h-full overflow-y-auto p-4 sm:p-6 md:p-8 flex justify-center ${getWorkspaceBg()}`}>
            <MarkdownRenderer
              content={content}
              settings={settings}
              elementId="printable-document"
            />
          </div>
        </div>
      )}

      {/* VIEW MODE: EDITOR ONLY */}
      {viewMode === 'editor' && (
        <div className="flex-1 min-h-0 h-full p-4 sm:p-6 overflow-hidden no-print max-w-6xl mx-auto w-full flex flex-col">
          <MarkdownEditor
            content={content}
            onChange={onContentChange}
            showLineNumbers={settings.showLineNumbers}
          />
        </div>
      )}

      {/* Table of Contents Floating/Sidebar */}
      <TableOfContents
        items={tocItems}
        isOpen={settings.showTOC}
        onClose={onCloseTOC}
      />
    </main>
  );
};
