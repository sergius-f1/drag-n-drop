import { storage } from '@/shared/storage/localStorage';
import type { StickerEntity } from './types';

const STICKERS_STORAGE_KEY = 'stickers';

export const saveStickers = (stickers: StickerEntity[]) => {
  storage.set(STICKERS_STORAGE_KEY, stickers);
};

export const loadStickers = () => {
  return storage.get<StickerEntity[]>(STICKERS_STORAGE_KEY, []);
};

export const clearStickers = () => {
  storage.remove(STICKERS_STORAGE_KEY);
};
