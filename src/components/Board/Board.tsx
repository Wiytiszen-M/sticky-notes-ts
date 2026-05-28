import { useEffect, useRef, useState } from "react";
import type { Note } from "../../types";
import NoteCard from "../Note/Note";
import styles from "./Board.module.css";
import TrashZone from "../TrashZone/TrashZone";
import { NOTE_COLORS, STORAGE_KEY } from "../../constants";
import ColorBar from "../ColorBar/ColorBar";
import { createNote, getHighestZIndex } from "../../utils";

const Board = () => {
  const [notes, setNotes] = useState<Note[]>(() => {
    const savedNotes = localStorage.getItem(STORAGE_KEY);

    if (!savedNotes) {
      return [];
    }

    try {
      return JSON.parse(savedNotes) as Note[];
    } catch {
      return [];
    }
  });
  const [activeNoteId, setActiveNoteId] = useState<string | null>(null);
  const boardRef = useRef<HTMLElement | null>(null);
  const trashRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  }, [notes]);

  const handleAddNote = () => {
    const highestZIndex = getHighestZIndex(notes);

    const newNote = createNote(notes.length, highestZIndex + 1);

    setNotes((currentNotes) => [...currentNotes, newNote]);
    setActiveNoteId(newNote.id);
  };

  const handleDeleteNote = (id: string) => {
    setNotes((currentNotes) => currentNotes.filter((note) => note.id !== id));
    setActiveNoteId(null);
  };

  const handleTextChange = (id: string, text: string) => {
    setNotes((currentNotes) =>
      currentNotes.map((note) => (note.id === id ? { ...note, text } : note)),
    );
  };

  const handleMoveNote = (id: string, x: number, y: number) => {
    setNotes((currentNotes) =>
      currentNotes.map((note) => (note.id === id ? { ...note, x, y } : note)),
    );
  };

  const handleResizeNote = (id: string, width: number, height: number) => {
    setNotes((currentNotes) =>
      currentNotes.map((note) =>
        note.id === id ? { ...note, width, height } : note,
      ),
    );
  };

  const handleFocusNote = (id: string) => {
    setActiveNoteId(id);

    setNotes((currentNotes) => {
      const highestZIndex = getHighestZIndex(currentNotes);

      return currentNotes.map((note) =>
        note.id === id ? { ...note, zIndex: highestZIndex + 1 } : note,
      );
    });
  };

  const handleChangeNoteColor = (color: string) => {
    if (!activeNoteId) {
      return;
    }

    setNotes((currentNotes) =>
      currentNotes.map((note) =>
        note.id === activeNoteId ? { ...note, color } : note,
      ),
    );
  };

  return (
    <main ref={boardRef} className={styles.board}>
      <button className={styles.addButton} onClick={handleAddNote}>
        New note <span>+</span>
      </button>

      <ColorBar
        colors={NOTE_COLORS}
        disabled={!activeNoteId}
        onSelectColor={handleChangeNoteColor}
      />

      {notes.length === 0 && (
        <div className={styles.emptyState}>
          <p>No notes yet</p>
          <button onClick={handleAddNote}>Create first note</button>
        </div>
      )}

      {notes.map((note) => (
        <NoteCard
          key={note.id}
          note={note}
          onTextChange={handleTextChange}
          onMove={handleMoveNote}
          onResize={handleResizeNote}
          boardRef={boardRef}
          onDelete={handleDeleteNote}
          trashRef={trashRef}
          onFocus={handleFocusNote}
        />
      ))}
      <TrashZone ref={trashRef} />
    </main>
  );
};

export default Board;
