import { useMemo } from 'react'
import type { Todo, Filter } from './types'
import { useLocalStorage } from './hooks/useLocalStorage'
import TodoInput from './components/TodoInput'
import TodoItem from './components/TodoItem'
import TodoFilter from './components/TodoFilter'

function App() {
  const [todos, setTodos] = useLocalStorage<Todo[]>('todos', [])
  const [filter, setFilter] = useLocalStorage<Filter>('filter', 'all')

  function addTodo(text: string) {
    const newId: string = crypto.randomUUID()

    setTodos((prev) => [
      ...prev,
      { id: newId, text, completed: false },
    ])
  }

  function toggleTodo(id: string) {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
    )
  }

  function deleteTodo(id: string) {
    setTodos((prev) => prev.filter((t) => t.id !== id))
  }

  function editTodo(id: string, text: string) {
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, text } : t)))
  }

  const filtered = useMemo(() => {
    switch (filter) {
      case 'active':
        return todos.filter((t) => !t.completed)
      case 'completed':
        return todos.filter((t) => t.completed)
      default:
        return todos
    }
  }, [todos, filter])

  const remaining = todos.filter((t) => !t.completed).length

  return (
    <main className="mx-auto min-h-screen w-full max-w-2xl px-4 py-12">
      <div className="mx-auto flex w-full max-w-lg flex-col gap-6">
        <h1 className="text-center text-3xl font-bold text-gray-800">todos</h1>

        <TodoInput onAdd={addTodo} />

        <div className="flex items-center justify-between">
          <TodoFilter current={filter} onChange={setFilter} />
          <span className="text-sm text-gray-400">
            {remaining} item{remaining !== 1 ? 's' : ''} left
          </span>
        </div>

        {filtered.length === 0 ? (
          <p className="py-8 text-center text-sm text-gray-400">
            {filter === 'all'
              ? 'No todos yet. Add one above!'
              : filter === 'active'
                ? 'No active todos!'
                : 'No completed todos!'}
          </p>
        ) : (
          <div className="flex flex-col gap-2">
            {filtered.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
                onEdit={editTodo}
              />
            ))}
          </div>
        )}

        {todos.length > 0 && (
          <button
            onClick={() => setTodos([])}
            className="cursor-pointer self-center text-sm text-gray-400 underline transition hover:text-gray-600"
          >
            Clear all todos
          </button>
        )}
      </div>
    </main>
  )
}

export default App
