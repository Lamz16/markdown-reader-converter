export type ViewMode = 'reader' | 'split' | 'editor';

export type ReaderFontFamily = 'sans' | 'serif' | 'mono';

export type ReaderTheme = 'light' | 'sepia' | 'dark' | 'midnight';

export type ContentWidth = 'narrow' | 'medium' | 'wide' | 'full';

export interface DocumentItem {
  id: string;
  title: string;
  content: string;
  createdAt: number;
  updatedAt: number;
  isSample?: boolean;
}

export interface ReaderSettings {
  fontFamily: ReaderFontFamily;
  fontSize: number; // 14 to 24 (default: 17)
  lineHeight: number; // 1.4 to 2.0 (default: 1.7)
  contentWidth: ContentWidth;
  theme: ReaderTheme;
  showLineNumbers: boolean;
  showWordCount: boolean;
  showTOC: boolean;
  autoScrollSync: boolean;
}

export interface TOCItem {
  id: string;
  text: string;
  level: number;
}

export interface DocumentStats {
  words: number;
  characters: number;
  readingTimeMinutes: number;
  headingsCount: number;
  linesCount: number;
}

export interface ExportConfig {
  filename: string;
  includeTitle: boolean;
  includeDate: boolean;
  paperSize: 'a4' | 'letter';
  orientation: 'portrait' | 'landscape';
  fontSize: number;
}
