'use client';

import { Character } from '@/types/manga';
import { useMangaStore } from '@/stores/useMangaStore';

interface Props {
  character: Character;
  onEdit: () => void;
}

export function CharacterCard({ character, onEdit }: Props) {
  const removeCharacter = useMangaStore((s) => s.removeCharacter);

  return (
    <div className="flex items-center gap-2 p-2 rounded-lg bg-gray-50 group">
      <div
        className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0"
        style={{ backgroundColor: character.color }}
      >
        {character.name.charAt(0)}
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-sm font-medium truncate">{character.name}</div>
        <div className="text-xs text-gray-400 truncate">{character.appearance}</div>
      </div>
      <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={onEdit}
          className="text-xs text-gray-400 hover:text-gray-600 p-1"
          title="編集"
        >
          &#9998;
        </button>
        <button
          onClick={() => removeCharacter(character.id)}
          className="text-xs text-gray-400 hover:text-red-500 p-1"
          title="削除"
        >
          &times;
        </button>
      </div>
    </div>
  );
}
