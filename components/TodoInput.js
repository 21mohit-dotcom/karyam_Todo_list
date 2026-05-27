import { useState } from 'react';

const PRIORITIES = ['none', 'low', 'medium', 'high'];

export default function TodoInput({ onAdd }) {
  const [name, setName] = useState('');
  const [date, setDate] = useState('');
  const [priority, setPriority] = useState('none');
  const [tag, setTag] = useState('');
  const [showMeta, setShowMeta] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    const n = name.trim();
    if (!n) return;
    onAdd({ name: n, date, priority, tag: tag.trim() });
    setName('');
    setDate('');
    setPriority('none');
    setTag('');
    setShowMeta(false);
  }

  return (
    <form onSubmit={handleSubmit} className="card p-4 mb-5">
      {/* Main input row */}
      <div className="flex gap-2">
        <input
          className="karyam-input flex-1 font-500"
          placeholder="Add a new task… press Enter to save"
          value={name}
          onChange={e => setName(e.target.value)}
          onFocus={() => setShowMeta(true)}
          style={{ fontWeight: 500 }}
        />
        <button type="submit" className="btn-primary text-sm px-4 whitespace-nowrap">
          + Add
        </button>
      </div>

      {/* Meta fields */}
      {showMeta && (
        <div className="mt-3 pt-3 border-t border-[var(--border)] grid grid-cols-3 gap-2 fade-in">
          <div>
            <label className="block text-xs font-600 mb-1" style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>
              Date
            </label>
            <input
              type="date"
              className="karyam-input text-sm"
              value={date}
              onChange={e => setDate(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-xs font-600 mb-1" style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>
              Priority
            </label>
            <select
              className="karyam-input text-sm"
              value={priority}
              onChange={e => setPriority(e.target.value)}
            >
              {PRIORITIES.map(p => (
                <option key={p} value={p}>
                  {p === 'none' ? '— None' : p.charAt(0).toUpperCase() + p.slice(1)}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-600 mb-1" style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>
              Tag
            </label>
            <input
              className="karyam-input text-sm"
              placeholder="work, personal…"
              value={tag}
              onChange={e => setTag(e.target.value)}
            />
          </div>
        </div>
      )}
    </form>
  );
}
