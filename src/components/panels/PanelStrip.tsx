'use client';

import { useMangaStore } from '@/stores/useMangaStore';
import { PanelFrame } from './PanelFrame';
import { ExportButton } from '@/components/export/ExportButton';

export function PanelStrip() {
  const panels = useMangaStore((s) => s.panels);
  const currentPanelIndex = useMangaStore((s) => s.currentPanelIndex);
  const title = useMangaStore((s) => s.title);
  const stripBackground = useMangaStore((s) => s.stripBackground);

  return (
    <div className="flex flex-col items-center gap-1 max-w-md w-full">
      {/* Panel strip for export */}
      <div
        id="manga-strip"
        className="flex flex-col gap-1 w-full p-3 rounded-xl shadow-sm"
        style={{ backgroundColor: stripBackground }}
      >
        {/* Title area */}
        {title && (
          <div className="text-center mb-1 pb-2 border-b-2 border-current/10">
            <h2 className="text-xl font-extrabold tracking-wide">{title}</h2>
          </div>
        )}

        {panels.map((panel) => (
          <PanelFrame
            key={panel.id}
            panel={panel}
            isActive={panel.index === currentPanelIndex}
          />
        ))}
      </div>

      {/* Export */}
      <div className="mt-4" data-export-ignore>
        <ExportButton />
      </div>
    </div>
  );
}
