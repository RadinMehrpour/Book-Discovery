import { Clock, X } from 'lucide-react'
import type { SearchType } from '../types/search'

interface SearchHistoryItem {
  query: string
  type: SearchType
}

interface SearchHistoryProps {
  history: SearchHistoryItem[]
  onSelect: (item: SearchHistoryItem) => void
  onRemove: (
    query: string,
    type: SearchType,
  ) => void
  onClear: () => void
}

function SearchHistory({
  history,
  onSelect,
  onRemove,
  onClear,
}: SearchHistoryProps) {
  if (history.length === 0) {
    return null
  }

  return (
    <section className="mt-8 w-full max-w-3xl">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Clock size={16} />

          <h2 className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
            Recent searches
          </h2>
        </div>

        <button
          type="button"
          onClick={onClear}
          className="text-xs text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
        >
          Clear all
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {history.map((item) => (
          <div
            key={`${item.type}-${item.query}`}
            className="flex items-center overflow-hidden rounded-full border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900"
          >
            <button
              type="button"
              onClick={() => onSelect(item)}
              className="px-3 py-2 text-sm text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              {item.query}
            </button>

            <button
              type="button"
              onClick={() =>
                onRemove(item.query, item.type)
              }
              aria-label={`Remove ${item.query} from search history`}
              className="border-l border-zinc-200 px-2.5 text-zinc-400 hover:text-zinc-900 dark:border-zinc-800 dark:hover:text-white"
            >
              <X size={14} />
            </button>
          </div>
        ))}
      </div>
    </section>
  )
}

export default SearchHistory