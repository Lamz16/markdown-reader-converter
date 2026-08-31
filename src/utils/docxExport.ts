import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  Table,
  TableRow,
  TableCell,
  WidthType,
  BorderStyle,
  AlignmentType,
  ShadingType,
  convertInchesToTwip,
  ExternalHyperlink,
  Footer,
  PageNumber,
} from 'docx';
import { saveAs } from 'file-saver';
import { ExportConfig } from '../types';

interface InlineToken {
  type: 'text' | 'bold' | 'italic' | 'code' | 'strike' | 'link';
  text: string;
  url?: string;
}

/**
 * Tokenize markdown inline text into formatting tokens (bold, italic, code, strike, links).
 */
function parseInlineMarkdown(text: string): InlineToken[] {
  if (!text) return [];

  const tokens: InlineToken[] = [];
  // Regex for inline patterns: bold-italic, bold, italic, inline code, strike, links
  const pattern = /(\*\*\*([^*]+)\*\*\*|\*\*([^*]+)\*\*|\*([^*]+)\*|__([^_]+)__|___([^_]+)___|_([^_]+)_|`([^`]+)`|~~([^~]+)~~|\[([^\]]+)\]\(([^)]+)\))/g;
  
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({
        type: 'text',
        text: text.substring(lastIndex, match.index),
      });
    }

    const fullMatch = match[0];
    if (fullMatch.startsWith('***') || fullMatch.startsWith('___')) {
      const inner = match[2] || match[6] || '';
      tokens.push({ type: 'bold', text: inner });
      tokens.push({ type: 'italic', text: inner });
    } else if (fullMatch.startsWith('**') || fullMatch.startsWith('__')) {
      tokens.push({ type: 'bold', text: match[3] || match[5] || '' });
    } else if (fullMatch.startsWith('*') || fullMatch.startsWith('_')) {
      tokens.push({ type: 'italic', text: match[4] || match[7] || '' });
    } else if (fullMatch.startsWith('`')) {
      tokens.push({ type: 'code', text: match[8] || '' });
    } else if (fullMatch.startsWith('~~')) {
      tokens.push({ type: 'strike', text: match[9] || '' });
    } else if (fullMatch.startsWith('[')) {
      tokens.push({
        type: 'link',
        text: match[10] || '',
        url: match[11] || '',
      });
    }

    lastIndex = match.index + fullMatch.length;
  }

  if (lastIndex < text.length) {
    tokens.push({
      type: 'text',
      text: text.substring(lastIndex),
    });
  }

  return tokens;
}

/**
 * Convert inline tokens into docx TextRuns or Hyperlinks.
 */
function createRunsFromInlineTokens(
  tokens: InlineToken[],
  defaultFontSize: number = 22
): (TextRun | ExternalHyperlink)[] {
  const runs: (TextRun | ExternalHyperlink)[] = [];

  for (const token of tokens) {
    if (token.type === 'link' && token.url) {
      runs.push(
        new ExternalHyperlink({
          children: [
            new TextRun({
              text: token.text,
              color: '2563EB', // Blue-600
              underline: {},
              size: defaultFontSize,
            }),
          ],
          link: token.url,
        })
      );
    } else {
      runs.push(
        new TextRun({
          text: token.text,
          bold: token.type === 'bold',
          italics: token.type === 'italic',
          strike: token.type === 'strike',
          font: token.type === 'code' ? 'Courier New' : 'Calibri',
          color: token.type === 'code' ? 'DC2626' : undefined,
          shading:
            token.type === 'code'
              ? { fill: 'F1F5F9', type: ShadingType.CLEAR, color: 'auto' }
              : undefined,
          size: defaultFontSize,
        })
      );
    }
  }

  return runs;
}

/**
 * Generate a native .docx document from Markdown text with full multi-page support and headers/footers.
 */
