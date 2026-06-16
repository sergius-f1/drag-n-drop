type BaseInteractionState = {
  id: string;
  startMouseX: number;
  startMouseY: number;
};

type DragInteractionState = BaseInteractionState & {
  type: 'drag';
  startStickerLeft: number;
  startStickerTop: number;
};

type ResizeInteractionState = BaseInteractionState & {
  type: 'resize';
  startStickerWidth: number;
  startStickerHeight: number;
};

export type InteractionState =
  | DragInteractionState
  | ResizeInteractionState
  | null;
