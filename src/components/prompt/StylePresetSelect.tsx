'use client';

import { useMangaStore } from '@/stores/useMangaStore';
import { ART_STYLES } from '@/constants/styles';

export function StylePresetSelect() {
  const selectedStyleId = useMangaStore((s) => s.selectedStyleId);
  const setSelectedStyle = useMangaStore((s) => s.setSelectedStyle);

  return (
    <select
      value={selectedStyleId}
      onChange={(e) => setSelectedStyle(e.target.value as typeof selectedStyleId)}
      className="text-sm border border-gray-300 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
    >
      {ART_STYLES.map((style) => (
        <option key={style.id} value={style.id}>
          {style.label}
        </option>
      ))}
    </select>
  );
}
