import type { RefObject } from "react";
import type { Note } from "../../types";
import styles from "./Note.module.css";
import { clamp, doRectsIntersect } from "../../utils";
import {
  MAX_NOTE_HEIGHT,
  MAX_NOTE_WIDTH,
  MIN_NOTE_HEIGHT,
  MIN_NOTE_WIDTH,
} from "../../constants";

type Props = {
  note: Note;
  onTextChange: (id: string, newText: string) => void;
  onMove: (id: string, x: number, y: number) => void;
  onResize: (id: string, width: number, height: number) => void;
  boardRef: RefObject<HTMLElement | null>;
  onDelete: (id: string) => void;
  trashRef: RefObject<HTMLDivElement | null>;
  onFocus: (id: string) => void;
};

const NoteCard = ({
  note,
  onTextChange,
  onMove,
  onResize,
  boardRef,
  onDelete,
  trashRef,
  onFocus,
}: Props) => {
  const { id, text, x, y, width, height, zIndex, color } = note;

  const handlePointerDown = (event: React.PointerEvent<HTMLElement>) => {
    onFocus(id);
    const startPointerX = event.clientX;
    const startPointerY = event.clientY;

    const startNoteX = x;
    const startNoteY = y;

    let latestX = x;
    let latestY = y;

    const handlePointerMove = (moveEvent: PointerEvent) => {
      const deltaX = moveEvent.clientX - startPointerX;
      const deltaY = moveEvent.clientY - startPointerY;

      const nextX = startNoteX + deltaX;
      const nextY = startNoteY + deltaY;

      const board = boardRef.current;

      if (!board) {
        latestX = nextX;
        latestY = nextY;
        onMove(id, nextX, nextY);
        return;
      }

      const boardRect = board.getBoundingClientRect();

      const maxX = boardRect.width - width;
      const maxY = boardRect.height - height;

      const boundedX = clamp(nextX, 0, maxX);
      const boundedY = clamp(nextY, 0, maxY);

      latestX = boundedX;
      latestY = boundedY;

      onMove(id, boundedX, boundedY);
    };

    const handlePointerUp = () => {
      if (isNoteOverTrash(latestX, latestY)) {
        onDelete(id);
      }

      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
  };

  const handleResizePointerDown = (
    event: React.PointerEvent<HTMLDivElement>,
  ) => {
    event.stopPropagation();

    const startPointerX = event.clientX;
    const startPointerY = event.clientY;

    const startWidth = note.width;
    const startHeight = note.height;

    const handlePointerMove = (moveEvent: PointerEvent) => {
      const deltaX = moveEvent.clientX - startPointerX;
      const deltaY = moveEvent.clientY - startPointerY;

      const nextWidth = startWidth + deltaX;
      const nextHeight = startHeight + deltaY;

      const boundedWidth = clamp(nextWidth, MIN_NOTE_WIDTH, MAX_NOTE_WIDTH);
      const boundedHeight = clamp(nextHeight, MIN_NOTE_HEIGHT, MAX_NOTE_HEIGHT);

      onResize(id, boundedWidth, boundedHeight);
    };

    const handlePointerUp = () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
  };

  const isNoteOverTrash = (x: number, y: number): boolean => {
    const trash = trashRef.current;
    const board = boardRef.current;

    if (!trash || !board) {
      return false;
    }

    const trashRect = trash.getBoundingClientRect();
    const boardRect = board.getBoundingClientRect();

    const noteRect = {
      left: boardRect.left + x,
      right: boardRect.left + x + width,
      top: boardRect.top + y,
      bottom: boardRect.top + y + height,
    };

    return doRectsIntersect(noteRect, trashRect);
  };

  return (
    <div
      className={styles.note}
      onPointerDown={() => onFocus(id)}
      style={{
        left: x,
        top: y,
        width,
        height,
        zIndex,
        backgroundColor: color,
      }}
    >
      <header className={styles.noteHeader} onPointerDown={handlePointerDown} />

      <div className={styles.noteBody}>
        <textarea
          className={styles.noteTextarea}
          placeholder="Write your note here..."
          value={text}
          onChange={(event) => onTextChange(id, event.target.value)}
        />
      </div>

      <div
        className={styles.resizeHandle}
        onPointerDown={handleResizePointerDown}
      />
    </div>
  );
};

export default NoteCard;