export async function exportMarkdownToDocx(
  markdown: string,
  config: ExportConfig
): Promise<void> {
  const lines = markdown.split(/\r?\n/);
  const docElements: (Paragraph | Table)[] = [];
  const baseSize = config.fontSize ? config.fontSize * 2 : 22; // half-points in docx

  let inCodeBlock = false;
  let codeBlockLines: string[] = [];
  let inTable = false;
  let tableRowsRaw: string[][] = [];

  const flushTable = () => {
    if (tableRowsRaw.length === 0) return;

    // Filter out markdown separator line (e.g. |---|---|)
    const validRows = tableRowsRaw.filter((row) => {
      const rowStr = row.join('');
      return !/^[\s\-:|]+$/.test(rowStr);
    });

    if (validRows.length === 0) {
      tableRowsRaw = [];
      inTable = false;
      return;
    }

    const colCount = Math.max(...validRows.map((r) => r.length));
    const cellWidthPercent = Math.floor(100 / (colCount || 1));

    const rows = validRows.map((rowCells, rowIndex) => {
      const isHeader = rowIndex === 0;
      const cells: TableCell[] = [];

      for (let i = 0; i < colCount; i++) {
        const cellText = rowCells[i] ? rowCells[i].trim() : '';
        const inlineTokens = parseInlineMarkdown(cellText);
        const runs = createRunsFromInlineTokens(inlineTokens, baseSize - 2);

        cells.push(
          new TableCell({
            width: { size: cellWidthPercent, type: WidthType.PERCENTAGE },
            shading: isHeader
              ? { fill: 'E2E8F0', type: ShadingType.CLEAR, color: 'auto' }
              : rowIndex % 2 === 1
              ? { fill: 'F8FAFC', type: ShadingType.CLEAR, color: 'auto' }
              : undefined,
            borders: {
              top: { style: BorderStyle.SINGLE, size: 4, color: 'CBD5E1' },
              bottom: {
                style: BorderStyle.SINGLE,
                size: isHeader ? 8 : 4,
                color: isHeader ? '94A3B8' : 'CBD5E1',
              },
              left: { style: BorderStyle.SINGLE, size: 4, color: 'CBD5E1' },
              right: { style: BorderStyle.SINGLE, size: 4, color: 'CBD5E1' },
            },
            children: [
              new Paragraph({
                children:
                  runs.length > 0
                    ? runs
                    : [new TextRun({ text: '', size: baseSize - 2 })],
                alignment: isHeader ? AlignmentType.CENTER : AlignmentType.LEFT,
                spacing: { before: 80, after: 80 },
              }),
            ],
          })
        );
      }

      return new TableRow({
        children: cells,
        tableHeader: isHeader,
        cantSplit: true,
      });
    });

    docElements.push(
      new Table({
        rows,
        width: { size: 100, type: WidthType.PERCENTAGE },
      })
    );

    docElements.push(new Paragraph({ spacing: { after: 180 } }));
    tableRowsRaw = [];
    inTable = false;
  };

  const flushCodeBlock = () => {
    if (codeBlockLines.length === 0) return;

    for (let i = 0; i < codeBlockLines.length; i++) {
      const codeLine = codeBlockLines[i];
      docElements.push(
        new Paragraph({
          children: [
            new TextRun({
              text: codeLine || ' ',
              font: 'Courier New',
              size: baseSize - 4,
              color: '1E293B',
            }),
          ],
          shading: { fill: 'F1F5F9', type: ShadingType.CLEAR, color: 'auto' },
          border: {
            left: { style: BorderStyle.SINGLE, size: 12, color: '3B82F6' },
          },
          indent: { left: convertInchesToTwip(0.2) },
          spacing: {
            before: i === 0 ? 100 : 20,
            after: i === codeBlockLines.length - 1 ? 100 : 20,
          },
        })
      );
    }

    docElements.push(new Paragraph({ spacing: { after: 120 } }));
    codeBlockLines = [];
    inCodeBlock = false;
  };

  for (let i = 0; i < lines.length; i++) {
    const rawLine = lines[i];
    const trimmed = rawLine.trim();

    // Code blocks delimiter
    if (trimmed.startsWith('```')) {
      if (inCodeBlock) {
        flushCodeBlock();
      } else {
        if (inTable) flushTable();
        inCodeBlock = true;
      }
      continue;
    }

    if (inCodeBlock) {
      codeBlockLines.push(rawLine);
      continue;
    }

    // Tables delimiter
    if (trimmed.startsWith('|') && trimmed.endsWith('|')) {
      inTable = true;
      const cells = trimmed
        .slice(1, -1)
        .split('|')
        .map((c) => c.trim());
      tableRowsRaw.push(cells);
      continue;
    } else if (inTable) {
      flushTable();
    }

    // Empty lines
    if (trimmed === '') {
      continue;
    }

    // Horizontal Rule
    if (/^(---+|\*\*\*+|___+)$/.test(trimmed)) {
      docElements.push(
        new Paragraph({
          border: {
            bottom: { style: BorderStyle.SINGLE, size: 6, color: 'E2E8F0' },
          },
          spacing: { before: 180, after: 180 },
        })
      );
      continue;
    }

    // Headings
    const headingMatch = rawLine.match(/^(#{1,6})\s+(.+)$/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const text = headingMatch[2];
      const tokens = parseInlineMarkdown(text);

      let headingLevel: (typeof HeadingLevel)[keyof typeof HeadingLevel] =
        HeadingLevel.HEADING_1;
      let headingSize = baseSize + 12;
      let spacingBefore = 240;
      let spacingAfter = 120;
      let fontColor = '0F172A';

      if (level === 1) {
        headingLevel = HeadingLevel.HEADING_1;
        headingSize = baseSize + 14;
        spacingBefore = 320;
        spacingAfter = 160;
        fontColor = '0F172A';
      } else if (level === 2) {
        headingLevel = HeadingLevel.HEADING_2;
        headingSize = baseSize + 8;
        spacingBefore = 260;
        spacingAfter = 120;
        fontColor = '1E293B';
      } else if (level === 3) {
        headingLevel = HeadingLevel.HEADING_3;
        headingSize = baseSize + 4;
        spacingBefore = 200;
        spacingAfter = 80;
        fontColor = '334155';
      } else if (level === 4) {
        headingLevel = HeadingLevel.HEADING_4;
        headingSize = baseSize + 2;
        spacingBefore = 160;
        spacingAfter = 60;
      } else {
        headingLevel = HeadingLevel.HEADING_5;
        headingSize = baseSize;
        spacingBefore = 120;
        spacingAfter = 40;
      }

      const runs = tokens.map(
        (t) =>
          new TextRun({
            text: t.text,
            bold: true,
            size: headingSize,
            color: fontColor,
            font: 'Calibri',
          })
      );

      docElements.push(
        new Paragraph({
          heading: headingLevel,
          children: runs,
          spacing: { before: spacingBefore, after: spacingAfter },
          keepNext: true, // Prevents orphan headings across pages in Word
        })
      );
      continue;
    }

    // Blockquote or Callout
    if (rawLine.startsWith('>')) {
      const quoteText = rawLine.replace(/^>\s*/, '').trim();
      const isCallout = quoteText.startsWith('[!');
      const cleanQuote = isCallout
        ? quoteText.replace(/^\[![^\]]+\]\s*/, '')
        : quoteText;
      const tokens = parseInlineMarkdown(cleanQuote);
      const runs = createRunsFromInlineTokens(tokens, baseSize);

      runs.forEach((r) => {
        if (r instanceof TextRun) {
          (r as any).italics = true;
        }
      });

      docElements.push(
        new Paragraph({
          children: runs,
          indent: { left: convertInchesToTwip(0.3) },
          border: {
            left: { style: BorderStyle.SINGLE, size: 16, color: '3B82F6' },
          },
          shading: { fill: 'F8FAFC', type: ShadingType.CLEAR, color: 'auto' },
          spacing: { before: 80, after: 80 },
        })
      );
      continue;
    }

    // Task List Items
    const taskMatch = rawLine.match(/^(\s*)[-*+]\s+\[([ xX])\]\s+(.+)$/);
    if (taskMatch) {
      const isChecked = taskMatch[2].toLowerCase() === 'x';
      const taskText = taskMatch[3];
      const tokens = parseInlineMarkdown(taskText);
      const runs = createRunsFromInlineTokens(tokens, baseSize);

      const checkSymbol = isChecked ? '☑ ' : '☐ ';
      docElements.push(
        new Paragraph({
          children: [
            new TextRun({
              text: checkSymbol,
              bold: true,
              color: isChecked ? '16A34A' : '64748B',
              size: baseSize,
            }),
            ...runs,
          ],
          indent: { left: convertInchesToTwip(0.25) },
          spacing: { before: 40, after: 40 },
        })
      );
      continue;
    }

    // Bullet List Items
    const bulletMatch = rawLine.match(/^(\s*)[-*+]\s+(.+)$/);
    if (bulletMatch) {
      const indentLevel = Math.min(
        Math.floor((bulletMatch[1] || '').length / 2),
        3
      );
      const listText = bulletMatch[2];
      const tokens = parseInlineMarkdown(listText);
      const runs = createRunsFromInlineTokens(tokens, baseSize);

      docElements.push(
        new Paragraph({
          children: [
            new TextRun({ text: '•  ', bold: true, size: baseSize }),
            ...runs,
          ],
          indent: { left: convertInchesToTwip(0.25 + indentLevel * 0.2) },
          spacing: { before: 40, after: 40 },
        })
      );
      continue;
    }

    // Numbered List Items
    const numberMatch = rawLine.match(/^(\s*)(\d+)\.\s+(.+)$/);
    if (numberMatch) {
      const listNum = numberMatch[2];
      const listText = numberMatch[3];
      const tokens = parseInlineMarkdown(listText);
      const runs = createRunsFromInlineTokens(tokens, baseSize);

      docElements.push(
        new Paragraph({
          children: [
            new TextRun({ text: `${listNum}. `, bold: true, size: baseSize }),
            ...runs,
          ],
          indent: { left: convertInchesToTwip(0.25) },
          spacing: { before: 40, after: 40 },
        })
      );
      continue;
    }

    // Standard Paragraph
    const tokens = parseInlineMarkdown(rawLine);
    const runs = createRunsFromInlineTokens(tokens, baseSize);

    docElements.push(
      new Paragraph({
        children:
          runs.length > 0 ? runs : [new TextRun({ text: ' ', size: baseSize })],
        spacing: { before: 40, after: 80, line: 360 }, // 1.5 line height
      })
    );
  }

  // Final flushes if document ended inside table or code block
  if (inTable) flushTable();
  if (inCodeBlock) flushCodeBlock();

  // Create docx Document with automatic pagination and page footer
  const doc = new Document({
    sections: [
      {
        properties: {
          page: {
            margin: {
              top: convertInchesToTwip(1),
              right: convertInchesToTwip(1),
              bottom: convertInchesToTwip(1),
              left: convertInchesToTwip(1),
            },
          },
        },
        footers: {
          default: new Footer({
            children: [
              new Paragraph({
                alignment: AlignmentType.RIGHT,
                children: [
                  new TextRun({
                    text: 'Halaman ',
                    size: 18,
                    color: '64748B',
                    font: 'Calibri',
                  }),
                  new TextRun({
                    children: [PageNumber.CURRENT],
                    size: 18,
                    color: '64748B',
                    font: 'Calibri',
                  }),
                  new TextRun({
                    text: ' dari ',
                    size: 18,
                    color: '64748B',
                    font: 'Calibri',
                  }),
                  new TextRun({
                    children: [PageNumber.TOTAL_PAGES],
                    size: 18,
                    color: '64748B',
                    font: 'Calibri',
                  }),
                ],
              }),
            ],
          }),
        },
        children: docElements,
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  const cleanFileName = config.filename.endsWith('.docx')
    ? config.filename
    : `${config.filename || 'dokumen'}.docx`;

  saveAs(blob, cleanFileName);
}
