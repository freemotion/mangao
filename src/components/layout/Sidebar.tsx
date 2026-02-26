'use client';

import { useMangaStore } from '@/stores/useMangaStore';
import { CharacterList } from '@/components/characters/CharacterList';
import { PanelNavigation } from '@/components/panels/PanelNavigation';
import { STRIP_BACKGROUND_PRESETS } from '@/constants/defaults';

export function Sidebar() {
  const title = useMangaStore((s) => s.title);
  const setTitle = useMangaStore((s) => s.setTitle);
  const stripBackground = useMangaStore((s) => s.stripBackground);
  const setStripBackground = useMangaStore((s) => s.setStripBackground);

  return (
    <aside className="hidden md:flex flex-col h-full border-r border-[var(--border)] bg-[var(--sidebar-bg)] overflow-y-auto">
      <div className="p-4 border-b border-[var(--border)]">
        <h1 className="text-lg font-bold mb-2">4コマ漫画メーカー</h1>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="タイトルを入力..."
          className="w-full text-sm border border-gray-300 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
        />
      </div>

      {/* Strip background color */}
      <div className="p-4 border-b border-[var(--border)]">
        <h3 className="text-xs font-semibold text-gray-500 mb-2">ストリップ背景色</h3>
        <div className="flex gap-2">
          {STRIP_BACKGROUND_PRESETS.map((preset) => (
            <button
              key={preset.value}
              onClick={() => setStripBackground(preset.value)}
              className={`w-7 h-7 rounded-full border-2 transition-all ${
                stripBackground === preset.value
                  ? 'border-[var(--accent)] scale-110'
                  : 'border-gray-300 hover:border-gray-400'
              }`}
              style={{ backgroundColor: preset.value }}
              title={preset.label}
            />
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        <CharacterList />
        <PanelNavigation />
      </div>
    </aside>
  );
}
