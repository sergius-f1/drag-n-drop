import { type PointerEvent, useRef, useState } from 'react';

import { TrashZone } from '@/widgets/StickerBoard/ui/TrashZone';
import { isIntersection } from '@/shared/utils/utils.ts';
import { WorkArea } from '@/widgets/StickerBoard/ui/WorkArea';
import { useStickers } from '@/widgets/StickerBoard/hooks/useStickers.ts';
import type { InteractionState } from '@/widgets/StickerBoard/model/types.ts';

import './StickerBoard.css';

function StickerBoard() {
  const trashZoneRef = useRef<HTMLDivElement | null>(null);
  const activeStickerRef = useRef<HTMLDivElement | null>(null);

  const [isTrashActive, setIsTrashActive] = useState(false);
  const [interactionState, setInteractionState] = useState<InteractionState>();

  const {
    stickers,
    setStickers,
    editSticker,
    moveSticker,
    resizeSticker,
    createNewSticker,
    bringStickerToFront,
  } = useStickers();

  const onPointerMoveOnStickerBoard = (e: PointerEvent<HTMLDivElement>) => {
    if (interactionState) {
      bringStickerToFront(interactionState.id);
    }

    if (interactionState?.type === 'resize') {
      const width =
        e.clientX -
        interactionState.startMouseX +
        interactionState.startStickerWidth;
      const height =
        e.clientY -
        interactionState.startMouseY +
        interactionState.startStickerHeight;

      resizeSticker(interactionState.id, width, height);
    } else if (interactionState?.type === 'drag') {
      const dx = e.clientX - interactionState.startMouseX;
      const dy = e.clientY - interactionState.startMouseY;

      const left = interactionState.startStickerLeft + dx;
      const top = interactionState.startStickerTop + dy;

      moveSticker(interactionState.id, left, top);
    }

    if (
      isIntersection(
        activeStickerRef.current?.getBoundingClientRect(),
        trashZoneRef.current?.getBoundingClientRect(),
      )
    ) {
      setIsTrashActive(true);
    } else {
      setIsTrashActive(false);
    }
  };

  const onPointerUpOnStickerBoard = () => {
    if (
      interactionState?.id &&
      interactionState.type === 'drag' &&
      isTrashActive
    ) {
      setStickers((prevStickers) =>
        prevStickers.filter((sticker) => sticker.id !== interactionState.id),
      );
    }

    setInteractionState(null);
    setIsTrashActive(false);
  };

  return (
    <div
      className="sticker-board"
      onPointerMove={onPointerMoveOnStickerBoard}
      onPointerUp={onPointerUpOnStickerBoard}
    >
      <WorkArea
        stickers={stickers}
        activeStickerId={interactionState?.id}
        activeStickerRef={activeStickerRef}
        onEditSticker={editSticker}
        setInteractionState={setInteractionState}
        createNewSticker={createNewSticker}
      />
      <TrashZone ref={trashZoneRef} active={isTrashActive} />
    </div>
  );
}

export { StickerBoard };
