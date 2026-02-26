import { toPng } from 'html-to-image';
import { useMangaStore } from '@/stores/useMangaStore';

export async function exportMangaPng(title: string): Promise<void> {
  const node = document.getElementById('manga-strip');
  if (!node) throw new Error('manga-strip element not found');

  const stripBackground = useMangaStore.getState().stripBackground;

  // Hide elements marked with data-export-ignore
  const ignored = node.querySelectorAll('[data-export-ignore]');
  ignored.forEach((el) => ((el as HTMLElement).style.display = 'none'));

  try {
    const dataUrl = await toPng(node, {
      pixelRatio: 2,
      backgroundColor: stripBackground,
    });

    // Trigger download
    const link = document.createElement('a');
    link.download = `${title || '4コマ漫画'}.png`;
    link.href = dataUrl;
    link.click();
  } finally {
    // Restore hidden elements
    ignored.forEach((el) => ((el as HTMLElement).style.display = ''));
  }
}
