'use client';

import { useEffect } from 'react';
import { Sidebar } from '@/components/layout/Sidebar';
import { MainCanvas } from '@/components/layout/MainCanvas';
import { BottomToolbar } from '@/components/layout/BottomToolbar';
import { useMangaStore } from '@/stores/useMangaStore';

export default function EditorPage() {
  const setCurrentPanel = useMangaStore((s) => s.setCurrentPanel);
  const currentPanelIndex = useMangaStore((s) => s.currentPanelIndex);

  // Keyboard shortcuts
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      // Arrow up/down to navigate panels
      if (e.key === 'ArrowUp' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setCurrentPanel(Math.max(0, currentPanelIndex - 1));
      }
      if (e.key === 'ArrowDown' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setCurrentPanel(Math.min(3, currentPanelIndex + 1));
      }
      // 1-4 to jump to panel (with Ctrl/Cmd)
      if ((e.metaKey || e.ctrlKey) && e.key >= '1' && e.key <= '4') {
        e.preventDefault();
        setCurrentPanel(parseInt(e.key) - 1);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [currentPanelIndex, setCurrentPanel]);

  return (
    <div className="h-screen overflow-hidden grid grid-cols-1 md:grid-cols-[280px_1fr] grid-rows-[1fr_auto]">
      <Sidebar />
      <MainCanvas />
      <div className="col-span-1 md:col-span-2">
        <BottomToolbar />
      </div>
    </div>
  );
}
