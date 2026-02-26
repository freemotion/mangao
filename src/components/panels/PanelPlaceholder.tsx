'use client';

import { PanelLabel } from '@/types/manga';

interface Props {
  label: PanelLabel;
  backgroundColor?: string;
}

export function PanelPlaceholder({ label, backgroundColor }: Props) {
  const isWhite = !backgroundColor || backgroundColor === '#ffffff';

  return (
    <div
      className={`w-full h-full flex flex-col items-center justify-center ${isWhite ? 'bg-gray-100' : ''}`}
      style={!isWhite ? { backgroundColor } : undefined}
    >
      <span className="text-4xl mb-2 text-gray-400">{label}</span>
      <span className="text-xs text-gray-400">シーンを入力して生成</span>
    </div>
  );
}
