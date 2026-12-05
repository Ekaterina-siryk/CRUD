import { useState, useEffect, useCallback, type FC } from 'react';
import type { Note } from './types';
import { NotesList } from './components/NotesList';
import { NotesForm } from './components/NotesForm';
import './App.css';

const API_URL = 'http://localhost:7070/notes';
const STORAGE_KEY = 'notes_fallback_storage';

const getLocalNotes = (): Note[] => {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved ? JSON.parse(saved) : [];
};

export const App: FC = () => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  const fetchNotes = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error();
      const data: Note[] = await response.json();
      setNotes(data);
    } catch {
      setNotes(getLocalNotes());
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchNotes();
  }, [fetchNotes]);

  const handleAddNote = async (content: string) => {
    setLoading(true);
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: 0, content }),
      });
      if (!response.ok) throw new Error();
      await fetchNotes();
    } catch {
      const current = getLocalNotes();
      const updated = [...current, { id: Date.now(), content }];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      setNotes(updated);
      setLoading(false);
    }
  };

  const handleDeleteNote = async (id: number) => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      if (!response.ok) throw new Error();
      await fetchNotes();
    } catch {
      const updated = getLocalNotes().filter((note) => note.id !== id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      setNotes(updated);
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <header className="notes-header">
        <h1>Notes</h1>
        <button
          type="button"
          className={`refresh-btn ${loading ? 'spinning' : ''}`}
          onClick={fetchNotes}
          disabled={loading}
          title="Обновить список заметок"
          aria-label="Обновить список заметок"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#4caf50"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
            <path d="M3 3v5h5" />
            <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
            <path d="M16 16h5v5" />
          </svg>
        </button>
      </header>

      <NotesList
        notes={notes}
        onDeleteNote={handleDeleteNote}
        disabled={loading}
      />

      <NotesForm onAddNote={handleAddNote} disabled={loading} />
    </div>
  );
};

export default App;
