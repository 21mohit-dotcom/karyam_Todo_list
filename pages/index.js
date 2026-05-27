import Head from 'next/head';
import { useState } from 'react';
import { useStore } from '../components/useStore';
import Sidebar from '../components/Sidebar';
import TodoInput from '../components/TodoInput';
import TodoItem from '../components/TodoItem';
import Calendar from '../components/Calendar';
import Sorter, { sortTodos } from '../components/Sorter';

export default function Home() {
  const store = useStore();
  const [showCalendar, setShowCalendar] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  const [sortKey, setSortKey] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (!store.hydrated) {
    return (
      <div className="flex items-center justify-center min-h-screen" style={{ background: 'var(--cream)' }}>
        <div className="text-sm" style={{ color: 'var(--text-secondary)' }}>Loading Karyam…</div>
      </div>
    );
  }

  // Filter by date if selected
  let filteredTodos = selectedDate
    ? store.activeTodos.filter(t => t.date === selectedDate)
    : store.activeTodos;

  // Sort
  const sortedTodos = sortTodos(filteredTodos, sortKey);
  const doneTodos = sortedTodos.filter(t => t.done);
  const pendingTodos = sortedTodos.filter(t => !t.done);

  const completedCount = doneTodos.length;
  const totalCount = store.activeTodos.length;
  const progress = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <>
      <Head>
        <title>Karyam — Productive Every Day</title>
      </Head>

      {/* India flag top bar */}
      <div className="india-topbar" />

      <div className="flex h-screen overflow-hidden" style={{ background: 'var(--cream)' }}>

        {/* Mobile overlay */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black/20 z-20 md:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}
        <div className={`
          fixed md:relative z-30 md:z-auto
          w-64 h-full flex-shrink-0
          bg-white border-r border-[var(--border)]
          transform transition-transform duration-200
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        `}>
          <Sidebar
            lists={store.lists}
            todos={store.todos}
            activeListId={store.activeListId}
            setActiveListId={id => { store.setActiveListId(id); setSidebarOpen(false); }}
            addList={store.addList}
            deleteList={store.deleteList}
          />
        </div>

        {/* Main content */}
        <main className="flex-1 overflow-y-auto">
          {/* Header */}
          <div className="sticky top-0 z-10 bg-white border-b border-[var(--border)] px-5 py-3.5 flex items-center justify-between"
               style={{ boxShadow: '0 1px 8px rgba(0,0,0,0.04)' }}>
            <div className="flex items-center gap-3">
              {/* Mobile menu button */}
              <button
                className="md:hidden w-8 h-8 flex items-center justify-center rounded-lg hover:bg-[var(--saffron-light)] transition-all"
                onClick={() => setSidebarOpen(true)}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M2 4h12M2 8h12M2 12h12" stroke="var(--text-primary)" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </button>

              <div>
                <h1 className="font-display text-lg font-700 leading-tight"
                    style={{ fontFamily: "'Sora', sans-serif", fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.01em' }}>
                  {store.activeList?.name}
                </h1>
                <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                  {pendingTodos.length} pending · {completedCount} done
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {/* Calendar toggle */}
              <button
                onClick={() => { setShowCalendar(v => !v); if (showCalendar) setSelectedDate(null); }}
                className="flex items-center gap-1.5 text-xs font-600 px-3 py-1.5 rounded-lg border transition-all"
                style={{
                  fontWeight: 600,
                  border: showCalendar ? '1.5px solid var(--saffron)' : '1.5px solid var(--border)',
                  background: showCalendar ? 'var(--saffron-light)' : 'white',
                  color: showCalendar ? 'var(--saffron)' : 'var(--text-secondary)',
                }}
              >
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <rect x="1" y="2" width="10" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.2"/>
                  <path d="M4 1v2M8 1v2M1 5h10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
                </svg>
                Calendar
              </button>
            </div>
          </div>

          {/* Progress bar */}
          {totalCount > 0 && (
            <div className="px-5 py-3 flex items-center gap-3 border-b border-[var(--border)]">
              <div className="flex-1 h-1.5 rounded-full" style={{ background: '#ede5d8' }}>
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${progress}%`,
                    background: progress === 100 ? 'var(--forest)' : 'var(--saffron)',
                  }}
                />
              </div>
              <span className="text-xs font-600" style={{ color: 'var(--text-secondary)', fontWeight: 600, minWidth: '36px', textAlign: 'right' }}>
                {progress}%
              </span>
            </div>
          )}

          {/* Page body */}
          <div className="px-5 py-5 max-w-2xl mx-auto">

            {/* Calendar */}
            {showCalendar && (
              <Calendar
                todos={store.activeTodos}
                selectedDate={selectedDate}
                onSelectDate={setSelectedDate}
              />
            )}

            {/* Add todo */}
            <TodoInput onAdd={store.addTodo} />

            {/* Sorter + count */}
            {store.activeTodos.length > 0 && (
              <div className="flex items-center justify-between mb-3">
                <p className="text-xs font-600" style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>
                  {pendingTodos.length} task{pendingTodos.length !== 1 ? 's' : ''} remaining
                </p>
                <Sorter value={sortKey} onChange={setSortKey} />
              </div>
            )}

            {/* Pending todos */}
            {pendingTodos.length > 0 && (
              <div className="space-y-2 mb-5">
                {pendingTodos.map(todo => (
                  <TodoItem
                    key={todo.id}
                    todo={todo}
                    onToggle={store.toggleTodo}
                    onDelete={store.deleteTodo}
                  />
                ))}
              </div>
            )}

            {/* Empty state */}
            {store.activeTodos.length === 0 && (
              <div className="text-center py-16">
                <div className="mb-3 flex justify-center">
                  <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
                    {/* Scroll body */}
                    <rect x="8" y="10" width="28" height="36" rx="3" fill="#fff0dc" stroke="#ffc278" strokeWidth="1.5"/>
                    {/* Scroll curl top */}
                    <path d="M8 14 Q3 14 3 10 Q3 6 8 6 Q13 6 13 10 Q13 14 8 14Z" fill="#ffe0b0" stroke="#ffc278" strokeWidth="1.2"/>
                    {/* Scroll curl bottom */}
                    <path d="M8 42 Q3 42 3 46 Q3 50 8 50 Q13 50 13 46 Q13 42 8 42Z" fill="#ffe0b0" stroke="#ffc278" strokeWidth="1.2"/>
                    {/* Text lines */}
                    <path d="M14 20h16M14 26h16M14 32h11" stroke="#FF671F" strokeWidth="1.8" strokeLinecap="round" opacity="0.6"/>
                    {/* Fountain pen body */}
                    <rect x="30" y="8" width="8" height="24" rx="3.5" transform="rotate(38 30 8)" fill="#FF671F"/>
                    {/* Pen highlight */}
                    <rect x="31.5" y="9" width="3" height="12" rx="2" transform="rotate(38 31.5 9)" fill="white" fillOpacity="0.25"/>
                    {/* Pen band */}
                    <rect x="30" y="8" width="8" height="4" rx="2" transform="rotate(38 30 8)" fill="#138a4a"/>
                    {/* Nib */}
                    <path d="M42 38l3.5 7-7-1.5z" fill="#138a4a"/>
                    {/* Nib slit */}
                    <path d="M42 38l1.8 3.5" stroke="white" strokeWidth="0.8" strokeLinecap="round" opacity="0.6"/>
                    {/* Ink drop */}
                    <circle cx="47" cy="47" r="1.8" fill="#138a4a" opacity="0.5"/>
                  </svg>
                </div>
                <p className="font-display font-600 mb-1" style={{ fontFamily: "'Sora', sans-serif", fontWeight: 600, color: 'var(--text-primary)' }}>
                  All clear!
                </p>
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                  Add a task above to get started
                </p>
              </div>
            )}

            {selectedDate && filteredTodos.length === 0 && store.activeTodos.length > 0 && (
              <div className="text-center py-10">
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>No tasks for this date.</p>
              </div>
            )}

            {/* Done todos (collapsed) */}
            {doneTodos.length > 0 && (
              <details className="mt-2 group">
                <summary className="cursor-pointer text-xs font-600 py-2 px-3 rounded-lg hover:bg-[var(--saffron-light)] transition-all flex items-center gap-2 list-none"
                         style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>
                  <svg className="group-open:rotate-90 transition-transform" width="10" height="10" viewBox="0 0 10 10" fill="none">
                    <path d="M3 2l4 3-4 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  Completed ({doneTodos.length})
                </summary>
                <div className="mt-2 space-y-2 opacity-70">
                  {doneTodos.map(todo => (
                    <TodoItem
                      key={todo.id}
                      todo={todo}
                      onToggle={store.toggleTodo}
                      onDelete={store.deleteTodo}
                    />
                  ))}
                </div>
              </details>
            )}

            {/* Footer */}
            <div className="mt-12 pt-5 border-t border-[var(--border)] text-center">
              <p className="text-xs" style={{ color: '#c0b0a0' }}>
                <span style={{ color: 'var(--saffron)' }}>कार्यम्</span>
                {' '}— कार्य करो, आगे बढ़ो
              </p>
              <p className="text-xs mt-1" style={{ color: '#c0b0a0' }}>
                Made with ♥ by{' '}
                <span style={{ color: 'var(--saffron)', fontWeight: 600 }}>Mohit Sharma</span>
              </p>
            </div>

          </div>
        </main>
      </div>
    </>
  );
}
