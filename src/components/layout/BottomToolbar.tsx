'use client';

import { PromptInput } from '@/components/prompt/PromptInput';

export function BottomToolbar() {
  return (
    <div className="border-t border-[var(--border)] bg-[var(--toolbar-bg)] p-3">
      <PromptInput />
    </div>
  );
}
