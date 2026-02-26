'use client';

import { useRef, useState, useCallback } from 'react';
import { SpeechBubble as SpeechBubbleType, FontSize } from '@/types/manga';
import { useMangaStore } from '@/stores/useMangaStore';

interface Props {
  bubble: SpeechBubbleType;
  panelIndex: number;
}

const FONT_SIZE_MAP: Record<FontSize, string> = {
  sm: '12px',
  md: '14px',
  lg: '20px',
};

export function SpeechBubble({ bubble, panelIndex }: Props) {
  const updateBubble = useMangaStore((s) => s.updateBubble);
  const removeBubble = useMangaStore((s) => s.removeBubble);
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(bubble.text);
  const [isHovered, setIsHovered] = useState(false);
  const dragRef = useRef<{ startX: number; startY: number; originX: number; originY: number } | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const handlePointerDown = useCallback((e: React.PointerEvent) => {
    if (isEditing) return;
    e.preventDefault();
    e.stopPropagation();
    const el = containerRef.current;
    if (!el) return;
    el.setPointerCapture(e.pointerId);
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      originX: bubble.x,
      originY: bubble.y,
    };
  }, [bubble.x, bubble.y, isEditing]);

  const handlePointerMove = useCallback((e: React.PointerEvent) => {
    if (!dragRef.current) return;
    const parent = containerRef.current?.parentElement;
    if (!parent) return;
    const rect = parent.getBoundingClientRect();
    const dx = ((e.clientX - dragRef.current.startX) / rect.width) * 100;
    const dy = ((e.clientY - dragRef.current.startY) / rect.height) * 100;
    const newX = Math.max(0, Math.min(100, dragRef.current.originX + dx));
    const newY = Math.max(0, Math.min(100, dragRef.current.originY + dy));
    updateBubble(panelIndex, bubble.id, { x: newX, y: newY });
  }, [panelIndex, bubble.id, updateBubble]);

  const handlePointerUp = useCallback(() => {
    dragRef.current = null;
  }, []);

  const handleDoubleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setEditText(bubble.text);
    setIsEditing(true);
  };

  const commitEdit = () => {
    if (editText.trim()) {
      updateBubble(panelIndex, bubble.id, { text: editText.trim() });
    }
    setIsEditing(false);
  };

  const bubbleStyles: Record<string, string> = {
    speech: 'bg-white border-2 border-black rounded-2xl',
    thought: 'bg-white border-2 border-gray-400 rounded-full border-dashed',
    shout: 'bg-yellow-50 border-3 border-black rounded-lg',
    narration: 'bg-black/50 text-white rounded',
    effect: '',
  };

  const isEffect = bubble.style === 'effect';
  const isNarration = bubble.style === 'narration';
  const fontSize = FONT_SIZE_MAP[bubble.fontSize ?? 'md'];

  return (
    <div
      ref={containerRef}
      className={`absolute z-30 select-none ${isEditing ? '' : 'cursor-grab active:cursor-grabbing'}`}
      style={{
        left: `${bubble.x}%`,
        top: `${bubble.y}%`,
        transform: 'translate(-50%, -50%)',
        writingMode: bubble.vertical ? 'vertical-rl' : 'horizontal-tb',
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onDoubleClick={handleDoubleClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className={`${isEffect ? '' : 'px-3 py-1.5'} min-w-[40px] text-center whitespace-pre-wrap leading-tight ${bubbleStyles[bubble.style]}`}
        style={{ fontSize }}
      >
        {isEditing ? (
          <input
            autoFocus
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onBlur={commitEdit}
            onKeyDown={(e) => { if (e.key === 'Enter') commitEdit(); }}
            className="bg-transparent outline-none text-center w-full min-w-[40px]"
            style={{ fontSize, writingMode: 'horizontal-tb' }}
            onClick={(e) => e.stopPropagation()}
          />
        ) : (
          <span
            className={`${
              bubble.style === 'shout' ? 'font-bold' : ''
            } ${
              isEffect ? 'font-black' : ''
            } ${
              isNarration ? '' : ''
            }`}
            style={isEffect ? {
              fontSize,
              color: '#000',
              textShadow: '-1px -1px 0 #fff, 1px -1px 0 #fff, -1px 1px 0 #fff, 1px 1px 0 #fff',
            } : undefined}
          >
            {bubble.text}
          </span>
        )}
      </div>
      {/* Delete button */}
      {isHovered && !isEditing && (
        <button
          onClick={(e) => { e.stopPropagation(); removeBubble(panelIndex, bubble.id); }}
          className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white rounded-full text-xs flex items-center justify-center hover:bg-red-600"
          style={{ writingMode: 'horizontal-tb' }}
          data-export-ignore
        >
          &times;
        </button>
      )}
    </div>
  );
}
