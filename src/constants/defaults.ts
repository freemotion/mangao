import { Panel, PanelLabel } from '@/types/manga';
import { DEFAULT_ART_STYLE_ID } from './styles';

export const PANEL_LABELS: PanelLabel[] = ['起', '承', '転', '結'];

export const CHARACTER_COLORS = [
  '#ef4444', // red
  '#3b82f6', // blue
  '#22c55e', // green
  '#f59e0b', // amber
];

export const MAX_CHARACTERS = 4;

export const DEFAULT_PANEL_BACKGROUND = '#ffffff';
export const DEFAULT_STRIP_BACKGROUND = '#fffdf7'; // warm cream

export const STRIP_BACKGROUND_PRESETS = [
  { label: '白', value: '#ffffff' },
  { label: 'クリーム', value: '#fffdf7' },
  { label: '薄ベージュ', value: '#fef3e2' },
  { label: '薄ピンク', value: '#fef1f3' },
  { label: '薄ブルー', value: '#f0f4ff' },
];

export const PANEL_BACKGROUND_PRESETS = [
  { label: '白', value: '#ffffff' },
  { label: 'クリーム', value: '#fffdf7' },
  { label: '薄ピンク', value: '#fce4ec' },
  { label: '薄ブルー', value: '#e3f2fd' },
  { label: '薄グリーン', value: '#e8f5e9' },
  { label: '薄イエロー', value: '#fff9c4' },
  { label: '薄パープル', value: '#f3e5f5' },
];

export function createDefaultPanels(): Panel[] {
  return PANEL_LABELS.map((label, index) => ({
    id: `panel-${index}`,
    index,
    label,
    imageDataUrl: null,
    prompt: '',
    selectedCharacterIds: [],
    artStyleId: DEFAULT_ART_STYLE_ID,
    bubbles: [],
    isGenerating: false,
    backgroundColor: DEFAULT_PANEL_BACKGROUND,
  }));
}
