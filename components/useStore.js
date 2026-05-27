import { useState, useEffect } from 'react';
import { nanoid } from 'nanoid';

const DEFAULT_LIST = { id: 'default', name: 'My Tasks' };

function loadState() {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem('karyam-state');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function saveState(state) {
  try {
    localStorage.setItem('karyam-state', JSON.stringify(state));
  } catch {}
}

export function useStore() {
  const [lists, setLists] = useState([DEFAULT_LIST]);
  const [todos, setTodos] = useState([]);
  const [activeListId, setActiveListId] = useState('default');
  const [hydrated, setHydrated] = useState(false);

  // Hydrate from localStorage
  useEffect(() => {
    const saved = loadState();
    if (saved) {
      setLists(saved.lists || [DEFAULT_LIST]);
      setTodos(saved.todos || []);
      setActiveListId(saved.activeListId || 'default');
    }
    setHydrated(true);
  }, []);

  // Persist
  useEffect(() => {
    if (!hydrated) return;
    saveState({ lists, todos, activeListId });
  }, [lists, todos, activeListId, hydrated]);

  // --- List actions ---
  function addList(name) {
    const id = nanoid(8);
    setLists(prev => [...prev, { id, name }]);
    setActiveListId(id);
  }

  function deleteList(id) {
    if (id === 'default') return;
    setLists(prev => prev.filter(l => l.id !== id));
    setTodos(prev => prev.filter(t => t.listId !== id));
    setActiveListId('default');
  }

  function renameList(id, name) {
    setLists(prev => prev.map(l => l.id === id ? { ...l, name } : l));
  }

  // --- Todo actions ---
  function addTodo({ name, date, priority, tag }) {
    const todo = {
      id: nanoid(8),
      listId: activeListId,
      name,
      date: date || '',
      priority: priority || 'none',
      tag: tag || '',
      done: false,
      createdAt: Date.now(),
    };
    setTodos(prev => [todo, ...prev]);
  }

  function toggleTodo(id) {
    setTodos(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));
  }

  function deleteTodo(id) {
    setTodos(prev => prev.filter(t => t.id !== id));
  }

  function updateTodo(id, changes) {
    setTodos(prev => prev.map(t => t.id === id ? { ...t, ...changes } : t));
  }

  // Todos for active list
  const activeTodos = todos.filter(t => t.listId === activeListId);
  const activeList = lists.find(l => l.id === activeListId) || lists[0];

  return {
    lists, todos, activeTodos, activeList, activeListId,
    setActiveListId, addList, deleteList, renameList,
    addTodo, toggleTodo, deleteTodo, updateTodo,
    hydrated,
  };
}
