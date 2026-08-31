import React, { useRef } from 'react';
import { EditorToolbar } from './editor/EditorToolbar';
import { LineNumbers } from './editor/LineNumbers';

interface MarkdownEditorProps {
  content: string;
  onChange: (newContent: string) => void;
  showLineNumbers?: boolean;
}

export const MarkdownEditor: React.FC<MarkdownEditorProps> = ({
  content,
  onChange,
  showLineNumbers = true,
}) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const lineNumbersRef = useRef<HTMLDivElement>(null);

  const insertText = (before: string, after: string = '', defaultSelection: string = '') => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = content.substring(start, end) || defaultSelection;
    const replacement = `${before}${selectedText}${after}`;

    const newContent = content.substring(0, start) + replacement + content.substring(end);
    onChange(newContent);

    // Restore focus and cursor position
    setTimeout(() => {
      textarea.focus();
      const newCursorPos = start + before.length + selectedText.length;
      textarea.setSelectionRange(newCursorPos, newCursorPos);
    }, 0);
  };

  const handleInsertTable = () => {
    const tableTemplate = `\n| Kolom 1 | Kolom 2 | Kolom 3 |\n| :--- | :---: | ---: |\n| Data 1 | Data 2 | Data 3 |\n| Nilai A | Nilai B | Nilai C |\n`;
    insertText(tableTemplate);
  };

  const handleInsertMath = () => {
    insertText('\n$$\n', '\n$$\n', 'f(x) = \\int_{-\\infty}^\\infty e^{-x^2} dx');
  };

  const handleScroll = () => {
    if (textareaRef.current && lineNumbersRef.current) {
      lineNumbersRef.current.scrollTop = textareaRef.current.scrollTop;
    }
  };

  const lines = content.split('\n');

  return (
    <div className="flex flex-col h-full w-full min-h-0 bg-[#0F0F10] border border-[#2A2A2E] rounded overflow-hidden">
      {/* Markdown Toolbar Component */}
      <EditorToolbar
        onInsertText={insertText}
        onInsertTable={handleInsertTable}
        onInsertMath={handleInsertMath}
      />

      {/* Editor Body with optional Line Numbers */}
      <div className="relative flex flex-1 min-h-0 h-full overflow-hidden font-mono text-[13px]">
        {showLineNumbers && (
          <LineNumbers lineCount={lines.length} scrollRef={lineNumbersRef} />
        )}
        <textarea
          ref={textareaRef}
          value={content}
          onChange={(e) => onChange(e.target.value)}
          onScroll={handleScroll}
          placeholder="Tulis atau tempel konten Markdown di sini..."
          className="flex-1 w-full h-full min-h-0 p-4 bg-transparent resize-none outline-hidden text-gray-300 font-mono text-[13px] placeholder:text-gray-600 focus:ring-0 selection:bg-blue-900 selection:text-white overflow-y-auto"
          style={{ lineHeight: '21.125px' }}
          spellCheck={false}
        />
      </div>
    </div>
  );
};
