'use client';

import { PanelStrip } from '@/components/panels/PanelStrip';

export function MainCanvas() {
  return (
    <main className="flex-1 overflow-y-auto p-6 flex justify-center">
      <PanelStrip />
    </main>
  );
}
