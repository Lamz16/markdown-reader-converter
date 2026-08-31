import React from 'react';

interface ZenModeExitButtonProps {
  isZenMode: boolean;
  onExit: () => void;
}

export const ZenModeExitButton: React.FC<ZenModeExitButtonProps> = ({
  isZenMode,
  onExit,
}) => {
  if (!isZenMode) return null;

  return (
    <button
      type="button"
      onClick={onExit}
      className="fixed bottom-6 right-6 z-50 px-4 py-2 bg-[#161618] hover:bg-[#2A2A2E] text-white rounded text-xs font-semibold shadow-lg border border-[#2A2A2E] transition-all no-print cursor-pointer"
    >
      Keluar Zen Mode (Esc)
    </button>
  );
};
