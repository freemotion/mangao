'use client';

import { useState } from 'react';
import { useMangaStore } from '@/stores/useMangaStore';
import { BubbleStyle, FontSize } from '@/types/manga';

interface Props {
  panelIndex: number;
}

const BUBBLE_STYLES: { id: BubbleStyle; label: string }[] = [
  { id: 'speech', label: 'セリフ' },
  { id: 'thought', label: '思考' },
  { id: 'shout', label: '叫び' },
  { id: 'narration', label: 'ナレーション' },
  { id: 'effect', label: '効果音' },
];

const FONT_SIZES: { id: FontSize; label: string }[] = [
  { id: 'sm', label: '小' },
  { id: 'md', label: '中' },
  { id: 'lg', label: '大' },
];

export function BubbleEditor({ panelIndex }: Props) {
  const addBubble = useMangaStore((s) => s.addBubble);
  const characters = useMangaStore((s) => s.characters);
  const [text, setText] = useState('');
  const [style, setStyle] = useState<BubbleStyle>('speech');
  const [characterId, setCharacterId] = useState<string>('');
  const [vertical, setVertical] = useState(true);
  const [fontSize, setFontSize] = useState<FontSize>('md');

  const handleAdd = () => {
    if (!text.trim()) return;
    addBubble(panelIndex, {
      text: text.trim(),
      style,
      characterId: characterId || null,
      x: 50,
      y: 30,
      vertical,
      fontSize,
    });
    setText('');
  };

  return (
    <div className="flex items-center gap-2 flex-wrap">
      <select
        value={style}
        onChange={(e) => setStyle(e.target.value as BubbleStyle)}
        className="text-xs border border-gray-300 rounded px-2 py-1.5 bg-white"
      >
        {BUBBLE_STYLES.map((s) => (
          <option key={s.id} value={s.id}>{s.label}</option>
        ))}
      </select>
      <select
        value={fontSize}
        onChange={(e) => setFontSize(e.target.value as FontSize)}
        className="text-xs border border-gray-300 rounded px-2 py-1.5 bg-white"
      >
        {FONT_SIZES.map((s) => (
          <option key={s.id} value={s.id}>{s.label}</option>
        ))}
      </select>
      <button
        onClick={() => setVertical(!vertical)}
        className={`text-xs px-2 py-1.5 rounded border transition-colors ${
          vertical
            ? 'bg-gray-700 text-white border-gray-700'
            : 'bg-white text-gray-600 border-gray-300'
        }`}
        title={vertical ? '縦書き' : '横書き'}
      >
        {vertical ? '縦書' : '横書'}
      </button>
      {characters.length > 0 && (
        <select
          value={characterId}
          onChange={(e) => setCharacterId(e.target.value)}
          className="text-xs border border-gray-300 rounded px-2 py-1.5 bg-white"
        >
          <option value="">キャラ無し</option>
          {characters.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
      )}
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => { if (e.key === 'Enter') handleAdd(); }}
        placeholder="セリフを入力..."
        className="flex-1 min-w-[120px] text-sm border border-gray-300 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
      />
      <button
        onClick={handleAdd}
        disabled={!text.trim()}
        className="text-xs px-3 py-1.5 rounded-lg bg-gray-700 text-white hover:bg-gray-800 disabled:opacity-40 transition-colors"
      >
        吹き出し追加
      </button>
    </div>
  );
}
