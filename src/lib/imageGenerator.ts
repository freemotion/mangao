import { ArtStyleId } from '@/types/manga';
import { generateMockImage } from './mockGenerator';

export async function generateImage(
  prompt: string,
  artStyleId: ArtStyleId,
  panelLabel: string,
  characterNames: string[],
): Promise<string> {
  // Abstraction layer: currently delegates to mock generator.
  // Replace with real API call in the future.
  return generateMockImage(prompt, artStyleId, panelLabel, characterNames);
}
