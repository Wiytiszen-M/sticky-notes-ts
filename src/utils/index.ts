import {
  DEFAULT_NOTE_HEIGHT,
  DEFAULT_NOTE_WIDTH,
  INITIAL_NOTE_X,
  INITIAL_NOTE_Y,
  NOTE_COLORS,
  NOTE_OFFSET_STEP,
} from "../constants";
import type { Note } from "../types";

export const clamp = (value: number, min: number, max: number): number => {
  return Math.min(Math.max(value, min), max);
};

export type Rect = {
  left: number;
  right: number;
  top: number;
  bottom: number;
};

export const doRectsIntersect = (a: Rect, b: Rect): boolean => {
  return (
    a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top
  );
};

export const createNote = (index: number, zIndex: number): Note => {
  return {
    id: crypto.randomUUID(),
    text: "",
    x: INITIAL_NOTE_X + index * NOTE_OFFSET_STEP,
    y: INITIAL_NOTE_Y + index * NOTE_OFFSET_STEP,
    width: DEFAULT_NOTE_WIDTH,
    height: DEFAULT_NOTE_HEIGHT,
    zIndex,
    color: NOTE_COLORS[index % NOTE_COLORS.length],
  };
};

export const getHighestZIndex = (notes: Note[]): number => {
  return Math.max(...notes.map((note) => note.zIndex), 0);
};
