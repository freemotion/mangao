'use client';

import { useState } from 'react';
import { useMangaStore } from '@/stores/useMangaStore';
import { generateImage } from '@/lib/imageGenerator';
import { buildPrompt } from '@/lib/promptBuilder';
import { CharacterSelect } from './CharacterSelect';
import { StylePresetSelect } from './StylePresetSelect';
import { BubbleEditor } from '@/components/bubbles/BubbleEditor';
import { PANEL_BACKGROUND_PRESETS } from '@/constants/defaults';

export function PromptInput() {
  const [scene, setScene] = useState('');

  const panels = useMangaStore((s) => s.panels);
  const currentPanelIndex = useMangaStore((s) => s.currentPanelIndex);
  const characters = useMangaStore((s) => s.characters);
  const selectedStyleId = useMangaStore((s) => s.selectedStyleId);
  const updatePanelImage = useMangaStore((s) => s.updatePanelImage);
  const updatePanelPrompt = useMangaStore((s) => s.updatePanelPrompt);
  const updatePanelArtStyle = useMangaStore((s) => s.updatePanelArtStyle);
  const updatePanelBackground = useMangaStore((s) => s.updatePanelBackground);
  const setPanelGenerating = useMangaStore((s) => s.setPanelGenerating);

  const currentPanel = panels[currentPanelIndex];

  const handleGenerate = async () => {
    if (!scene.trim()) return;

    const selectedChars = characters.filter((c) =>
      currentPanel.selectedCharacterIds.includes(c.id)
    );

    const prompt = buildPrompt(
      scene.trim(),
      selectedChars,
      selectedStyleId,
      currentPanel.label,
    );

    updatePanelPrompt(currentPanelIndex, prompt);
    updatePanelArtStyle(currentPanelIndex, selectedStyleId);
    setPanelGenerating(currentPanelIndex, true);

    try {
      const dataUrl = await generateImage(
        prompt,
        selectedStyleId,
        currentPanel.label,
        selectedChars.map((c) => c.name),
      );
      updatePanelImage(currentPanelIndex, dataUrl);
    } finally {
      setPanelGenerating(currentPanelIndex, false);
    }
  };

  const handleRegenerate = () => {
    if (currentPanel.prompt) {
      handleGenerate();
    }
  };

  return (
    <div className="space-y-2">
      {/* Row 1: Character select + style */}
      <div className="flex items-center gap-3 flex-wrap">
        <span className="text-xs font-semibold text-gray-500">
          コマ {currentPanelIndex + 1}【{currentPanel.label}】
        </span>
        <CharacterSelect />
        <StylePresetSelect />
        {currentPanel.imageDataUrl && (
          <button
            onClick={handleRegenerate}
            className="text-xs px-2 py-1 rounded text-gray-500 hover:text-gray-700 border border-gray-300 hover:border-gray-400"
          >
            再生成
          </button>
        )}
      </div>

      {/* Row 1.5: Panel background color */}
      <div className="flex items-center gap-2">
        <span className="text-xs text-gray-500">背景色:</span>
        {PANEL_BACKGROUND_PRESETS.map((preset) => (
          <button
            key={preset.value}
            onClick={() => updatePanelBackground(currentPanelIndex, preset.value)}
            className={`w-6 h-6 rounded-full border-2 transition-all ${
              currentPanel.backgroundColor === preset.value
                ? 'border-[var(--accent)] scale-110'
                : 'border-gray-300 hover:border-gray-400'
            }`}
            style={{ backgroundColor: preset.value }}
            title={preset.label}
          />
        ))}
      </div>

      {/* Row 2: Scene input + generate */}
      <div className="flex gap-2">
        <input
          value={scene}
          onChange={(e) => setScene(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) handleGenerate(); }}
          placeholder="シーンを説明してください..."
          className="flex-1 border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
        />
        <button
          onClick={handleGenerate}
          disabled={!scene.trim() || currentPanel.isGenerating}
          className="px-5 py-2 bg-[var(--accent)] text-white rounded-lg text-sm font-medium hover:bg-[var(--accent-hover)] disabled:opacity-40 transition-colors"
        >
          {currentPanel.isGenerating ? '生成中...' : '生成'}
        </button>
      </div>

      {/* Row 3: Bubble editor */}
      <BubbleEditor panelIndex={currentPanelIndex} />
    </div>
  );
}
