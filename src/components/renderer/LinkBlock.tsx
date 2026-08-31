import React from 'react';
import { ExternalLink } from 'lucide-react';

interface CustomLinkProps {
  href?: string;
  children?: React.ReactNode;
  [key: string]: any;
}

export const CustomLink: React.FC<CustomLinkProps> = ({ href, children, ...props }) => {
  const isExternal = href?.startsWith('http://') || href?.startsWith('https://');

  return (
    <a
      href={href}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      className="inline-flex items-center gap-0.5 text-blue-600 dark:text-blue-400 hover:underline underline-offset-3 font-medium transition-colors"
      {...props}
    >
      <span>{children}</span>
      {isExternal && <ExternalLink className="w-3 h-3 inline-block shrink-0 opacity-70" />}
    </a>
  );
};
