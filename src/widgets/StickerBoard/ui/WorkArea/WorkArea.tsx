import React, { type RefObject, useRef, useState } from 'react';

import { ContextMenu } from '@/shared/ui/ContextMenu';
import type { StickerEntity } from '@/entities/sticker/types.ts';

import type { InteractionState } from '@/widgets/StickerBoard/model/types.ts';
import { Sticker } from '@/widgets/StickerBoard/ui/Sticker';

import './WorkArea.css';

interface WorkAreaProps {
  stickers: StickerEntity[];
  activeStickerId?: string | null;
  activeStickerRef: RefObject<HTMLDivElement | null>;

  onEditSticker: (id: string, text: string) => void;
  createNewSticker: (top: number, left: number) => void;

  setInteractionState(state: InteractionState): void;
}

function WorkArea({
  stickers,
  activeStickerRef,
  activeStickerId,
  setInteractionState,
  onEditSticker,
  createNewSticker,
}: WorkAreaProps) {
  const stickerBoardRef = useRef<HTMLDivElement | null>(null);
  const [contextMenuPoints, setContextMenuPoints] = useState({
    top: 0,
    left: 0,
  });

  const [isContextMenuOpen, setContextMenuOpen] = useState(false);
  const onOpenContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    const { left, top } = stickerBoardRef.current?.getBoundingClientRect() ?? {
      left: 0,
      top: 0,
    };
    const topPos = e.pageY - top;
    const leftPos = e.pageX - left;

    setContextMenuPoints({ top: topPos, left: leftPos });
    setContextMenuOpen(true);
  };

  const onCloseContextMenu = () => {
    setContextMenuOpen(false);
  };

  return (
    <section
      ref={stickerBoardRef}
      onContextMenu={onOpenContextMenu}
      onClick={onCloseContextMenu}
      className="work-area"
    >
      {stickers.map(({ id, text, top, left, height, width, color }) => (
        <Sticker
          key={id}
          ref={id === activeStickerId ? activeStickerRef : null}
          id={id}
          color={color}
          top={top}
          left={left}
          text={text}
          width={width}
          height={height}
          onEdit={onEditSticker}
          onStartResize={(e) => {
            e.stopPropagation();
            setInteractionState({
              id,
              type: 'resize',
              startMouseX: e.clientX,
              startMouseY: e.clientY,
              startStickerWidth: width,
              startStickerHeight: height,
            });
          }}
          onPointerDown={(e) => {
            setInteractionState({
              id,
              type: 'drag',
              startMouseX: e.clientX,
              startMouseY: e.clientY,
              startStickerLeft: left,
              startStickerTop: top,
            });
          }}
        />
      ))}

      {isContextMenuOpen && (
        <ContextMenu
          items={[
            {
              id: 'add-sticker',
              label: 'Add sticker',
              onClick: () =>
                createNewSticker(contextMenuPoints.top, contextMenuPoints.left),
            },
          ]}
          top={contextMenuPoints.top}
          left={contextMenuPoints.left}
        />
      )}
    </section>
  );
}

export { WorkArea };
