'use client';

import { useState } from 'react';
import { useMangaStore } from '@/stores/useMangaStore';
import { CharacterCard } from './CharacterCard';
import { CharacterForm } from './CharacterForm';
import { MAX_CHARACTERS } from '@/constants/defaults';

export function CharacterList() {
  const characters = useMangaStore((s) => s.characters);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const handleEdit = (id: string) => {
    setEditingId(id);
    setShowForm(true);
  };

  const handleClose = () => {
    setShowForm(false);
    setEditingId(null);
  };

  return (
    <div className="p-4 border-b border-[var(--border)]">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-semibold text-gray-600">キャラクター</h2>
        {characters.length < MAX_CHARACTERS && (
          <button
            onClick={() => { setEditingId(null); setShowForm(true); }}
            className="text-xs px-2 py-1 rounded bg-[var(--accent)] text-white hover:bg-[var(--accent-hover)] transition-colors"
          >
            + 追加
          </button>
        )}
      </div>
      {characters.length === 0 && (
        <p className="text-xs text-gray-400">キャラクターを追加してください</p>
      )}
      <div className="space-y-2">
        {characters.map((char) => (
          <CharacterCard key={char.id} character={char} onEdit={() => handleEdit(char.id)} />
        ))}
      </div>
      {showForm && (
        <CharacterForm editingId={editingId} onClose={handleClose} />
      )}
    </div>
  );
}
