import React, { useState } from 'react';
import {
  X,
  FileText,
  Printer,
  FileCode,
  Download,
  Copy,
  Check,
  FileDown,
  ExternalLink,
} from 'lucide-react';
import { ExportConfig } from '../types';
import { exportMarkdownToDocx } from '../utils/docxExport';
import { exportMarkdownToPdf, printDocument } from '../utils/pdfExport';
import {
  exportStandaloneHtml,
  exportRawMarkdown,
  copyFormattedRichText,
} from '../utils/htmlExport';
import {
  PrimaryExportCard,
  SecondaryExportButton,
} from './export/ExportFormatCard';
import { ExportProgressBar } from './export/ExportProgressBar';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  markdownContent: string;
  documentTitle: string;
}

export const ExportModal: React.FC<ExportModalProps> = ({
  isOpen,
  onClose,
  markdownContent,
  documentTitle,
}) => {
  const [filename, setFilename] = useState<string>(
    documentTitle.replace(/[^\w\s-]/g, '').trim() || 'dokumen-markdown'
  );
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [exportProgress, setExportProgress] = useState<number>(0);
  const [copiedRich, setCopiedRich] = useState<boolean>(false);
  const [successMessage, setSuccessMessage] = useState<string>('');

  if (!isOpen) return null;

  const currentConfig: ExportConfig = {
    filename: filename || 'dokumen',
    includeTitle: true,
    includeDate: true,
    paperSize: 'a4',
    orientation: 'portrait',
    fontSize: 11,
  };

  const handleExportDocx = async () => {
    try {
      setIsExporting(true);
      setSuccessMessage('Menyiapkan file Microsoft Word (.docx)...');
      await exportMarkdownToDocx(markdownContent, currentConfig);
      setSuccessMessage('File Word (.docx) berhasil diunduh!');
      setTimeout(() => {
        setIsExporting(false);
        setSuccessMessage('');
      }, 2000);
    } catch (err) {
      console.error(err);
      alert('Gagal mengekspor ke DOCX: ' + (err as Error).message);
      setIsExporting(false);
    }
  };

  const handleExportPdfDirect = async () => {
    try {
      setIsExporting(true);
      setExportProgress(10);
      await exportMarkdownToPdf('printable-document', currentConfig, (prog) => {
        setExportProgress(prog);
      });
      setSuccessMessage('File PDF berhasil diunduh!');
      setTimeout(() => {
        setIsExporting(false);
        setExportProgress(0);
        setSuccessMessage('');
      }, 2000);
    } catch (err) {
      console.error(err);
      alert('Gagal mengekspor PDF: ' + (err as Error).message);
      setIsExporting(false);
      setExportProgress(0);
    }
  };

  const handlePrintPdf = () => {
    onClose();
    setTimeout(() => {
      printDocument();
    }, 200);
  };

  const handleExportHtml = () => {
    exportStandaloneHtml('printable-document', filename, currentConfig);
    setSuccessMessage('File HTML berhasil diunduh!');
    setTimeout(() => setSuccessMessage(''), 2000);
  };

  const handleExportMarkdown = () => {
    exportRawMarkdown(markdownContent, filename);
    setSuccessMessage('File Markdown (.md) berhasil diunduh!');
    setTimeout(() => setSuccessMessage(''), 2000);
  };

  const handleCopyRichText = async () => {
    const success = await copyFormattedRichText('printable-document');
    if (success) {
      setCopiedRich(true);
      setSuccessMessage('Format Rich Text disalin! Siap ditempel di Google Docs / Word.');
      setTimeout(() => {
        setCopiedRich(false);
        setSuccessMessage('');
      }, 3000);
    } else {
      alert('Gagal menyalin format dokumen ke clipboard.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs no-print">
      <div
        className="w-full max-w-xl bg-[#161618] rounded border border-[#2A2A2E] p-6 shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150 flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#2A2A2E]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded bg-[#121214] border border-[#2A2A2E] flex items-center justify-center text-blue-400">
              <FileDown className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-medium text-white text-sm">
                Ekspor & Konversi Dokumen
              </h3>
              <p className="text-xs text-gray-400">
                Pilih format tujuan dengan format struktur yang dipertahankan maksimal.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded text-gray-400 hover:text-white hover:bg-[#2A2A2E] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form Details */}
        <div className="py-4 space-y-4 overflow-y-auto">
          {/* Filename Input */}
          <div>
            <label className="block text-[11px] font-medium text-gray-400 uppercase tracking-wider mb-1.5">
              Nama Berkas Ekspor
            </label>
            <div className="flex items-center">
              <input
                type="text"
                value={filename}
                onChange={(e) => setFilename(e.target.value)}
                placeholder="nama-dokumen"
                className="w-full px-3 py-2 rounded bg-[#121214] border border-[#2A2A2E] text-xs text-white placeholder:text-gray-600 focus:outline-hidden focus:border-blue-500 font-mono"
              />
            </div>
          </div>

          {/* Quick Primary Options: DOCX and PDF */}
          <div>
            <label className="block text-[11px] font-medium text-gray-400 uppercase tracking-wider mb-2">
              Pilihan Format Utama
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <PrimaryExportCard
                icon={<FileText className="w-4 h-4" />}
                title="Microsoft Word (.docx)"
                badge="Populer"
                badgeColor="bg-blue-600"
                description="Format Word standar dengan heading terstruktur, tabel asli, daftar bullet, dan blok kode rapi."
                actionText="Unduh .docx"
                actionIcon={<Download className="w-3.5 h-3.5" />}
                onClick={handleExportDocx}
                disabled={isExporting}
                accentBorderColor="border-blue-500/50 hover:border-blue-400"
              />

              <PrimaryExportCard
                icon={<Printer className="w-4 h-4 text-rose-400" />}
                title="Cetak / PDF Vektor"
                badge="300 DPI"
                badgeColor="bg-rose-600"
                description="Membuka dialog cetak browser dengan tata letak dokumen bersih, pagination rapi, dan resolusi tajam."
                actionText="Cetak / Simpan PDF"
                actionIcon={<ExternalLink className="w-3.5 h-3.5" />}
                onClick={handlePrintPdf}
                disabled={isExporting}
                accentBorderColor="border-[#2A2A2E] hover:border-[#3A3A40]"
              />
            </div>
          </div>

          {/* Secondary PDF & Formats */}
          <div>
            <label className="block text-[11px] font-medium text-gray-400 uppercase tracking-wider mb-2">
              Format Tambahan & Ekspor Cepat
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              <SecondaryExportButton
                icon={<Download className="w-3.5 h-3.5 text-rose-400" />}
                label="PDF Langsung"
                description="Unduh .pdf instan"
                onClick={handleExportPdfDirect}
                disabled={isExporting}
              />

              <SecondaryExportButton
                icon={
                  copiedRich ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-blue-400" />
                  )
                }
                label={copiedRich ? 'Disalin!' : 'Copy Docs'}
                description="Paste di Google Docs"
                onClick={handleCopyRichText}
                disabled={isExporting}
              />

              <SecondaryExportButton
                icon={<FileCode className="w-3.5 h-3.5 text-amber-400" />}
                label="HTML File"
                description="Standalone .html"
                onClick={handleExportHtml}
                disabled={isExporting}
              />

              <SecondaryExportButton
                icon={<FileDown className="w-3.5 h-3.5 text-emerald-400" />}
                label="Markdown"
                description="Unduh .md asli"
                onClick={handleExportMarkdown}
                disabled={isExporting}
              />
            </div>
          </div>

          {/* Feedback & Progress Status */}
          <ExportProgressBar
            isExporting={isExporting}
            exportProgress={exportProgress}
            successMessage={successMessage}
          />
        </div>

        {/* Footer */}
        <div className="pt-3 border-t border-[#2A2A2E] flex items-center justify-between text-xs text-gray-500">
          <span>Semua proses berjalan lokal & cepat di peramban Anda.</span>
          <button
            type="button"
            onClick={onClose}
            className="px-3.5 py-1.5 bg-[#2A2A2E] hover:bg-[#35353A] text-gray-300 hover:text-white font-medium rounded border border-[#3A3A40] transition-colors cursor-pointer"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};
