import { Character, ArtStyleId, PanelLabel } from '@/types/manga';
import { ART_STYLES } from '@/constants/styles';

export function buildPrompt(
  sceneDescription: string,
  characters: Character[],
  artStyleId: ArtStyleId,
  panelLabel: PanelLabel,
): string {
  const style = ART_STYLES.find((s) => s.id === artStyleId);
  const charDescriptions = characters
    .map((c) => `${c.name}: ${c.appearance}`)
    .join(', ');

  const parts = [
    `4コマ漫画の「${panelLabel}」コマ`,
    style ? `画風: ${style.label}（${style.description}）` : '',
    charDescriptions ? `登場人物: ${charDescriptions}` : '',
    `シーン: ${sceneDescription}`,
  ].filter(Boolean);

  return parts.join('\n');
}
