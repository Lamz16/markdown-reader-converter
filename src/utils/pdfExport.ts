import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { ExportConfig } from '../types';

/**
 * Triggers direct browser print dialog with dedicated print styling.
 */
export function printDocument(): void {
  window.print();
}

/**
 * Exports DOM element containing rendered markdown directly to a multi-page downloadable .pdf file.
 */
export async function exportMarkdownToPdf(
  elementId: string,
  config: ExportConfig,
  onProgress?: (percent: number) => void
): Promise<void> {
  const sourceElement = document.getElementById(elementId);
  if (!sourceElement) {
    throw new Error('Elemen dokumen tidak ditemukan.');
  }

  onProgress?.(15);

  // Clone element into offscreen container with explicit A4 width
  const clone = sourceElement.cloneNode(true) as HTMLElement;
  clone.id = 'pdf-export-temp-container';
  clone.style.width = '794px'; // Standard A4 width at 96 DPI
  clone.style.maxWidth = '794px';
  clone.style.minHeight = 'auto';
  clone.style.height = 'auto';
  clone.style.padding = '40px 48px';
  clone.style.backgroundColor = '#ffffff';
  clone.style.color = '#0f172a';
  clone.style.position = 'absolute';
  clone.style.top = '0';
  clone.style.left = '-99999px';
  clone.style.zIndex = '-99999';
  clone.style.boxSizing = 'border-box';
  clone.style.overflow = 'visible';
  clone.style.display = 'block';

  // Force clean light mode styles
  clone.classList.remove(
    'dark',
    'prose-invert',
    'bg-stone-900',
    'bg-stone-950',
    'bg-[#161618]',
    'bg-black',
    'bg-[#fbf0d9]'
  );
  clone.classList.add('bg-white', 'text-slate-900');

  // Clean code blocks inside clone
  const codeBlocks = clone.querySelectorAll('pre, code');
  codeBlocks.forEach((el) => {
    (el as HTMLElement).style.backgroundColor = '#f8fafc';
    (el as HTMLElement).style.color = '#0f172a';
  });

  // Remove interactive buttons (copy buttons, etc.)
  const copyButtons = clone.querySelectorAll('.copy-code-button');
  copyButtons.forEach((btn) => btn.remove());

  document.body.appendChild(clone);

  try {
    onProgress?.(30);

    // Wait a brief tick for layout settling
    await new Promise((resolve) => setTimeout(resolve, 100));

    const totalHeight = Math.max(clone.scrollHeight, clone.offsetHeight, 600);

    const canvas = await html2canvas(clone, {
      scale: 2, // 2x scale for sharp text
      useCORS: true,
      allowTaint: true,
      logging: false,
      backgroundColor: '#ffffff',
      windowWidth: 1024,
      windowHeight: totalHeight + 100,
      height: totalHeight,
      width: 794,
    });

    onProgress?.(60);

    const isLandscape = config.orientation === 'landscape';
    const paperFormat = config.paperSize === 'letter' ? 'letter' : 'a4';

    const pdf = new jsPDF({
      orientation: isLandscape ? 'landscape' : 'portrait',
      unit: 'mm',
      format: paperFormat,
    });

    const pdfPageWidthMm = pdf.internal.pageSize.getWidth();
    const pdfPageHeightMm = pdf.internal.pageSize.getHeight();

    // Height of one PDF page in canvas pixels
    const pageCanvasHeightPx = Math.floor((canvas.width * pdfPageHeightMm) / pdfPageWidthMm);
    const totalPages = Math.ceil(canvas.height / pageCanvasHeightPx);

    for (let pageIndex = 0; pageIndex < totalPages; pageIndex++) {
      const sourceY = pageIndex * pageCanvasHeightPx;
      const currentSliceHeightPx = Math.min(
        pageCanvasHeightPx,
        canvas.height - sourceY
      );

      if (currentSliceHeightPx <= 0) break;

      // Create a temporary canvas for this specific page slice
      const pageCanvas = document.createElement('canvas');
      pageCanvas.width = canvas.width;
      pageCanvas.height = pageCanvasHeightPx;

      const pageCtx = pageCanvas.getContext('2d');
      if (pageCtx) {
        // Fill white background
        pageCtx.fillStyle = '#ffffff';
        pageCtx.fillRect(0, 0, pageCanvas.width, pageCanvasHeightPx);

        // Draw image slice
        pageCtx.drawImage(
          canvas,
          0,
          sourceY,
          canvas.width,
          currentSliceHeightPx,
          0,
          0,
          canvas.width,
          currentSliceHeightPx
        );

        const pageImgData = pageCanvas.toDataURL('image/jpeg', 0.95);

        if (pageIndex > 0) {
          pdf.addPage();
        }

        // Render page slice onto PDF
        pdf.addImage(
          pageImgData,
          'JPEG',
          0,
          0,
          pdfPageWidthMm,
          pdfPageHeightMm,
          undefined,
          'FAST'
        );
      }

      onProgress?.(60 + Math.floor(((pageIndex + 1) / totalPages) * 35));
    }

    onProgress?.(98);

    const cleanFileName = config.filename.endsWith('.pdf')
      ? config.filename
      : `${config.filename || 'dokumen'}.pdf`;

    pdf.save(cleanFileName);
    onProgress?.(100);
  } finally {
    if (document.body.contains(clone)) {
      document.body.removeChild(clone);
    }
  }
}
