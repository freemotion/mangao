'use client';

import { useMangaStore } from '@/stores/useMangaStore';

export function CharacterSelect() {
  const characters = useMangaStore((s) => s.characters);
  const panels = useMangaStore((s) => s.panels);
  const currentPanelIndex = useMangaStore((s) => s.currentPanelIndex);
  const updatePanelCharacters = useMangaStore((s) => s.updatePanelCharacters);

  const currentPanel = panels[currentPanelIndex];
  if (!currentPanel || characters.length === 0) return null;

  const toggle = (charId: string) => {
    const current = currentPanel.selectedCharacterIds;
    const next = current.includes(charId)
      ? current.filter((id) => id !== charId)
      : [...current, charId];
    updatePanelCharacters(currentPanelIndex, next);
  };

  return (
    <div className="flex gap-1">
      {characters.map((char) => {
        const selected = currentPanel.selectedCharacterIds.includes(char.id);
        return (
          <button
            key={char.id}
            onClick={() => toggle(char.id)}
            className={`text-xs px-2 py-1.5 rounded-lg border transition-colors ${
              selected
                ? 'text-white border-transparent'
                : 'text-gray-600 border-gray-300 bg-white hover:bg-gray-50'
            }`}
            style={selected ? { backgroundColor: char.color } : undefined}
          >
            {char.name}
          </button>
        );
      })}
    </div>
  );
}
