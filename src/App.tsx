import React, { useState } from 'react';
import { ViewMode } from './types';
import { useDocuments } from './hooks/useDocuments';
import { useReaderSettings } from './hooks/useReaderSettings';
import { useGlobalShortcuts } from './hooks/useGlobalShortcuts';

import { Header } from './components/Header';
import { DocumentTabs } from './components/DocumentTabs';
import { Workspace } from './components/Workspace';
import { StatsBar } from './components/StatsBar';
import { DragDropOverlay } from './components/common/DragDropOverlay';
import { ZenModeExitButton } from './components/common/ZenModeExitButton';

import { ExportModal } from './components/ExportModal';
import { ReaderSettingsModal } from './components/ReaderSettingsModal';
import { SampleDocsModal } from './components/SampleDocsModal';
import { KeyboardShortcutsModal } from './components/KeyboardShortcutsModal';
import { SearchOverlay } from './components/SearchOverlay';

export default function App() {
  // 1. Core State Hooks
  const {
    documents,
    activeDocId,
    activeDocument,
    setActiveDocId,
    updateActiveContent,
    updateActiveTitle,
    createNewDocument,
    uploadDocument,
    closeDocument,
    selectSampleDocument,
    docStats,
    tocItems,
  } = useDocuments();

  const {
    settings,
    updateSettings,
    toggleTheme,
    toggleTOC,
  } = useReaderSettings();

  // 2. UI Layout & Modals State
  const [viewMode, setViewMode] = useState<ViewMode>('reader');
  const [isZenMode, setIsZenMode] = useState<boolean>(false);
  const [isDraggingOver, setIsDraggingOver] = useState<boolean>(false);

  const [isExportModalOpen, setIsExportModalOpen] = useState<boolean>(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState<boolean>(false);
  const [isSampleModalOpen, setIsSampleModalOpen] = useState<boolean>(false);
  const [isShortcutsModalOpen, setIsShortcutsModalOpen] = useState<boolean>(false);
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);

  // 3. Global Keyboard Shortcuts Hook
  useGlobalShortcuts({
    onOpenExport: () => setIsExportModalOpen(true),
    onOpenSearch: () => setIsSearchOpen(true),
    onCloseSearch: () => setIsSearchOpen(false),
    isSearchOpen,
    onToggleTheme: toggleTheme,
    onChangeViewMode: setViewMode,
    onToggleTOC: toggleTOC,
    isZenMode,
    onToggleZenMode: () => setIsZenMode((prev) => !prev),
    onCloseZenMode: () => setIsZenMode(false),
    onOpenShortcuts: () => setIsShortcutsModalOpen(true),
  });

  // 4. Drag & Drop File Handlers
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDraggingOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDraggingOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDraggingOver(false);

    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const reader = new FileReader();
        reader.onload = (event) => {
          const content = event.target?.result as string;
          const cleanTitle = file.name.replace(/\.(md|markdown|txt)$/i, '');
          uploadDocument(cleanTitle, content);
        };
        reader.readAsText(file);
      }
    }
  };

  const handleNewDocAction = () => {
    createNewDocument();
    setViewMode('split');
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`h-screen max-h-screen w-screen overflow-hidden flex flex-col font-sans transition-colors duration-200 ${
        settings.theme === 'sepia'
          ? 'bg-[#f4ebd0] text-[#433422]'
          : settings.theme === 'midnight'
          ? 'bg-black text-[#E0E0E0]'
          : settings.theme === 'dark'
          ? 'bg-[#0F0F10] text-[#E0E0E0]'
          : 'bg-[#FAFAFA] text-[#1A1A1A]'
      }`}
    >
      {/* Drag & Drop Visual Overlay */}
      <DragDropOverlay isDraggingOver={isDraggingOver} />

      {/* Main Header (Hidden during Zen mode) */}
      {!isZenMode && (
        <Header
          documentTitle={activeDocument?.title || 'Dokumen'}
          onUpdateTitle={updateActiveTitle}
          viewMode={viewMode}
          onChangeViewMode={setViewMode}
          settings={settings}
          onUpdateSettings={updateSettings}
          onOpenSettingsModal={() => setIsSettingsModalOpen(true)}
          onOpenExportModal={() => setIsExportModalOpen(true)}
          onOpenSearch={() => setIsSearchOpen(true)}
          onOpenShortcuts={() => setIsShortcutsModalOpen(true)}
          isZenMode={isZenMode}
          onToggleZenMode={() => setIsZenMode((prev) => !prev)}
        />
      )}

      {/* Document Tab Bar (Hidden during Zen mode) */}
      {!isZenMode && (
        <DocumentTabs
          documents={documents}
          activeDocId={activeDocId}
          onSelectDoc={setActiveDocId}
          onCloseDoc={closeDocument}
          onNewDoc={handleNewDocAction}
          onUploadDoc={uploadDocument}
          onOpenSampleModal={() => setIsSampleModalOpen(true)}
        />
      )}

      {/* Main Workspace Area (Reader, Split, Editor) */}
      <Workspace
        viewMode={viewMode}
        content={activeDocument?.content || ''}
        settings={settings}
        tocItems={tocItems}
        onContentChange={updateActiveContent}
        onCloseTOC={() => updateSettings({ showTOC: false })}
      />

      {/* Floating Exit Zen Mode Button */}
      <ZenModeExitButton
        isZenMode={isZenMode}
        onExit={() => setIsZenMode(false)}
      />

      {/* Search Overlay */}
      <SearchOverlay
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />

      {/* Bottom Status & Stats Bar */}
      {!isZenMode && (
        <StatsBar
          stats={docStats}
          settings={settings}
          onUpdateSettings={updateSettings}
        />
      )}

      {/* Modals */}
      <ExportModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        markdownContent={activeDocument?.content || ''}
        documentTitle={activeDocument?.title || 'dokumen'}
      />

      <ReaderSettingsModal
        isOpen={isSettingsModalOpen}
        onClose={() => setIsSettingsModalOpen(false)}
        settings={settings}
        onUpdateSettings={updateSettings}
      />

      <SampleDocsModal
        isOpen={isSampleModalOpen}
        onClose={() => setIsSampleModalOpen(false)}
        onSelectSample={selectSampleDocument}
      />

      <KeyboardShortcutsModal
        isOpen={isShortcutsModalOpen}
        onClose={() => setIsShortcutsModalOpen(false)}
      />
    </div>
  );
}
