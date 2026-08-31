import React, { useState, useRef } from 'react';
import { Check, Copy } from 'lucide-react';

interface PreBlockProps {
  children?: React.ReactNode;
  [key: string]: any;
}

export const PreBlock: React.FC<PreBlockProps> = ({ children, ...props }) => {
  const [copied, setCopied] = useState(false);
  const preRef = useRef<HTMLPreElement>(null);

  // Extract language and text from child code element
  let language = '';
  let codeText = '';

  React.Children.forEach(children, (child) => {
    if (React.isValidElement(child)) {
      const className = (child.props as any)?.className || '';
      const match = /language-(\w+)/.exec(className);
      if (match) {
        language = match[1];
      }
      if ((child.props as any)?.children) {
        codeText = String((child.props as any).children).replace(/\n$/, '');
      }
    }
  });

  const handleCopy = async () => {
    const textToCopy = codeText || preRef.current?.innerText || '';
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Gagal menyalin kode', err);
    }
  };

  return (
    <div className="not-prose my-5 rounded-lg border border-[#2A2A2E] bg-[#121214] overflow-hidden shadow-sm">
      {/* Top Header Bar */}
      <div className="flex items-center justify-between px-4 py-2 bg-[#18181B] border-b border-[#2A2A2E] text-xs font-mono select-none">
        <span className="font-semibold uppercase tracking-wider text-gray-300">
          {language || 'KODE'}
        </span>
        <button
          onClick={handleCopy}
          type="button"
          className="copy-code-button flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#27272A] hover:bg-[#3F3F46] text-gray-200 hover:text-white transition-colors cursor-pointer text-xs border border-[#3F3F46]"
          title="Salin kode"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-emerald-400 font-medium">Tersalin!</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5 text-gray-300" />
              <span>Salin</span>
            </>
          )}
        </button>
      </div>

      {/* Code Content */}
      <div className="p-4 overflow-x-auto text-[13px] font-mono text-gray-100 bg-[#121214] leading-relaxed">
        <pre ref={preRef} className="!bg-transparent !p-0 !m-0 font-mono" {...props}>
          {children}
        </pre>
      </div>
    </div>
  );
};
