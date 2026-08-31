import React from 'react';
import { Info, AlertTriangle, Lightbulb, AlertCircle } from 'lucide-react';

interface CalloutBlockProps {
  children?: React.ReactNode;
}

export const CalloutBlock: React.FC<CalloutBlockProps> = ({ children }) => {
  const childrenArray = React.Children.toArray(children);
  const firstChild = childrenArray[0];

  let isCallout = false;
  let calloutType: 'note' | 'tip' | 'warning' | 'important' = 'note';

  if (firstChild && React.isValidElement(firstChild)) {
    const textContent = String((firstChild.props as any)?.children || '');
    if (textContent.includes('[!NOTE]')) {
      isCallout = true;
      calloutType = 'note';
    } else if (textContent.includes('[!TIP]')) {
      isCallout = true;
      calloutType = 'tip';
    } else if (textContent.includes('[!WARNING]')) {
      isCallout = true;
      calloutType = 'warning';
    } else if (textContent.includes('[!IMPORTANT]')) {
      isCallout = true;
      calloutType = 'important';
    }
  }

  if (isCallout) {
    const config = {
      note: {
        bg: 'bg-blue-500/10',
        border: 'border-blue-500',
        icon: <Info className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />,
        title: 'CATATAN',
        titleColor: 'text-blue-500 font-semibold',
      },
      tip: {
        bg: 'bg-emerald-500/10',
        border: 'border-emerald-500',
        icon: <Lightbulb className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />,
        title: 'TIPS',
        titleColor: 'text-emerald-500 font-semibold',
      },
      warning: {
        bg: 'bg-amber-500/10',
        border: 'border-amber-500',
        icon: <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />,
        title: 'PERINGATAN',
        titleColor: 'text-amber-500 font-semibold',
      },
      important: {
        bg: 'bg-purple-500/10',
        border: 'border-purple-500',
        icon: <AlertCircle className="w-4 h-4 text-purple-500 shrink-0 mt-0.5" />,
        title: 'PENTING',
        titleColor: 'text-purple-500 font-semibold',
      },
    }[calloutType];

    return (
      <div className={`my-4 p-4 rounded border-l-4 ${config.border} ${config.bg}`}>
        <div className="flex items-center gap-2 mb-1.5">
          {config.icon}
          <span className={`text-xs uppercase tracking-wider ${config.titleColor}`}>
            {config.title}
          </span>
        </div>
        <div className="text-sm pl-6 opacity-90 leading-relaxed [&>p]:my-1">
          {children}
        </div>
      </div>
    );
  }

  return (
    <blockquote className="my-5 pl-4 py-2 border-l-4 border-current/30 italic opacity-90 bg-current/5 rounded-r">
      {children}
    </blockquote>
  );
};
