import { useEffect } from 'react';
import { ViewMode } from '../types';

interface GlobalShortcutsParams {
  onOpenExport: () => void;
  onOpenSearch: () => void;
  onCloseSearch: () => void;
  isSearchOpen: boolean;
  onToggleTheme: () => void;
  onChangeViewMode: (mode: ViewMode) => void;
  onToggleTOC: () => void;
  isZenMode: boolean;
  onToggleZenMode: () => void;
  onCloseZenMode: () => void;
  onOpenShortcuts: () => void;
}

export function useGlobalShortcuts({
  onOpenExport,
  onOpenSearch,
  onCloseSearch,
  isSearchOpen,
  onToggleTheme,
  onChangeViewMode,
  onToggleTOC,
  isZenMode,
  onToggleZenMode,
  onCloseZenMode,
  onOpenShortcuts,
}: GlobalShortcutsParams) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      const isInput = target.tagName === 'INPUT' || target.tagName === 'TEXTAREA';

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'e') {
        e.preventDefault();
        onOpenExport();
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'f') {
        e.preventDefault();
        onOpenSearch();
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'd') {
        e.preventDefault();
        onToggleTheme();
      } else if ((e.ctrlKey || e.metaKey) && e.key === '1') {
        e.preventDefault();
        onChangeViewMode('reader');
      } else if ((e.ctrlKey || e.metaKey) && e.key === '2') {
        e.preventDefault();
        onChangeViewMode('split');
      } else if ((e.ctrlKey || e.metaKey) && e.key === '3') {
        e.preventDefault();
        onChangeViewMode('editor');
      } else if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 't') {
        e.preventDefault();
        onToggleTOC();
      } else if (e.key === 'F11') {
        e.preventDefault();
        onToggleZenMode();
      } else if (e.key === 'Escape') {
        if (isSearchOpen) onCloseSearch();
        else if (isZenMode) onCloseZenMode();
      } else if (e.key === '?' && !isInput) {
        e.preventDefault();
        onOpenShortcuts();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    onOpenExport,
    onOpenSearch,
    onCloseSearch,
    isSearchOpen,
    onToggleTheme,
    onChangeViewMode,
    onToggleTOC,
    isZenMode,
    onToggleZenMode,
    onCloseZenMode,
    onOpenShortcuts,
  ]);
}
