import { useState } from 'react';

export default function Sidebar({ lists, activeListId, setActiveListId, addList, deleteList, todos }) {
  const [newName, setNewName] = useState('');
  const [adding, setAdding] = useState(false);

  function handleAdd(e) {
    e.preventDefault();
    const name = newName.trim();
    if (!name) return;
    addList(name);
    setNewName('');
    setAdding(false);
  }

  function countTodos(listId) {
    return todos.filter(t => t.listId === listId && !t.done).length;
  }

  return (
    <aside className="flex flex-col h-full">
      {/* Logo */}
      <div className="px-5 pt-6 pb-5 border-b border-[var(--border)]">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center"
               style={{ background: 'linear-gradient(135deg, #FF671F, #e5500a)' }}>
            {/* Scroll + Fountain Pen icon */}
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              {/* Scroll body */}
              <rect x="2.5" y="3" width="10" height="12" rx="1.2" fill="white" fillOpacity="0.95"/>
              {/* Scroll curl top */}
              <path d="M2.5 4.5 Q1 4.5 1 3 Q1 1.5 2.5 1.5 Q4 1.5 4 3 Q4 4.5 2.5 4.5Z" fill="white" fillOpacity="0.7"/>
              {/* Scroll curl bottom */}
              <path d="M2.5 13.5 Q1 13.5 1 15 Q1 16.5 2.5 16.5 Q4 16.5 4 15 Q4 13.5 2.5 13.5Z" fill="white" fillOpacity="0.7"/>
              {/* Lines on scroll */}
              <path d="M5 6.5h5.5M5 8.5h5.5M5 10.5h3.5" stroke="#FF671F" strokeWidth="0.9" strokeLinecap="round"/>
              {/* Fountain pen body - diagonal */}
              <rect x="10" y="2" width="2.8" height="8.5" rx="1.2" transform="rotate(40 10 2)" fill="white" fillOpacity="0.93"/>
              {/* Pen grip (darker band) */}
              <rect x="10" y="2" width="2.8" height="2" rx="1" transform="rotate(40 10 2)" fill="white" fillOpacity="0.6"/>
              {/* Nib tip */}
              <path d="M15.2 12.5l1.2 2.5-2.5-0.5z" fill="white" fillOpacity="0.9"/>
            </svg>
          </div>
          <span className="font-display font-700 text-lg tracking-tight" style={{
            fontFamily: "'Sora', sans-serif",
            fontWeight: 800,
            fontSize: '1.35rem',
            background: 'linear-gradient(90deg, #FF671F 0%, #FF671F 40%, #138a4a 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            Karyam
          </span>
        </div>
        <p className="text-xs mt-1 ml-0.5" style={{ color: 'var(--text-secondary)' }}>
          कार्यम् · Your tasks, your way
        </p>
      </div>

      {/* Lists */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        <p className="text-xs font-600 uppercase tracking-widest mb-3 px-2" style={{ color: '#c0b0a0', fontWeight: 600, letterSpacing: '0.08em' }}>
          My Lists
        </p>
        {lists.map(list => {
          const count = countTodos(list.id);
          const active = list.id === activeListId;
          return (
            <div
              key={list.id}
              className={`list-item flex items-center justify-between group ${active ? 'active' : ''}`}
              onClick={() => setActiveListId(list.id)}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className={active ? 'dot-saffron' : 'dot-forest'} />
                <span className="text-sm truncate">{list.name}</span>
              </div>
              <div className="flex items-center gap-1.5">
                {count > 0 && (
                  <span className="text-xs font-600 rounded-full px-1.5 py-0.5"
                        style={{ background: active ? '#ffdcb0' : '#f0ebe4', color: active ? '#e5500a' : '#9a8878', fontWeight: 600 }}>
                    {count}
                  </span>
                )}
                {list.id !== 'default' && (
                  <button
                    onClick={e => { e.stopPropagation(); deleteList(list.id); }}
                    className="opacity-0 group-hover:opacity-100 text-xs rounded-md px-1 py-0.5 hover:bg-red-50 hover:text-red-400 transition-all"
                    title="Delete list"
                  >
                    ×
                  </button>
                )}
              </div>
            </div>
          );
        })}

        {/* Add list */}
        {adding ? (
          <form onSubmit={handleAdd} className="mt-2">
            <input
              autoFocus
              className="karyam-input text-sm"
              placeholder="List name…"
              value={newName}
              onChange={e => setNewName(e.target.value)}
              onBlur={() => { if (!newName.trim()) setAdding(false); }}
            />
          </form>
        ) : (
          <button
            className="list-item w-full text-left text-sm flex items-center gap-2"
            style={{ color: 'var(--text-secondary)' }}
            onClick={() => setAdding(true)}
          >
            <span className="text-lg leading-none" style={{ color: 'var(--saffron)' }}>+</span>
            New list
          </button>
        )}
      </div>

      {/* Footer */}
      <div className="px-5 py-4 border-t border-[var(--border)]">
        <p className="text-xs text-center" style={{ color: '#c0b0a0' }}>
          Made by{' '}
          <span style={{ color: 'var(--saffron)', fontWeight: 600 }}>Mohit Sharma</span>
        </p>
      </div>
    </aside>
  );
}
