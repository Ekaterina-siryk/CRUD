import { type FC } from 'react';
import type { Note } from '../types';
import { NoteCard } from './NoteCard';

interface NotesListProps {
  notes: Note[];
  onDeleteNote: (id: number) => void;
  disabled?: boolean;
}

export const NotesList: FC<NotesListProps> = ({
  notes,
  onDeleteNote,
  disabled,
}) => {
  if (notes.length === 0) {
    return <p className="empty-text">Заметок пока нет. Добавьте первую!</p>;
  }

  return (
    <div className="notes-list">
      {notes.map((note) => (
        <NoteCard
          key={note.id}
          note={note}
          onDelete={onDeleteNote}
          disabled={disabled}
        />
      ))}
    </div>
  );
};
