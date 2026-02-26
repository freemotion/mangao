'use client';

import { Panel } from '@/types/manga';
import { PanelPlaceholder } from './PanelPlaceholder';
import { BubbleLayer } from '@/components/bubbles/BubbleLayer';
import { useMangaStore } from '@/stores/useMangaStore';

interface Props {
  panel: Panel;
  isActive: boolean;
}

export function PanelFrame({ panel, isActive }: Props) {
  const setCurrentPanel = useMangaStore((s) => s.setCurrentPanel);

  return (
    <div
      onClick={() => setCurrentPanel(panel.index)}
      className={`relative aspect-[4/3] w-full border-2 rounded-lg overflow-hidden cursor-pointer transition-all ${
        isActive
          ? 'border-[var(--accent)] shadow-lg ring-2 ring-[var(--accent)]/20'
          : 'border-gray-200 hover:border-gray-300'
      }`}
      style={{ backgroundColor: panel.backgroundColor }}
    >
      {/* Panel label */}
      <div className="absolute top-2 left-2 z-10 bg-black/60 text-white text-xs px-2 py-0.5 rounded" data-export-ignore>
        {panel.label}
      </div>

      {/* Image or placeholder */}
      {panel.imageDataUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={panel.imageDataUrl}
          alt={`コマ ${panel.label}`}
          className="w-full h-full object-cover"
        />
      ) : (
        <PanelPlaceholder label={panel.label} backgroundColor={panel.backgroundColor} />
      )}

      {/* Loading overlay */}
      {panel.isGenerating && (
        <div className="absolute inset-0 bg-white/70 flex items-center justify-center z-20">
          <div className="w-8 h-8 border-3 border-[var(--accent)] border-t-transparent rounded-full animate-spin" />
        </div>
      )}

      {/* Speech bubbles */}
      <BubbleLayer panelIndex={panel.index} bubbles={panel.bubbles} />
    </div>
  );
}
