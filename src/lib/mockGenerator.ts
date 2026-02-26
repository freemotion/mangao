import { ArtStyleId } from '@/types/manga';

const STYLE_PALETTES: Record<ArtStyleId, { bg: string; fg: string; accent: string }> = {
  shonen: { bg: '#fff3e0', fg: '#e65100', accent: '#ff9800' },
  shoujo: { bg: '#fce4ec', fg: '#c2185b', accent: '#f48fb1' },
  gag: { bg: '#fff9c4', fg: '#f57f17', accent: '#ffee58' },
  seinen: { bg: '#eceff1', fg: '#37474f', accent: '#78909c' },
  chibi: { bg: '#e8f5e9', fg: '#2e7d32', accent: '#81c784' },
};

export async function generateMockImage(
  prompt: string,
  artStyleId: ArtStyleId,
  panelLabel: string,
  characterNames: string[],
): Promise<string> {
  // Simulate network delay
  await new Promise((r) => setTimeout(r, 800 + Math.random() * 700));

  const canvas = document.createElement('canvas');
  canvas.width = 800;
  canvas.height = 600;
  const ctx = canvas.getContext('2d')!;

  const palette = STYLE_PALETTES[artStyleId];

  // Background
  ctx.fillStyle = palette.bg;
  ctx.fillRect(0, 0, 800, 600);

  // Decorative pattern (style-dependent)
  ctx.strokeStyle = palette.accent;
  ctx.lineWidth = 2;
  for (let i = 0; i < 8; i++) {
    const x = Math.random() * 800;
    const y = Math.random() * 600;
    const size = 20 + Math.random() * 60;
    ctx.beginPath();
    if (artStyleId === 'shoujo') {
      drawStar(ctx, x, y, size / 2);
    } else if (artStyleId === 'chibi') {
      ctx.arc(x, y, size / 2, 0, Math.PI * 2);
    } else {
      ctx.rect(x - size / 2, y - size / 2, size, size);
    }
    ctx.stroke();
  }

  // Character placeholders
  const charCount = characterNames.length || 1;
  const spacing = 800 / (charCount + 1);
  for (let i = 0; i < charCount; i++) {
    const cx = spacing * (i + 1);
    const cy = 300;

    // Body (simple stick figure / circle)
    ctx.fillStyle = palette.fg;
    ctx.beginPath();
    ctx.arc(cx, cy - 60, 35, 0, Math.PI * 2);
    ctx.fill();

    // Body rectangle
    ctx.fillStyle = palette.accent;
    ctx.fillRect(cx - 22, cy - 18, 44, 80);

    // Name
    if (characterNames[i]) {
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 16px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(characterNames[i], cx, cy - 55);
    }
  }

  // Panel label
  ctx.fillStyle = palette.fg;
  ctx.font = 'bold 48px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(panelLabel, 400, 70);

  // Style label
  ctx.font = '14px sans-serif';
  ctx.fillStyle = palette.fg + '99';
  ctx.fillText(`[${artStyleId}]`, 400, 105);

  // Prompt preview (truncated)
  ctx.font = '12px sans-serif';
  ctx.fillStyle = palette.fg + '77';
  ctx.textAlign = 'center';
  const truncated = prompt.length > 50 ? prompt.substring(0, 50) + '...' : prompt;
  ctx.fillText(truncated, 400, 565);

  // Mock label
  ctx.fillStyle = palette.fg + '33';
  ctx.font = '10px sans-serif';
  ctx.fillText('MOCK IMAGE', 400, 585);

  return canvas.toDataURL('image/png');
}

function drawStar(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number) {
  for (let i = 0; i < 5; i++) {
    const angle = (i * 4 * Math.PI) / 5 - Math.PI / 2;
    const x = cx + r * Math.cos(angle);
    const y = cy + r * Math.sin(angle);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
}
