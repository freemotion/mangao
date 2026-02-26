'use client';

import { useState } from 'react';
import { useMangaStore } from '@/stores/useMangaStore';
import { exportMangaPng } from '@/lib/exportManga';

export function ExportButton() {
  const title = useMangaStore((s) => s.title);
  const panels = useMangaStore((s) => s.panels);
  const [exporting, setExporting] = useState(false);

  const hasAnyImage = panels.some((p) => p.imageDataUrl);

  const handleExport = async () => {
    setExporting(true);
    try {
      await exportMangaPng(title);
    } catch (err) {
      console.error('Export failed:', err);
    } finally {
      setExporting(false);
    }
  };

  return (
    <button
      onClick={handleExport}
      disabled={!hasAnyImage || exporting}
      className="px-6 py-2.5 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700 disabled:opacity-40 transition-colors"
    >
      {exporting ? 'エクスポート中...' : 'PNGでダウンロード'}
    </button>
  );
}
