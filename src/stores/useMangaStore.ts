import { create } from 'zustand';
import {
  Character,
  Panel,
  SpeechBubble,
  ArtStyleId,
  BubbleStyle,
} from '@/types/manga';
import { createDefaultPanels, CHARACTER_COLORS, MAX_CHARACTERS, DEFAULT_STRIP_BACKGROUND } from '@/constants/defaults';
import { DEFAULT_ART_STYLE_ID } from '@/constants/styles';

interface MangaState {
  // Project
  title: string;
  setTitle: (title: string) => void;

  // Strip background
  stripBackground: string;
  setStripBackground: (color: string) => void;

  // Characters
  characters: Character[];
  addCharacter: (name: string, appearance: string) => void;
  updateCharacter: (id: string, name: string, appearance: string) => void;
  removeCharacter: (id: string) => void;

  // Panels
  panels: Panel[];
  currentPanelIndex: number;
  setCurrentPanel: (index: number) => void;
  updatePanelImage: (index: number, dataUrl: string) => void;
  updatePanelPrompt: (index: number, prompt: string) => void;
  updatePanelCharacters: (index: number, characterIds: string[]) => void;
  updatePanelArtStyle: (index: number, styleId: ArtStyleId) => void;
  updatePanelBackground: (index: number, color: string) => void;
  setPanelGenerating: (index: number, isGenerating: boolean) => void;

  // Style
  selectedStyleId: ArtStyleId;
  setSelectedStyle: (styleId: ArtStyleId) => void;

  // Bubbles
  addBubble: (panelIndex: number, bubble: Omit<SpeechBubble, 'id'>) => void;
  updateBubble: (panelIndex: number, bubbleId: string, updates: Partial<SpeechBubble>) => void;
  removeBubble: (panelIndex: number, bubbleId: string) => void;
}

let bubbleCounter = 0;

export const useMangaStore = create<MangaState>((set) => ({
  title: '',
  setTitle: (title) => set({ title }),

  stripBackground: DEFAULT_STRIP_BACKGROUND,
  setStripBackground: (color) => set({ stripBackground: color }),

  characters: [],
  addCharacter: (name, appearance) =>
    set((state) => {
      if (state.characters.length >= MAX_CHARACTERS) return state;
      const color = CHARACTER_COLORS[state.characters.length] ?? '#888888';
      const newChar: Character = {
        id: `char-${Date.now()}`,
        name,
        appearance,
        color,
      };
      return { characters: [...state.characters, newChar] };
    }),

  updateCharacter: (id, name, appearance) =>
    set((state) => ({
      characters: state.characters.map((c) =>
        c.id === id ? { ...c, name, appearance } : c
      ),
    })),

  removeCharacter: (id) =>
    set((state) => ({
      characters: state.characters.filter((c) => c.id !== id),
      panels: state.panels.map((p) => ({
        ...p,
        selectedCharacterIds: p.selectedCharacterIds.filter((cid) => cid !== id),
        bubbles: p.bubbles.map((b) =>
          b.characterId === id ? { ...b, characterId: null } : b
        ),
      })),
    })),

  panels: createDefaultPanels(),
  currentPanelIndex: 0,

  setCurrentPanel: (index) => set({ currentPanelIndex: index }),

  updatePanelImage: (index, dataUrl) =>
    set((state) => ({
      panels: state.panels.map((p, i) =>
        i === index ? { ...p, imageDataUrl: dataUrl } : p
      ),
    })),

  updatePanelPrompt: (index, prompt) =>
    set((state) => ({
      panels: state.panels.map((p, i) =>
        i === index ? { ...p, prompt } : p
      ),
    })),

  updatePanelCharacters: (index, characterIds) =>
    set((state) => ({
      panels: state.panels.map((p, i) =>
        i === index ? { ...p, selectedCharacterIds: characterIds } : p
      ),
    })),

  updatePanelArtStyle: (index, styleId) =>
    set((state) => ({
      panels: state.panels.map((p, i) =>
        i === index ? { ...p, artStyleId: styleId } : p
      ),
    })),

  updatePanelBackground: (index, color) =>
    set((state) => ({
      panels: state.panels.map((p, i) =>
        i === index ? { ...p, backgroundColor: color } : p
      ),
    })),

  setPanelGenerating: (index, isGenerating) =>
    set((state) => ({
      panels: state.panels.map((p, i) =>
        i === index ? { ...p, isGenerating } : p
      ),
    })),

  selectedStyleId: DEFAULT_ART_STYLE_ID,
  setSelectedStyle: (styleId) => set({ selectedStyleId: styleId }),

  addBubble: (panelIndex, bubble) =>
    set((state) => ({
      panels: state.panels.map((p, i) =>
        i === panelIndex
          ? {
              ...p,
              bubbles: [
                ...p.bubbles,
                { ...bubble, id: `bubble-${++bubbleCounter}` },
              ],
            }
          : p
      ),
    })),

  updateBubble: (panelIndex, bubbleId, updates) =>
    set((state) => ({
      panels: state.panels.map((p, i) =>
        i === panelIndex
          ? {
              ...p,
              bubbles: p.bubbles.map((b) =>
                b.id === bubbleId ? { ...b, ...updates } : b
              ),
            }
          : p
      ),
    })),

  removeBubble: (panelIndex, bubbleId) =>
    set((state) => ({
      panels: state.panels.map((p, i) =>
        i === panelIndex
          ? { ...p, bubbles: p.bubbles.filter((b) => b.id !== bubbleId) }
          : p
      ),
    })),
}));
