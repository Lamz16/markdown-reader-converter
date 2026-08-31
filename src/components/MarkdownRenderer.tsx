import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import rehypeHighlight from 'rehype-highlight';
import { slugify } from '../utils/markdownParser';
import { ReaderSettings } from '../types';
import { CodeBlock } from './renderer/CodeBlock';
import { PreBlock } from './renderer/PreBlock';
import { CalloutBlock } from './renderer/CalloutBlock';
import {
  CustomTable,
  CustomThead,
  CustomTh,
  CustomTd,
} from './renderer/TableBlock';
import { CustomLink } from './renderer/LinkBlock';
import { CustomImage } from './renderer/ImageBlock';
import { CustomInput } from './renderer/TaskCheckbox';

interface MarkdownRendererProps {
  content: string;
  settings: ReaderSettings;
  elementId?: string;
}

export const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({
  content,
  settings,
  elementId = 'printable-document',
}) => {
  const getFontClass = () => {
    switch (settings.fontFamily) {
      case 'serif':
        return 'font-reader-serif';
      case 'mono':
        return 'font-reader-mono';
      case 'sans':
      default:
        return 'font-reader-sans';
    }
  };

  const getWidthClass = () => {
    switch (settings.contentWidth) {
      case 'narrow':
        return 'max-w-2xl';
      case 'wide':
        return 'max-w-5xl';
      case 'full':
        return 'max-w-none';
      case 'medium':
      default:
        return 'max-w-3xl';
    }
  };

  const getThemeClass = () => {
    switch (settings.theme) {
      case 'sepia':
        return 'bg-[#FBF0D9] text-[#433422] border-[#E2D4B8] shadow-sm';
      case 'midnight':
        return 'bg-black text-[#E0E0E0] border-[#2A2A2E] shadow-none';
      case 'dark':
        return 'bg-[#161618] text-[#E0E0E0] border-[#2A2A2E] shadow-none';
      case 'light':
      default:
        return 'bg-white text-slate-800 border-slate-200 shadow-sm';
    }
  };

  return (
    <div
      id={elementId}
      className={`markdown-body w-full mx-auto transition-all duration-200 rounded border p-6 md:p-10 lg:p-12 ${getWidthClass()} ${getFontClass()} ${getThemeClass()}`}
      style={{
        fontSize: `${settings.fontSize}px`,
        lineHeight: settings.lineHeight,
      }}
    >
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[rehypeKatex, rehypeHighlight]}
        components={{
          h1: ({ children, ...props }) => {
            const text = String(children);
            const id = slugify(text);
            return (
              <h1
                id={id}
                className="text-3xl md:text-4xl font-bold tracking-tight mt-8 mb-4 pb-2 border-b border-current/15 scroll-mt-20"
                {...props}
              >
                {children}
              </h1>
            );
          },
          h2: ({ children, ...props }) => {
            const text = String(children);
            const id = slugify(text);
            return (
              <h2
                id={id}
                className="text-2xl md:text-3xl font-bold tracking-tight mt-7 mb-3.5 pb-1.5 border-b border-current/15 scroll-mt-20"
                {...props}
              >
                {children}
              </h2>
            );
          },
          h3: ({ children, ...props }) => {
            const text = String(children);
            const id = slugify(text);
            return (
              <h3
                id={id}
                className="text-xl md:text-2xl font-semibold tracking-tight mt-6 mb-2.5 scroll-mt-20"
                {...props}
              >
                {children}
              </h3>
            );
          },
          h4: ({ children, ...props }) => (
            <h4
              className="text-lg font-semibold mt-5 mb-2"
              {...props}
            >
              {children}
            </h4>
          ),
          p: ({ children, ...props }) => (
            <p className="my-3.5 leading-relaxed opacity-90" {...props}>
              {children}
            </p>
          ),
          ul: ({ children, ...props }) => (
            <ul className="list-disc pl-6 my-3.5 space-y-1.5 opacity-90" {...props}>
              {children}
            </ul>
          ),
          ol: ({ children, ...props }) => (
            <ol className="list-decimal pl-6 my-3.5 space-y-1.5 opacity-90" {...props}>
              {children}
            </ol>
          ),
          li: ({ children, ...props }) => (
            <li className="leading-relaxed" {...props}>
              {children}
            </li>
          ),
          table: CustomTable,
          thead: CustomThead,
          th: CustomTh,
          td: CustomTd,
          blockquote: CalloutBlock,
          pre: PreBlock,
          code: CodeBlock,
          hr: ({ ...props }) => (
            <hr className="my-8 border-t border-current/15" {...props} />
          ),
          a: CustomLink,
          img: CustomImage,
          input: CustomInput,
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
};
