'use client';

import { useState, useEffect } from 'react';
import { useMangaStore } from '@/stores/useMangaStore';

interface Props {
  editingId: string | null;
  onClose: () => void;
}

export function CharacterForm({ editingId, onClose }: Props) {
  const characters = useMangaStore((s) => s.characters);
  const addCharacter = useMangaStore((s) => s.addCharacter);
  const updateCharacter = useMangaStore((s) => s.updateCharacter);

  const editing = editingId ? characters.find((c) => c.id === editingId) : null;

  const [name, setName] = useState(editing?.name ?? '');
  const [appearance, setAppearance] = useState(editing?.appearance ?? '');

  useEffect(() => {
    if (editing) {
      setName(editing.name);
      setAppearance(editing.appearance);
    }
  }, [editing]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    if (editing) {
      updateCharacter(editing.id, name.trim(), appearance.trim());
    } else {
      addCharacter(name.trim(), appearance.trim());
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-xl p-5 w-80 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="text-sm font-bold mb-4">
          {editing ? 'キャラクター編集' : 'キャラクター追加'}
        </h3>
        <div className="space-y-3">
          <div>
            <label className="text-xs text-gray-500 block mb-1">名前</label>
            <input
              autoFocus
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
              placeholder="太郎"
            />
          </div>
          <div>
            <label className="text-xs text-gray-500 block mb-1">外見説明</label>
            <textarea
              value={appearance}
              onChange={(e) => setAppearance(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent)] resize-none"
              rows={3}
              placeholder="黒髪、メガネ、学生服"
            />
          </div>
        </div>
        <div className="flex justify-end gap-2 mt-4">
          <button
            type="button"
            onClick={onClose}
            className="px-3 py-1.5 text-sm text-gray-500 hover:text-gray-700"
          >
            キャンセル
          </button>
          <button
            type="submit"
            className="px-4 py-1.5 text-sm bg-[var(--accent)] text-white rounded-lg hover:bg-[var(--accent-hover)] transition-colors"
          >
            {editing ? '更新' : '追加'}
          </button>
        </div>
      </form>
    </div>
  );
}
