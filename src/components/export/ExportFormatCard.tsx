import React from 'react';

interface PrimaryExportCardProps {
  icon: React.ReactNode;
  title: string;
  badge?: string;
  badgeColor?: string;
  description: string;
  actionText: string;
  actionIcon: React.ReactNode;
  onClick: () => void;
  disabled?: boolean;
  accentBorderColor?: string;
}

export const PrimaryExportCard: React.FC<PrimaryExportCardProps> = ({
  icon,
  title,
  badge,
  badgeColor = 'bg-blue-600',
  description,
  actionText,
  actionIcon,
  onClick,
  disabled = false,
  accentBorderColor = 'border-blue-500/50 hover:border-blue-400',
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`group relative flex flex-col p-4 rounded border bg-[#121214] text-left transition-all cursor-pointer disabled:opacity-50 ${accentBorderColor}`}
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2 text-blue-400 font-medium text-xs">
          {icon}
          <span>{title}</span>
        </div>
        {badge && (
          <span className={`px-1.5 py-0.5 rounded text-[10px] font-medium text-white ${badgeColor}`}>
            {badge}
          </span>
        )}
      </div>
      <p className="text-xs text-gray-400 leading-relaxed mb-3">
        {description}
      </p>
      <div className="mt-auto flex items-center gap-1 text-xs font-medium text-blue-400 group-hover:translate-x-0.5 transition-transform">
        <span>{actionText}</span>
        {actionIcon}
      </div>
    </button>
  );
};

interface SecondaryExportButtonProps {
  icon: React.ReactNode;
  label: string;
  description: string;
  onClick: () => void;
  disabled?: boolean;
}

export const SecondaryExportButton: React.FC<SecondaryExportButtonProps> = ({
  icon,
  label,
  description,
  onClick,
  disabled = false,
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="p-3 rounded border border-[#2A2A2E] hover:border-[#3A3A40] hover:bg-[#1A1A1C] bg-[#121214] text-left transition-all flex flex-col gap-1 cursor-pointer disabled:opacity-50"
    >
      <div className="flex items-center gap-1.5 text-[#E0E0E0] font-medium text-xs">
        {icon}
        <span>{label}</span>
      </div>
      <span className="text-[11px] text-gray-500">{description}</span>
    </button>
  );
};
