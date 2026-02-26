'use client';

import { useMangaStore } from '@/stores/useMangaStore';

export function PanelNavigation() {
  const panels = useMangaStore((s) => s.panels);
  const currentPanelIndex = useMangaStore((s) => s.currentPanelIndex);
  const setCurrentPanel = useMangaStore((s) => s.setCurrentPanel);

  return (
    <div className="p-4">
      <h2 className="text-sm font-semibold text-gray-600 mb-3">コマ</h2>
      <div className="space-y-2">
        {panels.map((panel, i) => (
          <button
            key={panel.id}
            onClick={() => setCurrentPanel(i)}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
              i === currentPanelIndex
                ? 'bg-[var(--accent)] text-white'
                : 'bg-gray-50 hover:bg-gray-100 text-gray-700'
            }`}
          >
            <span className="font-bold mr-2">{panel.label}</span>
            <span className="text-xs opacity-75">
              {panel.imageDataUrl ? '生成済み' : '未生成'}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
