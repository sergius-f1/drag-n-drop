import { useEffect, useState } from 'react';
import type { StickerEntity } from '@/entities/sticker/types.ts';
import {
  loadStickers,
  saveStickers,
} from '@/entities/sticker/stickerStorage.ts';

const INITIAL_STICKER_WIDTH = 220;
const INITIAL_STICKER_HEIGHT = 220;

const COLORS = ['#1f2028', '#262836', '#263536', '#342a3d'];

export const useStickers = () => {
  const [stickers, setStickers] = useState<StickerEntity[]>(() =>
    loadStickers(),
  );

  useEffect(() => {
    saveStickers(stickers);
  }, [stickers]);

  const createNewSticker = (top: number, left: number): void => {
    setStickers((prevStickers) => {
      const sticker = {
        id: crypto.randomUUID(),
        top,
        left,
        text: '',
        width: INITIAL_STICKER_WIDTH,
        height: INITIAL_STICKER_HEIGHT,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
      };
      return [...prevStickers, sticker];
    });
  };

  const editSticker = (id: string, text: string) => {
    setStickers((prevStickers) =>
      prevStickers.map((sticker) => {
        if (sticker.id === id) {
          return {
            ...sticker,
            text,
          };
        }
        return sticker;
      }),
    );
  };

  const resizeSticker = (id: string, width: number, height: number) => {
    setStickers((prevStickers) =>
      prevStickers.map((sticker) => {
        if (sticker.id === id) {
          return {
            ...sticker,
            width,
            height,
          };
        }
        return sticker;
      }),
    );
  };

  const moveSticker = (id: string, left: number, top: number) => {
    setStickers((prevStickers) =>
      prevStickers.map((sticker) => {
        if (sticker.id === id) {
          return {
            ...sticker,
            top,
            left,
          };
        }
        return sticker;
      }),
    );
  };

  const bringStickerToFront = (id: string) => {
    setStickers((prevStickers) => {
      const sticker = prevStickers.find((s) => s.id === id);

      if (!sticker) {
        return prevStickers;
      }

      return [...prevStickers.filter((s) => s.id !== id), sticker];
    });
  };

  return {
    stickers,
    setStickers,
    createNewSticker,
    editSticker,
    moveSticker,
    resizeSticker,
    bringStickerToFront,
  };
};
