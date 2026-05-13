import type { Filter } from '../types'

interface TodoFilterProps {
  current: Filter
  onChange: (filter: Filter) => void
}

const filters: Filter[] = ['all', 'active', 'completed']

export default function TodoFilter({ current, onChange }: TodoFilterProps) {
  return (
    <div className="flex gap-2">
      {filters.map((f) => (
        <button
          key={f}
          onClick={() => onChange(f)}
          className={`cursor-pointer rounded-lg px-3 py-1.5 text-sm font-medium capitalize transition ${
            current === f
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          {f}
        </button>
      ))}
    </div>
  )
}
