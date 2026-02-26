export type ArtStyleId = 'shonen' | 'shoujo' | 'gag' | 'seinen' | 'chibi';

export interface ArtStyle {
  id: ArtStyleId;
  label: string;
  labelEn: string;
  description: string;
}

export interface Character {
  id: string;
  name: string;
  appearance: string;
  color: string; // accent color for UI identification
}

export type BubbleStyle = 'speech' | 'thought' | 'shout' | 'narration' | 'effect';

export type FontSize = 'sm' | 'md' | 'lg';

export interface SpeechBubble {
  id: string;
  text: string;
  style: BubbleStyle;
  characterId: string | null;
  x: number; // % from left
  y: number; // % from top
  vertical: boolean;
  fontSize: FontSize;
}

export type PanelLabel = '起' | '承' | '転' | '結';

export interface Panel {
  id: string;
  index: number; // 0-3
  label: PanelLabel;
  imageDataUrl: string | null;
  prompt: string;
  selectedCharacterIds: string[];
  artStyleId: ArtStyleId;
  bubbles: SpeechBubble[];
  isGenerating: boolean;
  backgroundColor: string;
}

export interface MangaProject {
  title: string;
  characters: Character[];
  panels: Panel[];
  currentPanelIndex: number;
  selectedStyleId: ArtStyleId;
  stripBackground: string;
}
