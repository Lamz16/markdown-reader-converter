import React from 'react';

interface CodeBlockProps {
  node?: any;
  inline?: boolean;
  className?: string;
  children?: React.ReactNode;
  [key: string]: any;
}

export const CodeBlock: React.FC<CodeBlockProps> = ({
  node,
  inline,
  className,
  children,
  ...props
}) => {
  const isBlock = className?.includes('language-') || className?.includes('hljs') || node?.properties?.className?.length > 0;

  if (isBlock) {
    return (
      <code className={`${className || ''} font-mono`} {...props}>
        {children}
      </code>
    );
  }

  return (
    <code
      className="px-1.5 py-0.5 mx-0.5 rounded font-mono text-[0.875em] bg-current/10 text-rose-600 dark:text-rose-400 font-medium border border-current/15 align-baseline break-all"
      {...props}
    >
      {children}
    </code>
  );
};
