'use client';

import { SpeechBubble as SpeechBubbleType } from '@/types/manga';
import { SpeechBubble } from './SpeechBubble';

interface Props {
  panelIndex: number;
  bubbles: SpeechBubbleType[];
}

export function BubbleLayer({ panelIndex, bubbles }: Props) {
  if (bubbles.length === 0) return null;

  return (
    <div className="absolute inset-0 pointer-events-none">
      {bubbles.map((bubble) => (
        <div key={bubble.id} className="pointer-events-auto">
          <SpeechBubble bubble={bubble} panelIndex={panelIndex} />
        </div>
      ))}
    </div>
  );
}
