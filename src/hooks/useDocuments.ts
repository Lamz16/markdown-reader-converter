import { useState, useEffect, useMemo, useCallback } from 'react';
import { DocumentItem, TOCItem, DocumentStats } from '../types';
import {
  calculateDocumentStats,
  extractTOC,
  extractTitle,
  SAMPLE_DOCUMENTS,
} from '../utils/markdownParser';

const STORAGE_KEY_DOCS = 'md_reader_documents_v2';
const STORAGE_KEY_ACTIVE_ID = 'md_reader_active_id_v2';

export function useDocuments() {
  const [documents, setDocuments] = useState<DocumentItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_DOCS);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.error('Failed to load saved docs', e);
    }
    return SAMPLE_DOCUMENTS;
  });

  const [activeDocId, setActiveDocId] = useState<string>(() => {
    try {
      const savedId = localStorage.getItem(STORAGE_KEY_ACTIVE_ID);
      if (savedId && documents.some((d) => d.id === savedId)) {
        return savedId;
      }
    } catch (e) {}
    return documents[0]?.id || SAMPLE_DOCUMENTS[0].id;
  });

  // Active Document Lookup
  const activeDocument = useMemo(() => {
    return documents.find((d) => d.id === activeDocId) || documents[0];
  }, [documents, activeDocId]);

  // Persist Documents
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_DOCS, JSON.stringify(documents));
    } catch (e) {
      console.error('Failed to save documents', e);
    }
  }, [documents]);

  // Persist Active ID
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_ACTIVE_ID, activeDocId);
    } catch (e) {}
  }, [activeDocId]);

  // Content Change Handler
  const updateActiveContent = useCallback((newContent: string) => {
    setDocuments((prev) =>
      prev.map((doc) => {
        if (doc.id === activeDocId) {
          return {
            ...doc,
            content: newContent,
            updatedAt: Date.now(),
          };
        }
        return doc;
      })
    );
  }, [activeDocId]);

  // Title Change Handler
  const updateActiveTitle = useCallback((newTitle: string) => {
    setDocuments((prev) =>
      prev.map((doc) => {
        if (doc.id === activeDocId) {
          return {
            ...doc,
            title: newTitle,
            updatedAt: Date.now(),
          };
        }
        return doc;
      })
    );
  }, [activeDocId]);

  // Create New Document
  const createNewDocument = useCallback(() => {
    const newDoc: DocumentItem = {
      id: `doc-${Date.now()}`,
      title: 'Dokumen Baru',
      content: `# Dokumen Baru\n\nMulai menulis catatan atau tempel konten Markdown di sini...\n\n- [ ] Buat poin pertama\n- [ ] Ekspor ke DOCS atau PDF\n`,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    setDocuments((prev) => [newDoc, ...prev]);
    setActiveDocId(newDoc.id);
    return newDoc.id;
  }, []);

  // Upload/Import Document
  const uploadDocument = useCallback((title: string, content: string) => {
    const newDoc: DocumentItem = {
      id: `upload-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      title: title || extractTitle(content, 'Dokumen Markdown'),
      content,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    setDocuments((prev) => [newDoc, ...prev]);
    setActiveDocId(newDoc.id);
    return newDoc.id;
  }, []);

  // Close Document
  const closeDocument = useCallback((id: string) => {
    setDocuments((prev) => {
      if (prev.length <= 1) return prev;
      const remaining = prev.filter((d) => d.id !== id);
      if (activeDocId === id) {
        setActiveDocId(remaining[0].id);
      }
      return remaining;
    });
  }, [activeDocId]);

  // Select Sample
  const selectSampleDocument = useCallback((sample: DocumentItem) => {
    setDocuments((prev) => {
      const exists = prev.find((d) => d.id === sample.id);
      if (!exists) {
        return [sample, ...prev];
      }
      return prev;
    });
    setActiveDocId(sample.id);
  }, []);

  // Computed document stats
  const docStats: DocumentStats = useMemo(() => {
    return calculateDocumentStats(activeDocument?.content || '');
  }, [activeDocument?.content]);

  // Computed TOC
  const tocItems: TOCItem[] = useMemo(() => {
    return extractTOC(activeDocument?.content || '');
  }, [activeDocument?.content]);

  return {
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
  };
}
