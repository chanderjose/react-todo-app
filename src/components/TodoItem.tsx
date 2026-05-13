import { useState } from 'react'
import type { Todo } from '../types'

interface TodoItemProps {
  todo: Todo
  onToggle: (id: string) => void
  onDelete: (id: string) => void
  onEdit: (id: string, text: string) => void
}

export default function TodoItem({ todo, onToggle, onDelete, onEdit }: TodoItemProps) {
  const [editing, setEditing] = useState(false)
  const [editText, setEditText] = useState(todo.text)

  function handleSave() {
    const trimmed = editText.trim()
    if (!trimmed) return
    onEdit(todo.id, trimmed)
    setEditing(false)
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Enter') handleSave()
    if (e.key === 'Escape') {
      setEditText(todo.text)
      setEditing(false)
    }
  }

  return (
    <div
      className={`group flex items-center gap-3 rounded-lg border px-4 py-3 transition ${
        todo.completed ? 'border-gray-200 bg-gray-50' : 'border-gray-200 bg-white'
      }`}
    >
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        className="h-4 w-4 cursor-pointer rounded border-gray-300 text-blue-600 focus:ring-blue-500"
      />

      {editing ? (
        <input
          type="text"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={handleSave}
          autoFocus
          className="flex-1 rounded border border-blue-300 px-2 py-1 text-sm outline-none focus:ring-2 focus:ring-blue-200"
        />
      ) : (
        <span
          onClick={() => onToggle(todo.id)}
          className={`flex-1 cursor-pointer text-sm ${
            todo.completed ? 'text-gray-400 line-through' : 'text-gray-700'
          }`}
        >
          {todo.text}
        </span>
      )}

      <div className="flex gap-1 opacity-0 transition group-hover:opacity-100">
        {!editing && (
          <button
            onClick={() => {
              setEditText(todo.text)
              setEditing(true)
            }}
            className="cursor-pointer rounded px-2 py-1 text-xs text-gray-500 transition hover:bg-gray-100 hover:text-gray-700"
          >
            Edit
          </button>
        )}
        <button
          onClick={() => onDelete(todo.id)}
          className="cursor-pointer rounded px-2 py-1 text-xs text-red-500 transition hover:bg-red-50 hover:text-red-700"
        >
          Delete
        </button>
      </div>
    </div>
  )
}
