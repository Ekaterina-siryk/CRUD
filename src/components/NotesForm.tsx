import { useState, type FC, type FormEvent, type KeyboardEvent } from 'react';

interface NotesFormProps {
  onAddNote: (content: string) => Promise<void>;
  disabled?: boolean;
}

export const NotesForm: FC<NotesFormProps> = ({ onAddNote, disabled }) => {
  const [content, setContent] = useState<string>('');
  const [validationError, setValidationError] = useState<string | null>(null);

  const submitForm = async () => {
    const trimmed = content.trim();
    if (!trimmed) {
      setValidationError('Введите текст заметки перед отправкой.');
      return;
    }

    setValidationError(null);
    await onAddNote(trimmed);
    setContent('');
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    await submitForm();
  };

  const handleKeyDown = async (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      await submitForm();
    }
  };

  return (
    <form className="notes-form" onSubmit={handleSubmit}>
      <label htmlFor="new-note-input" className="form-label">
        New Note
      </label>

      <div className="textarea-wrapper">
        <textarea
          id="new-note-input"
          value={content}
          onChange={(e) => {
            setContent(e.target.value);
            if (validationError) setValidationError(null);
          }}
          onKeyDown={handleKeyDown}
          disabled={disabled}
          rows={4}
        />

        <button
          type="submit"
          className="submit-btn"
          disabled={disabled}
          title="Добавить заметку"
          aria-label="Добавить заметку"
        >
          ➤
        </button>
      </div>

      {validationError && <div className="error-msg">{validationError}</div>}
    </form>
  );
};
