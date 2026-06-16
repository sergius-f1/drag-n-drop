import type { ChangeEvent, PointerEventHandler, Ref } from 'react';

import type { StickerEntity } from '@/entities/sticker/types.ts';
import './Sticker.css';

interface StickerProps extends Pick<
  StickerEntity,
  'id' | 'text' | 'top' | 'left' | 'width' | 'height' | 'color'
> {
  ref: Ref<HTMLElement>;
  onEdit: (id: string, text: string) => void;
  onPointerDown: PointerEventHandler<HTMLElement>;
  onStartResize: PointerEventHandler<HTMLButtonElement>;
}

function Sticker({
  id,
  ref,
  top,
  left,
  text,
  color,
  onEdit,
  onPointerDown,
  onStartResize,
  width,
  height,
}: StickerProps) {
  const handleStickerTextAreaChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    const text = e.currentTarget.value;

    onEdit(id, text);
  };

  return (
    <article
      ref={ref}
      className="sticker"
      style={{ top, left, width, height, backgroundColor: color }}
      onPointerDown={onPointerDown}
    >
      <textarea
        className="sticker__area"
        value={text}
        onChange={handleStickerTextAreaChange}
      />
      <button
        onPointerDown={onStartResize}
        className="sticker__resize-button"
        aria-label="Resize sticker"
      />
    </article>
  );
}

export { Sticker };
