import { type FC } from 'react';
import type { Note } from '../types';

interface NoteCardProps {
  note: Note;
  onDelete: (id: number) => void;
  disabled?: boolean;
}

export const NoteCard: FC<NoteCardProps> = ({ note, onDelete, disabled }) => {
  return (
    <div className="note-card">
      <button
        type="button"
        className="delete-btn"
        onClick={() => onDelete(note.id)}
        disabled={disabled}
        title="Удалить заметку"
        aria-label="Удалить заметку"
      >
        ✕
      </button>
      <div className="note-content">{note.content}</div>
    </div>
  );
};
