const SORT_OPTIONS = [
  { value: 'createdAt-desc', label: 'Newest first' },
  { value: 'createdAt-asc', label: 'Oldest first' },
  { value: 'name-asc', label: 'Name A→Z' },
  { value: 'name-desc', label: 'Name Z→A' },
  { value: 'date-asc', label: 'Date earliest' },
  { value: 'date-desc', label: 'Date latest' },
  { value: 'priority-desc', label: 'Priority high→low' },
  { value: 'priority-asc', label: 'Priority low→high' },
];

const PRIORITY_ORDER = { high: 3, medium: 2, low: 1, none: 0 };

export function sortTodos(todos, sortKey) {
  if (!sortKey) return todos;
  const [field, dir] = sortKey.split('-');
  return [...todos].sort((a, b) => {
    let va, vb;
    if (field === 'priority') {
      va = PRIORITY_ORDER[a.priority] || 0;
      vb = PRIORITY_ORDER[b.priority] || 0;
    } else if (field === 'name') {
      va = a.name.toLowerCase();
      vb = b.name.toLowerCase();
    } else if (field === 'date') {
      va = a.date || 'zzz';
      vb = b.date || 'zzz';
    } else {
      va = a.createdAt || 0;
      vb = b.createdAt || 0;
    }
    if (va < vb) return dir === 'asc' ? -1 : 1;
    if (va > vb) return dir === 'asc' ? 1 : -1;
    return 0;
  });
}

export default function Sorter({ value, onChange }) {
  return (
    <div className="flex items-center gap-2">
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ color: 'var(--text-secondary)', flexShrink: 0 }}>
        <path d="M1 3h12M3 7h8M5 11h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
      <select
        className="karyam-input text-xs py-1.5"
        style={{ width: 'auto', minWidth: '140px' }}
        value={value}
        onChange={e => onChange(e.target.value)}
      >
        <option value="">Sort by…</option>
        {SORT_OPTIONS.map(o => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
    </div>
  );
}
