import { saveAs } from 'file-saver';
import { ExportConfig } from '../types';

/**
 * Exports rendered HTML with embedded styling as a standalone .html file.
 */
export function exportStandaloneHtml(
  elementId: string,
  title: string,
  config: ExportConfig
): void {
  const element = document.getElementById(elementId);
  if (!element) return;

  const contentHtml = element.innerHTML;

  const fullHtml = `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title || 'Dokumen Markdown'}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Fira+Code:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
  <style>
    body {
      font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      line-height: 1.7;
      color: #1e293b;
      background-color: #f8fafc;
      margin: 0;
      padding: 40px 20px;
    }
    .document-container {
      max-width: 860px;
      margin: 0 auto;
      background: #ffffff;
      padding: 48px 56px;
      border-radius: 12px;
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03);
      border: 1px solid #e2e8f0;
    }
    h1, h2, h3, h4, h5, h6 {
      color: #0f172a;
      font-weight: 700;
      line-height: 1.3;
      margin-top: 1.8em;
      margin-bottom: 0.6em;
    }
    h1 { font-size: 2.25rem; border-bottom: 2px solid #e2e8f0; padding-bottom: 0.3em; margin-top: 0.5em; }
    h2 { font-size: 1.75rem; border-bottom: 1px solid #e2e8f0; padding-bottom: 0.25em; }
    h3 { font-size: 1.35rem; }
    p { margin: 1em 0; }
    a { color: #2563eb; text-decoration: underline; }
    ul, ol { padding-left: 1.6em; margin: 1em 0; }
    li { margin-bottom: 0.4em; }
    blockquote {
      margin: 1.5em 0;
      padding: 12px 20px;
      background-color: #f1f5f9;
      border-left: 4px solid #3b82f6;
      border-radius: 4px;
      color: #334155;
      font-style: italic;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 1.5em 0;
      font-size: 0.95em;
    }
    th, td {
      border: 1px solid #cbd5e1;
      padding: 10px 14px;
      text-align: left;
    }
    th {
      background-color: #f1f5f9;
      font-weight: 600;
      color: #0f172a;
    }
    tr:nth-child(even) td {
      background-color: #f8fafc;
    }
    pre {
      background-color: #0f172a;
      color: #f8fafc;
      padding: 16px 20px;
      border-radius: 8px;
      overflow-x: auto;
      font-family: 'Fira Code', monospace;
      font-size: 0.9em;
      margin: 1.5em 0;
    }
    code {
      font-family: 'Fira Code', monospace;
      background-color: #f1f5f9;
      color: #dc2626;
      padding: 2px 6px;
      border-radius: 4px;
      font-size: 0.88em;
    }
    pre code {
      background: none;
      color: inherit;
      padding: 0;
    }
    hr {
      border: 0;
      border-top: 1px solid #e2e8f0;
      margin: 2em 0;
    }
    .copy-code-button { display: none !important; }
  </style>
</head>
<body>
  <div class="document-container">
    ${contentHtml}
  </div>
</body>
</html>`;

  const blob = new Blob([fullHtml], { type: 'text/html;charset=utf-8' });
  const cleanFileName = config.filename.endsWith('.html')
    ? config.filename
    : `${config.filename || 'document'}.html`;

  saveAs(blob, cleanFileName);
}

/**
 * Save raw markdown content as .md file.
 */
export function exportRawMarkdown(content: string, filename: string): void {
  const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
  const cleanFileName = filename.endsWith('.md') ? filename : `${filename || 'document'}.md`;
  saveAs(blob, cleanFileName);
}

/**
 * Copy formatted Rich Text to clipboard for direct pasting into Google Docs / MS Word.
 */
export async function copyFormattedRichText(elementId: string): Promise<boolean> {
  const element = document.getElementById(elementId);
  if (!element) return false;

  try {
    const htmlContent = element.innerHTML;
    const plainText = element.innerText;

    if (navigator.clipboard && window.ClipboardItem) {
      const blobHtml = new Blob([htmlContent], { type: 'text/html' });
      const blobText = new Blob([plainText], { type: 'text/plain' });
      await navigator.clipboard.write([
        new ClipboardItem({
          'text/html': blobHtml,
          'text/plain': blobText,
        }),
      ]);
      return true;
    } else {
      await navigator.clipboard.writeText(plainText);
      return true;
    }
  } catch (err) {
    console.error('Failed to copy rich text:', err);
    return false;
  }
}
