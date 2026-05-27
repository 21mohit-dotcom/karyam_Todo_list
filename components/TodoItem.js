import { useState } from 'react';

const PRIORITY_CLASS = {
  high:   'priority-high',
  medium: 'priority-medium',
  low:    'priority-low',
  none:   '',
};

const PRIORITY_LABEL = {
  high: '↑ High',
  medium: '~ Medium',
  low: '↓ Low',
  none: '',
};

function formatDate(d) {
  if (!d) return '';
  const [y, m, day] = d.split('-');
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  return `${parseInt(day)} ${months[parseInt(m) - 1]}`;
}

export default function TodoItem({ todo, onToggle, onDelete }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className={`todo-item flex items-center gap-3 fade-in ${todo.done ? 'done' : ''}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Circle checkbox */}
      <button
        className={`todo-circle ${todo.done ? 'checked' : ''}`}
        onClick={() => onToggle(todo.id)}
        title={todo.done ? 'Mark undone' : 'Mark done'}
      >
        {todo.done && (
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
            <path d="M2 5l2.5 2.5L8 3" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )}
      </button>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-500 truncate" style={{
          fontWeight: 500,
          textDecoration: todo.done ? 'line-through' : 'none',
          color: todo.done ? 'var(--text-secondary)' : 'var(--text-primary)',
        }}>
          {todo.name}
        </p>
        <div className="flex items-center gap-2 mt-0.5 flex-wrap">
          {todo.date && (
            <span className="text-xs flex items-center gap-1" style={{ color: '#b0a090' }}>
              <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor" opacity="0.7">
                <rect x="1" y="2" width="8" height="7" rx="1.5" stroke="currentColor" strokeWidth="0.8" fill="none"/>
                <path d="M3 1v2M7 1v2M1 4.5h8" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round"/>
              </svg>
              {formatDate(todo.date)}
            </span>
          )}
          {todo.priority !== 'none' && (
            <span className={`text-xs rounded-full px-2 py-0.5 font-600 ${PRIORITY_CLASS[todo.priority]}`} style={{ fontWeight: 600, fontSize: '0.7rem' }}>
              {PRIORITY_LABEL[todo.priority]}
            </span>
          )}
          {todo.tag && (
            <span className="tag-badge">{todo.tag}</span>
          )}
        </div>
      </div>

      {/* Delete button */}
      <button
        onClick={() => onDelete(todo.id)}
        className="text-sm rounded-lg px-2 py-1 transition-all"
        style={{
          opacity: hovered ? 1 : 0,
          color: '#c0a898',
          background: 'transparent',
        }}
        title="Delete"
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M2 3.5h10M5.5 3.5V2.5a.5.5 0 01.5-.5h2a.5.5 0 01.5.5v1M4 3.5l.5 7.5a.5.5 0 00.5.5h4a.5.5 0 00.5-.5L10 3.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
        </svg>
      </button>
    </div>
  );
}
