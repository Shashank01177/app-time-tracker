import { useState, useRef, useEffect } from 'react';

interface Props {
  onAdd: (name: string) => void;
  onClose: () => void;
}

export function AddAppModal({ onAdd, onClose }: Props) {
  const [name, setName] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => { inputRef.current?.focus(); }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onAdd(name.trim());
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Add App</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <form onSubmit={handleSubmit} className="modal-body">
          <label className="modal-label">App / Task Name</label>
          <input
            ref={inputRef}
            className="modal-input"
            type="text"
            placeholder="e.g. YouTube, VSCode, Reading..."
            value={name}
            onChange={e => setName(e.target.value)}
            maxLength={40}
          />
          <div className="modal-footer">
            <button type="button" className="btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn-primary" disabled={!name.trim()}>Add</button>
          </div>
        </form>
      </div>
    </div>
  );
}
